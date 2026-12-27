// Three Idiots Hometown store payment backend (zero dependencies, Node 18+)
// Secrets ONLY in environment variables. Never commit real keys.
// Env: UDDOKTAPAY_BASE_URL, UDDOKTAPAY_API_KEY, ORDER_SHEET_WEBHOOK_URL,
//      NOTIFY_WEBHOOK_URL, STORE_ORIGIN, ADVANCE_AMOUNT, PORT
const http = require('http');

const PORT = process.env.PORT || 3000;
const ADVANCE = Number(process.env.ADVANCE_AMOUNT || 300);
const ORIGIN = process.env.STORE_ORIGIN || 'https://three-idiots-hometown.github.io';
const UP_BASE = (process.env.UDDOKTAPAY_BASE_URL || '').replace(/\/$/, '');
const UP_KEY = process.env.UDDOKTAPAY_API_KEY || '';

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
async function post(url, payload, headers = {}) {
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(payload),
  });
  const text = await r.text();
  let data; try { data = JSON.parse(text); } catch { data = { raw: text }; }
  return { status: r.status, data };
}
async function saveOrder(order) {
  // Google Apps Script webhook appends a row to Boss's Sheet.
  if (process.env.ORDER_SHEET_WEBHOOK_URL) {
    try { await post(process.env.ORDER_SHEET_WEBHOOK_URL, order); } catch (e) { console.error('sheet save failed', e.message); }
  }
  if (process.env.NOTIFY_WEBHOOK_URL) {
    try { await post(process.env.NOTIFY_WEBHOOK_URL, { text: `New order ${order.orderId} | ${order.customer.fullName} | ${order.customer.phone} | Total ৳${order.total} | Advance ৳${order.advance} | ${order.paymentMethod} | Status: ${order.status}` }); } catch (e) { console.error('notify failed', e.message); }
  }
  console.log('ORDER', JSON.stringify(order));
}
async function verifyInvoice(invoiceId) {
  return post(`${UP_BASE}/api/verify-payment`, { invoice_id: invoiceId },
    { 'RT-UDDOKTAPAY-API-KEY': UP_KEY });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  if (req.method === 'OPTIONS') { cors(res); res.writeHead(204); return res.end(); }

  if (url.pathname === '/health') {
    return json(res, 200, { ok: true, paymentConfigured: Boolean(UP_BASE && UP_KEY) });
  }

  if (url.pathname === '/api/orders' && req.method === 'POST') {
    const o = await body(req);
    if (!o.customer || !o.customer.fullName || !o.customer.phone || !Array.isArray(o.items) || !o.items.length) {
      return json(res, 400, { ok: false, error: 'Missing customer or items' });
    }
    const order = {
      orderId: o.orderId || ('TIH-' + Date.now().toString(36).toUpperCase()),
      createdAt: new Date().toISOString(),
      customer: o.customer, items: o.items,
      total: Number(o.total) || 0, advance: ADVANCE,
      paymentMethod: o.paymentMethod || '', status: 'pending_payment',
    };
    if (!UP_BASE || !UP_KEY) {
      order.status = 'setup_pending_manual';
      await saveOrder(order);
      return json(res, 200, { ok: true, setupPending: true, orderId: order.orderId,
        message: 'Payment auto-verify setup pending. Order saved; manual payment fallback.' });
    }
    try {
      const r = await post(`${UP_BASE}/api/checkout-v2`, {
        full_name: order.customer.fullName,
        email: order.customer.email || 'customer@three-idiots-hometown.github.io',
        amount: String(ADVANCE),
        metadata: { order_id: order.orderId, phone: order.customer.phone, method: order.paymentMethod },
        redirect_url: `${ORIGIN}/store.html?payment=success&order=${order.orderId}`,
        return_type: 'GET',
        cancel_url: `${ORIGIN}/store.html?payment=cancelled&order=${order.orderId}`,
        webhook_url: `${process.env.PUBLIC_BASE_URL || ''}/api/webhook`,
      }, { 'RT-UDDOKTAPAY-API-KEY': UP_KEY });
      const paymentUrl = r.data && (r.data.payment_url || r.data.paymentUrl);
      await saveOrder(order);
      if (!paymentUrl) return json(res, 502, { ok: false, orderId: order.orderId, error: 'Payment session failed', detail: r.data });
      return json(res, 200, { ok: true, orderId: order.orderId, payment_url: paymentUrl });
    } catch (e) {
      await saveOrder(order);
      return json(res, 502, { ok: false, orderId: order.orderId, error: e.message });
    }
  }

  if (url.pathname === '/api/verify' && req.method === 'GET') {
    const invoiceId = url.searchParams.get('invoice_id');
    if (!invoiceId || !UP_BASE || !UP_KEY) return json(res, 400, { ok: false, error: 'invoice_id / config missing' });
    const r = await verifyInvoice(invoiceId);
    return json(res, 200, { ok: true, verify: r.data });
  }

  if (url.pathname === '/api/webhook' && req.method === 'POST') {
    if (!UP_KEY || req.headers['rt-uddoktapay-api-key'] !== UP_KEY) {
      return json(res, 400, { ok: false, error: 'Bad key' });
    }
    const p = await body(req);
    if (p.invoice_id) {
      const r = await verifyInvoice(p.invoice_id); // never trust webhook body alone
      console.log('WEBHOOK VERIFIED', JSON.stringify(r.data));
      if (process.env.ORDER_SHEET_WEBHOOK_URL) {
        try { await post(process.env.ORDER_SHEET_WEBHOOK_URL, { type: 'payment_verified', invoice_id: p.invoice_id, verify: r.data }); } catch {}
      }
    }
    return json(res, 200, { ok: true });
  }

  json(res, 404, { ok: false, error: 'Not found' });
});
server.listen(PORT, () => console.log('payment backend on', PORT, 'configured:', Boolean(UP_BASE && UP_KEY)));
