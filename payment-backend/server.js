// Three Idiots Hometown store payment backend — own free SMS-verify system.
// No third-party gateway. Customer pays Boss's personal bKash/Nagad/Rocket,
// payment SMS on Boss's phone is forwarded (filtered senders only) to
// POST /api/sms-webhook, backend matches amount+reference+sender and
// confirms the order. Secrets ONLY in env. Node 18+, zero dependencies.
// Env: SMS_WEBHOOK_SECRET (required), STORE_ORIGIN, ADVANCE_AMOUNT,
//      ORDER_SHEET_WEBHOOK_URL, NOTIFY_WEBHOOK_URL, PORT
const http = require('http');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const ADVANCE = Number(process.env.ADVANCE_AMOUNT || 300);
const ORIGIN = process.env.STORE_ORIGIN || 'https://three-idiots-hometown.github.io';
const SMS_SECRET = process.env.SMS_WEBHOOK_SECRET || '';

const orders = new Map();      // orderId -> order
const usedTrx = new Set();     // duplicate TrxID lock
const manualChecks = [];       // unmatched payments for Boss to check

function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', ORIGIN);
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}
function json(res, code, obj) {
  cors(res);
  res.writeHead(code, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(obj));
}
function body(req) {
  return new Promise((resolve) => {
    let d = '';
    req.on('data', (c) => { d += c; if (d.length > 1e6) req.destroy(); });
    req.on('end', () => {
      try { resolve(JSON.parse(d || '{}')); }
      catch { resolve(Object.fromEntries(new URLSearchParams(d))); }
    });
  });
}
async function post(url, payload) {
  const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  return r.status;
}
async function notify(order) {
  const text = `Order ${order.orderId} | ${order.customer.fullName} | ${order.customer.phone} | Total Tk${order.total} | Advance Tk${order.advance} ${order.paymentMethod} | Status: ${order.status}${order.trxId ? ' | TrxID ' + order.trxId : ''}`;
  if (process.env.ORDER_SHEET_WEBHOOK_URL) { try { await post(process.env.ORDER_SHEET_WEBHOOK_URL, order); } catch (e) { console.error('sheet', e.message); } }
  if (process.env.NOTIFY_WEBHOOK_URL) { try { await post(process.env.NOTIFY_WEBHOOK_URL, { text }); } catch (e) { console.error('notify', e.message); } }
  console.log('ORDER', order.orderId, order.status);
}

// ---- SMS parsing (bKash / NAGAD / Rocket 16216) ----
function methodFromSender(sender) {
  const s = String(sender || '').toLowerCase();
  if (s.includes('bkash')) return 'bKash';
  if (s.includes('nagad')) return 'Nagad';
  if (s.includes('16216') || s.includes('rocket') || s.includes('dbbl')) return 'Rocket';
  return '';
}
function parseSms(sender, text) {
  const t = String(text || '');
  const amountM = t.match(/(?:Tk\.?|BDT|Amount[:\s]*Tk\.?)\s*([\d,]+(?:\.\d{1,2})?)/i)
    || t.match(/([\d,]+(?:\.\d{1,2})?)\s*(?:Tk|BDT)/i);
  const trxM = t.match(/(?:TrxID|TxnID|Txn Id|Transaction ID)[:\s]*([A-Za-z0-9]{6,20})/i);
  const refM = t.match(/(TIH-[A-Z0-9]{4,})/i);
  const phones = t.match(/(?:\+?880|0)1[3-9]\d{8}/g) || [];
  return {
    method: methodFromSender(sender),
    amount: amountM ? Number(amountM[1].replace(/,/g, '')) : null,
    trxId: trxM ? trxM[1].toUpperCase() : '',
    reference: refM ? refM[1].toUpperCase() : '',
    senderPhone: phones.length ? phones[0].replace(/^\+?880/, '0') : '',
  };
}
function phoneTail(p) { return String(p || '').replace(/\D/g, '').slice(-10); }

async function handleSms(payload) {
  const sender = payload.sender || payload.from || '';
  const text = payload.message || payload.text || payload.body || '';
  const p = parseSms(sender, text);
  if (!p.method) return { ok: false, reason: 'unknown_sender' };
  if (!p.trxId || p.amount === null) {
    manualChecks.push({ at: new Date().toISOString(), reason: 'unparseable', method: p.method });
    return { ok: false, reason: 'unparseable_manual_check' };
  }
  if (usedTrx.has(p.trxId)) return { ok: false, reason: 'duplicate_trxid' };

  let order = p.reference ? orders.get(p.reference) : null;
  if (!order) { // fallback: unique pending order, same method+amount+sender phone
    const cands = [...orders.values()].filter((o) => o.status === 'pending_payment'
      && o.paymentMethod === p.method && phoneTail(o.customer.phone) === phoneTail(p.senderPhone));
    if (cands.length === 1) order = cands[0];
  }
  const problems = [];
  if (!order) problems.push('order_not_found');
  else {
    if (order.status === 'paid') problems.push('already_paid');
    if (p.amount !== ADVANCE) problems.push('wrong_amount');
    if (order.paymentMethod && p.method !== order.paymentMethod) problems.push('wrong_method');
    if (p.senderPhone && phoneTail(order.customer.phone) !== phoneTail(p.senderPhone)) problems.push('sender_mismatch');
  }
  if (problems.length) {
    manualChecks.push({ at: new Date().toISOString(), reason: problems.join(','), method: p.method, amount: p.amount, trxId: p.trxId, reference: p.reference });
    if (order && order.status === 'pending_payment') { order.status = 'manual_check'; await notify(order); }
    return { ok: false, reason: 'manual_check', problems };
  }
  usedTrx.add(p.trxId);
  order.status = 'paid';
  order.trxId = p.trxId;
  order.paidAt = new Date().toISOString();
  await notify(order);
  return { ok: true, orderId: order.orderId, status: 'paid' };
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  if (req.method === 'OPTIONS') { cors(res); res.writeHead(204); return res.end(); }

  if (url.pathname === '/health') {
    return json(res, 200, { ok: true, system: 'own-sms-verify', smsConfigured: Boolean(SMS_SECRET), orders: orders.size });
  }

  if (url.pathname === '/api/orders' && req.method === 'POST') {
    const o = await body(req);
    if (!o.customer || !o.customer.fullName || !o.customer.phone || !Array.isArray(o.items) || !o.items.length) {
      return json(res, 400, { ok: false, error: 'Missing customer or items' });
    }
    const orderId = String(o.orderId || ('TIH-' + Date.now().toString(36).toUpperCase())).toUpperCase();
    if (orders.has(orderId)) return json(res, 200, { ok: true, orderId, status: orders.get(orderId).status });
    const order = {
      orderId, createdAt: new Date().toISOString(), customer: o.customer, items: o.items,
      total: Number(o.total) || 0, advance: ADVANCE, paymentMethod: o.paymentMethod || '',
      status: 'pending_payment',
    };
    orders.set(orderId, order);
    await notify(order);
    return json(res, 200, { ok: true, orderId, status: order.status, advance: ADVANCE, reference: orderId });
  }

  const statusM = url.pathname.match(/^\/api\/orders\/([A-Za-z0-9-]+)\/status$/);
  if (statusM && req.method === 'GET') {
    const order = orders.get(statusM[1].toUpperCase());
    if (!order) return json(res, 404, { ok: false, error: 'Order not found' });
    return json(res, 200, { ok: true, orderId: order.orderId, status: order.status });
  }

  if (url.pathname === '/api/sms-webhook' && req.method === 'POST') {
    const given = req.headers['x-sms-secret'] || '';
    const okSecret = SMS_SECRET && given.length === SMS_SECRET.length
      && crypto.timingSafeEqual(Buffer.from(given), Buffer.from(SMS_SECRET));
    if (!okSecret) return json(res, 401, { ok: false, error: 'Bad secret' });
    const payload = await body(req);
    const result = await handleSms(payload);
    return json(res, 200, result);
  }

  json(res, 404, { ok: false, error: 'Not found' });
});
server.listen(PORT, () => console.log('own sms-verify backend on', PORT, 'smsConfigured:', Boolean(SMS_SECRET)));
module.exports = { parseSms };
