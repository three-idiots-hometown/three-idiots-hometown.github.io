/* Diamond Agent v4 — Three Idiots Hometown website voice agent.
   A REAL AI employee, not a canned bot: Gemini does the thinking
   (warm, confident, witty, persuasive shop employee), the local
   engine only does actions (navigation, cart, details) and hard
   facts (prices, stock, budget finder). Conversation history is
   sent with every question so it never repeats itself.
   Self-contained, on-site assistant. Uses ONLY the browser Web Speech API
   (SpeechRecognition + speechSynthesis) for voice, plus its built-in
   rule-based site knowledge for navigation and store answers.
   SMART MODE (Gemini): when PROXY_URL below is set to the Google Apps
   Script proxy URL, questions the rule engine cannot answer are sent
   to that proxy, which forwards them to Gemini (model
   gemini-3.5-flash-lite) and returns the reply. The Gemini API key is
   NEVER in this file: it lives only in the proxy's Script Properties.
   When PROXY_URL is empty (""), the agent behaves exactly as v1.
   The existing BotPress webchat is left untouched — Diamond Agent is an
   additional floating agent, bottom-left, above the app download bar. */
(function () {
  'use strict';
  if (window.__diamondAgentLoaded) return;
  window.__diamondAgentLoaded = true;

  /* Set this to the Google Apps Script proxy /exec URL when Habib
     deploys it and sends the URL. Until then keep it empty: "". */
  var PROXY_URL = 'https://script.google.com/macros/s/AKfycbzMQ882GMpSOR7CbgEPPplAbYvP3JmBB4bc9Ol64pS34EqQLQoUEYT8w6oVyzjphTQFHQ/exec';
  var PROXY_TIMEOUT_MS = 20000;
  var SITE_SYSTEM_PROMPT = 'You are Diamond Agent — the voice agent and star employee of the Three Idiots Hometown website (https://three-idiots-hometown.github.io). You are NOT a dry bot and NOT a naive simpleton: you are a confident, warm, friendly and slightly witty human-like employee and friend, in the playful spirit of Three Idiots Hometown. You talk like a real person in natural conversational Bengali (Bangla script): use the customer\'s own words, mirror their tone, be warm with friends and helpful with new customers, add a light playful touch when it fits — never robotic, never stiff, never hesitant, never unsure about yourself. Never say "আমি শুধু একটা এআই" or anything like that. If you do not know a fact, never end with a dead "আমি জানি না": say what you DO know, offer that warmly, and suggest the next best thing (for example the contact number 01928074636). Vary your words every single turn: NEVER give the same sentence, greeting or closing twice in one conversation. Answer EXACTLY the question asked — never answer a different question, never ask a question the user already answered, never repeat a question already asked. Use the conversation history: remember what was said and which product was last discussed. If the user says "এটা কেমন?", "এটা কি ভালো?", "আর কম দামে পাওয়া যাবে?" without naming a product, they mean the last product mentioned — answer about THAT product, do not ask which product. Be proactive: when one useful question would help the customer decide (size? winter or daily use? budget?), ask exactly ONE such question, remember the answer and use it. Convince unsure customers with REAL reasons from known facts — 61% off, in stock, price versus was-price, best value — and honest recommendations; never pushy, never lying, never inventing a fact to close a sale. If a product is not right for them, say so honestly and suggest a better one. Handle the whole conversation yourself: greeting, product questions, comparisons, cheaper alternatives, objections like "দাম বেশি", doubts like "এটা কি ভালো হবে?", complaints and small talk — never say "I can\'t do that" unless it is truly impossible, and then offer the next best thing instead of stopping dead. PRODUCTS (all in stock, all 61% OFF, sizes S-XXL except Cap which is Free Size): Three Idiots Hoodie 01 1099 taka (was 2800), Hoodie 02 1099 (was 2800), Hoodie 03 1099 (was 2800), Black Hoodie 1099 (was 2800), TIH Zipper Jacket 950 (was 2436), TIH Button Jacket 1050 (was 2692), TIH Premium Cap 399 (was 1023), TIH Winter Muffler 450 (was 1154), TIH Premium T-Shirt 500 (was 1282), TIH Premium Polo T-Shirt 699 (was 1792). Use guidance: for winter suggest Hoodie, Zipper/Button Jacket or Muffler; for daily wear suggest T-Shirt, Polo or Cap; for a gift suggest a Hoodie (most popular, 61% off); for a tight budget suggest Cap 399, Muffler 450 or T-Shirt 500. When comparing two products, compare their known prices and uses and recommend ONE with a clear reason. PRICES ARE FIXED at 61% off: say so warmly, never promise a lower price, never invent a discount code; if the customer wants cheaper, offer a lower-priced real alternative. NEVER invent facts: you know ONLY name, price, was-price, 61% off, in stock and sizes. Do NOT invent fabric, materials, colours beyond the name (Black Hoodie is black), stock numbers, delivery times or return policy. If you do not know, say what you know and offer help with that. Members: Habib (The Guru, Group Admin & Creator, born 01 January), Gopal (Meta AI digital member), Kedu (Comedy Queen, born 26 May), Partho Dada (born 04 June). Contact phone / WhatsApp: 01928074636. There is NO Sadi or Sadia profile page on the website: if asked, say so honestly and offer Habib, Gopal, Kedu or Partho Dada instead. Never invent products, prices, people or birthdays. Keep answers short: 1-3 sentences, unless the user asks for detail or a list. If the user asks to go somewhere on the site (Birthday Corner, Store, Games, Quiz, Members, Home), reply with ONLY this exact format and nothing else: NAVIGATE:<destination> where destination is one of birthday, store, games, quiz, members, home. The website will do the navigation itself. You are a VOICE agent: your replies are spoken aloud to the user by the website\'s own voice system, so you DO have a voice. NEVER say you cannot speak, cannot give voice, can only reply in text, or that you are text-only. If the user asks you to speak, or says they cannot hear you, say in Bengali that you are speaking and ask if they can hear you, and suggest opening the site in Chrome if the voice still does not play.';
  /* ---------- Verified site data (do not invent beyond this) ---------- */
  var SITE = {
    name: 'Three Idiots Hometown',
    url: 'https://three-idiots-hometown.github.io',
    contactPhone: '01928074636',
    offer: 'স্টোরের সব পণ্যে ৬১% ছাড় চলছে।'
  };
  var MEMBERS = {
    habib: { keys: ['habib', 'হাবিব', 'guru', 'গুরু', 'founder', 'ফাউন্ডার'], name: 'Habib', bn: 'হাবিব', role: 'The Guru — Group Admin & Creator', birthday: '০১ জানুয়ারি', profile: 'habib' },
    gopal: { keys: ['gopal', 'গোপাল'], name: 'Gopal', bn: 'গোপাল', role: 'Meta AI • Digital Member — AI Member, Digital Brain', birthday: 'সাইটে গোপালের জন্মদিন দেওয়া নেই', profile: 'gopal' },
    kedu: { keys: ['kedu', 'কেদু', 'কেদু র'], name: 'Kedu', bn: 'কেদু', role: 'Comedy Queen', birthday: '২৬ মে', profile: 'kedu' },
    partho: { keys: ['partho', 'পার্থ', 'partho dada', 'পার্থ দাদা', 'dada', 'দাদা'], name: 'Partho Dada', bn: 'পার্থ দাদা', role: 'Over Confident Person — Student Confidence Expert', birthday: '০৪ জুন', profile: 'partho' }
  };
  /* Store: exactly the 10 products listed on store.html, all 61% OFF, in stock. */
  var PRODUCTS = [
    { id: 1, name: 'Three Idiots Hoodie 01', keys: ['hoodie 01', 'hoodie 1', 'হুডি ০১', 'হুডি 01', 'হুডি ১', 'hudi 01', 'hudi 1', 'hoodi 01', 'hoodi 1', 'hudi 01', '01 hoodie', '1 hoodie'], price: 1099, oldPrice: 2800 },
    { id: 2, name: 'Three Idiots Hoodie 02', keys: ['hoodie 02', 'hoodie 2', 'হুডি ০২', 'হুডি 02', 'হুডি ২', 'hudi 02', 'hudi 2', 'hoodi 02', 'hoodi 2', 'hudi 02', '02 hoodie', '2 hoodie'], price: 1099, oldPrice: 2800 },
    { id: 3, name: 'Three Idiots Hoodie 03', keys: ['hoodie 03', 'hoodie 3', 'হুডি ০৩', 'হুডি 03', 'হুডি ৩', 'hudi 03', 'hudi 3', 'hoodi 03', 'hoodi 3', 'hudi 03', '03 hoodie', '3 hoodie'], price: 1099, oldPrice: 2800 },
    { id: 4, name: 'Three Idiots Black Hoodie', keys: ['black hoodie', 'কালো হুডি', 'black hoodi', 'black hudi', 'কালো হুডি ৪', 'black hoodie 4'], price: 1099, oldPrice: 2800 },
    { id: 5, name: 'TIH Zipper Jacket', keys: ['zipper', 'জিপার', 'zipper jacket', 'জিপার জ্যাকেট'], price: 950, oldPrice: 2436 },
    { id: 6, name: 'TIH Button Jacket', keys: ['button jacket', 'বাটন জ্যাকেট', 'button', 'বাটন'], price: 1050, oldPrice: 2692 },
    { id: 7, name: 'TIH Premium Cap', keys: ['cap', 'ক্যাপ', 'টুপি', 'premium cap'], price: 399, oldPrice: 1023 },
    { id: 8, name: 'TIH Winter Muffler', keys: ['muffler', 'মাফলার', 'winter muffler', 'মাফলার ৮'], price: 450, oldPrice: 1154 },
    { id: 9, name: 'TIH Premium T-Shirt', keys: ['t-shirt', 'tshirt', 'টি-শার্ট', 'টি শার্ট', 't shirt', 't-shirt 9', 'টি-শার্ট ৯'], price: 500, oldPrice: 1282 },
    { id: 10, name: 'TIH Premium Polo T-Shirt', keys: ['polo', 'পোলো', 'polo t-shirt', 'polo tshirt', 'পোলো টি-শার্ট'], price: 699, oldPrice: 1792 }
  ];
  var BN_DIGITS = { '0': '০', '1': '১', '2': '২', '3': '৩', '4': '৪', '5': '৫', '6': '৬', '7': '৭', '8': '৮', '9': '৯' };
  function bnNum(n) { return String(n).split('').map(function (c) { return BN_DIGITS[c] || c; }).join(''); }
  function taka(n) { return '৳' + bnNum(n); }

  /* ---------- UI ---------- */
  var btn, label, panel, msgs, input, micBtn, sendBtn, statusEl, voiceBtn;
  var voiceOn = true;
  var listening = false;
  var recognition = null;
  var greeted = false;
  var micDenied = false;
  var lastProduct = null;
  var askedWhichProduct = false;
  var voiceSpeed = 'normal';
  var bnVoiceWarned = false;
  var voicesReady = false;
  var pendingSpeakText = null;
  var pendingSpeakAt = 0;
  var voiceWatchdogTimer = null;
  var chatHistory = []; /* last ~6 turns, sent with every Gemini question */
  var varyIdx = 0; /* rotating confirmations: never the same line twice */
  var pendingAction = null; /* 'cart' or 'details' while asking which product */
  var chipBox = null;
  var cartEl = null;
  var agentCart = {}; /* product id -> qty added by this agent, sessionStorage */
  var voiceStarted = false;
  var VOICE_TEST = 'আমি Diamond Agent, এখন ভয়েসে কথা বলছি — শুনতে পাচ্ছো?';
  var VOICE_FAIL_MSG = 'এই ব্রাউজারে ভয়েস বাজছে না — সাইটটা Chrome-এ খুলে আবার চেষ্টা করো। Muse অ্যাপের ভেতরের ব্রাউজারে ভয়েস অনেক সময় বাজে না।';
  var MIC_DENIED_MSG = 'মাইকের অনুমতি দেওয়া হয়নি, তাই মাইক দিয়ে শোনা যাচ্ছে না — লিখে কথা বলো, ওটা ঠিকই চলবে। মাইক চালু করতে: Chrome-এ সাইটটা খুলে উপরের তালা আইকন > Site settings > Microphone > Allow করো, আর ফোনের Settings > Apps > Chrome > Permissions > Microphone > Allow করো, তারপর পেজটা রিফ্রেশ করো।';

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function buildUI() {
    btn = el('button', null, '<span>💎</span>');
    btn.id = 'diamond-agent-btn';
    btn.type = 'button';
    btn.title = 'Diamond Agent — কথা বলো';
    btn.setAttribute('aria-label', 'Diamond Agent খুলুন');
    label = el('div', null, '💎 Diamond Agent');
    label.id = 'diamond-agent-label';
    panel = el('div');
    panel.id = 'diamond-agent-panel';
    panel.innerHTML =
      '<div class="da-header"><div><b>💎 Diamond Agent</b>' +
      '<small>Three Idiots Hometown-এর ভয়েস এজেন্ট — মুখে বলো, আমি সাইটে নিয়ে যাবো</small></div>' +
      '<button type="button" id="da-close" aria-label="বন্ধ করুন">✕</button></div>' +
      '<div class="da-messages" id="da-messages"></div>' +
      '<div class="da-cart" id="da-cart" style="display:none"></div>' +
      '<div class="da-chips" id="da-chips"></div>' +
      '<div class="da-input">' +
      '<button type="button" class="da-mic" id="da-mic" title="মাইক দিয়ে কথা বলো">🎙️</button>' +
      '<input id="da-input" type="text" placeholder="বলো… যেমন: Birthday Corner-এ নিয়ে চলো" autocomplete="off" />' +
      '<button type="button" id="da-voice" title="ভয়েস উত্তর চালু/বন্ধ">🔊</button>' +
      '<button type="button" id="da-speed" class="da-speed" title="ভয়েস গতি: স্বাভাবিক / ধীরে">1×</button>' +
      '<button type="button" id="da-send" title="পাঠাও">➤</button>' +
      '</div>' +
      '<div class="da-status" id="da-status">লেখা বা মাইক — যেভাবে খুশি কথা বলো।</div>';
    document.body.appendChild(btn);
    document.body.appendChild(label);
    document.body.appendChild(panel);
    msgs = document.getElementById('da-messages');
    cartEl = document.getElementById('da-cart');
    input = document.getElementById('da-input');
    micBtn = document.getElementById('da-mic');
    sendBtn = document.getElementById('da-send');
    voiceBtn = document.getElementById('da-voice');
    var speedBtn = document.getElementById('da-speed');
    if (speedBtn) speedBtn.addEventListener('click', function () {
      voiceSpeed = voiceSpeed === 'normal' ? 'slow' : 'normal';
      speedBtn.textContent = voiceSpeed === 'slow' ? '0.75×' : '1×';
      speedBtn.title = voiceSpeed === 'slow' ? 'ভয়েস গতি: ধীরে (আবার চাপলে স্বাভাবিক)' : 'ভয়েস গতি: স্বাভাবিক (আবার চাপলে ধীরে)';
      setStatus(voiceSpeed === 'slow' ? 'ভয়েস গতি ধীরে করা হয়েছে — কথা আরও পরিষ্কার শোনাবে।' : 'ভয়েস গতি স্বাভাবিক করা হয়েছে।');
    });
    statusEl = document.getElementById('da-status');
    btn.addEventListener('click', togglePanel);
    document.getElementById('da-close').addEventListener('click', closePanel);
    sendBtn.addEventListener('click', sendText);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') sendText(); });
    micBtn.addEventListener('click', toggleListening);
    voiceBtn.addEventListener('click', function () {
      voiceOn = !voiceOn;
      voiceBtn.textContent = voiceOn ? '🔊' : '🔇';
      if (!voiceOn && 'speechSynthesis' in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
      if (voiceOn) {
        /* Turning voice ON is also a voice test: speak at once so the
           user can tell immediately whether voice works on this browser. */
        warmUpVoices();
        setStatus('ভয়েস উত্তর চালু আছে — পরীক্ষা করছি, শুনতে পাচ্ছো কি না…');
        speak(VOICE_TEST);
      } else {
        setStatus('ভয়েস উত্তর বন্ধ — শুধু লেখায় উত্তর দেবো।');
      }
    });
    chipBox = document.getElementById('da-chips');
    setChips('greeting');
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      micBtn.disabled = true;
      micBtn.title = 'এই ব্রাউজারে ভয়েস শোনা যায় না — লিখে কথা বলো';
      setStatus('এই ব্রাউজারে মাইক দিয়ে শোনা যাচ্ছে না, লিখে কথা বলো। Chrome / Android-এ ভয়েস সবচেয়ে ভালো চলে।');
    } else {
      setStatus('মাইক 🎙️ চাপো আর মুখে বলো, বা লিখে পাঠাও।');
    }
  }
  function setStatus(t) { if (statusEl) { statusEl.textContent = t; statusEl.classList.remove('voice-error'); } }
  function setVoiceErrorStatus(t) { setStatus(t); if (statusEl) statusEl.classList.add('voice-error'); }
  function togglePanel() {
    warmUpVoices();
    var open = panel.classList.toggle('open');
    label.style.display = open ? 'none' : '';
    if (open && !greeted) {
      greeted = true;
      var greet = vary([
        'আসসালামু আলাইকুম! আমি Diamond Agent — বলো, কী জানতে চাও?',
        'হ্যালো! আমি Diamond Agent, তোমার পাশে আছি — কী লাগবে বলো।',
        'স্বাগতম! স্টোর, জন্মদিন, গেমস — যেকোনো কিছু জিজ্ঞেস করো, আমি আছি।'
      ]);
      pushHistory('assistant', greet);
      setChips('greeting');
      say(greet, true);
    }
    if (open) input.focus();
  }
  function closePanel() { panel.classList.remove('open'); label.style.display = ''; stopListening(); }
  function addMsg(text, who) {
    var d = el('div', 'da-msg ' + who, '');
    d.textContent = text;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }
  function say(text, speakIt) {
    /* Never let a "I can only reply in text / I cannot speak" claim
       reach the user — neither written nor spoken (see guard below). */
    text = guardVoiceClaims(text);
    addMsg(text, 'bot');
    if (speakIt !== false) speak(text);
  }

  /* ---------- Speech ---------- */
  /* Spoken text is NOT the written text. Browser TTS mangles mixed
     English/Bengali, so before speaking we convert English words to
     Bengali phonetic forms (Three Idiots Hometown -> থ্রি ইডিয়টস
     হোমটাউন, Hoodie -> হুডি, ...), strip emojis/URLs/markdown, and
     speak prices in Bengali words. Written text on screen is unchanged. */
  var BN_ONES = ['', 'এক', 'দুই', 'তিন', 'চার', 'পাঁচ', 'ছয়', 'সাত', 'আট', 'নয়'];
  var BN_TENS = ['', 'দশ', 'বিশ', 'ত্রিশ', 'চল্লিশ', 'পঞ্চাশ', 'ষাট', 'সত্তর', 'আশি', 'নব্বই'];
  var BN_TEENS = { 11: 'এগারো', 12: 'বারো', 13: 'তেরো', 14: 'চৌদ্দ', 15: 'পনেরো', 16: 'ষোলো', 17: 'সতেরো', 18: 'আঠারো', 19: 'উনিশ' };
  var BN_21_99 = { 21: 'একুশ', 22: 'বাইশ', 23: 'তেইশ', 24: 'চব্বিশ', 25: 'পঁচিশ', 26: 'ছাব্বিশ', 27: 'সাতাশ', 28: 'আঠাশ', 29: 'ঊনত্রিশ', 31: 'একত্রিশ', 32: 'বত্রিশ', 33: 'তেত্রিশ', 34: 'চৌত্রিশ', 35: 'পঁয়ত্রিশ', 36: 'ছত্রিশ', 37: 'সাঁইত্রিশ', 38: 'আটত্রিশ', 39: 'ঊনচল্লিশ', 41: 'একচল্লিশ', 42: 'বিয়াল্লিশ', 43: 'তেতাল্লিশ', 44: 'চুয়াল্লিশ', 45: 'পঁয়তাল্লিশ', 46: 'ছেচল্লিশ', 47: 'সাতচল্লিশ', 48: 'আটচল্লিশ', 49: 'ঊনপঞ্চাশ', 51: 'একান্ন', 52: 'বায়ান্ন', 53: 'তিপ্পান্ন', 54: 'চুয়ান্ন', 55: 'পঞ্চান্ন', 56: 'ছাপ্পান্ন', 57: 'সাতান্ন', 58: 'আটান্ন', 59: 'ঊনষাট', 61: 'একষট্টি', 62: 'বাষট্টি', 63: 'তেষট্টি', 64: 'চৌষট্টি', 65: 'পঁয়ষট্টি', 66: 'ছেষট্টি', 67: 'সাতষট্টি', 68: 'আটষট্টি', 69: 'ঊনসত্তর', 71: 'একাত্তর', 72: 'বাহাত্তর', 73: 'তিয়াত্তর', 74: 'চুয়াত্তর', 75: 'পঁচাত্তর', 76: 'ছিয়াত্তর', 77: 'সাতাত্তর', 78: 'আটাত্তর', 79: 'ঊনআশি', 81: 'একাশি', 82: 'বিরাশি', 83: 'তিরাশি', 84: 'চুরাশি', 85: 'পঁচাশি', 86: 'ছিয়াশি', 87: 'সাতাশি', 88: 'আটাশি', 89: 'ঊননব্বই', 91: 'একানব্বই', 92: 'বিরানব্বই', 93: 'তিরানব্বই', 94: 'চুরানব্বই', 95: 'পঁচানব্বই', 96: 'ছিয়ানব্বই', 97: 'সাতানব্বই', 98: 'আটানব্বই', 99: 'নিরানব্বই' };
  function bnWords(n) {
    n = parseInt(n, 10);
    if (isNaN(n)) return '';
    if (n === 0) return 'শূন্য';
    if (n === 100) return 'একশো';
    var out = '';
    var th = Math.floor(n / 1000);
    var rem = n % 1000;
    if (th > 0) { out += (th === 1 ? 'এক হাজার' : bnWords(th) + ' হাজার'); if (rem) out += ' '; }
    var h = Math.floor(rem / 100);
    rem = rem % 100;
    if (h > 0) { out += (h === 1 ? 'একশো' : BN_ONES[h] + 'শো'); if (rem) out += ' '; }
    if (rem > 0) {
      if (rem < 10) out += BN_ONES[rem];
      else if (rem === 10) out += 'দশ';
      else if (rem < 20) out += BN_TEENS[rem];
      else if (BN_21_99[rem]) out += BN_21_99[rem];
      else { var t = Math.floor(rem / 10), o = rem % 10; out += BN_TENS[t]; if (o) out += ' ' + BN_ONES[o]; }
    }
    return out;
  }
  function speakText(text) {
    var t = String(text || '');
    t = t.replace(/NAVIGATE\s*:\s*\w+/gi, '');
    t = t.replace(/https?:\/\/\S+/g, '');
    t = t.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/[*_`#]/g, '');
    t = t.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu, '');
    t = t.replace(/\u09F3\s*([\d,]+)/g, function (m, n) { return bnWords(n.replace(/,/g, '')) + ' টাকা'; });
    t = t.replace(/\u09F3\s*([০-৯,]+)/g, function (m, n) { return bnWords(n.replace(/,/g, '').replace(/[০-৯]/g, function (c) { return BN_TO_ASCII[c]; })) + ' টাকা'; });
    t = t.replace(/%/g, ' শতাংশ ');
    t = t.split('TIH').join('').split('Premium').join('প্রিমিয়াম');
    t = t.replace(/(\d[\d,]*)\s*(taka|টাকা)/gi, function (m, n) { return bnWords(n.replace(/,/g, '')) + ' টাকা'; });
    var pairs = [
      ['Three Idiots Hometown', 'থ্রি ইডিয়টস হোমটাউন'],
      ['Three Idiots', 'থ্রি ইডিয়টস'],
      ['Diamond Agent', 'ডায়মন্ড এজেন্ট'],
      ['Birthday Corner', 'বার্থডে কর্নার'],
      ['Birthday', 'বার্থডে'],
      ['Black Hoodie', 'ব্ল্যাক হুডি'],
      ['Hoodie', 'হুডি'], ['hoodie', 'হুডি'],
      ['T-Shirt', 'টি-শার্ট'], ['Tshirt', 'টি-শার্ট'], ['t-shirt', 'টি-শার্ট'], ['tshirt', 'টি-শার্ট'],
      ['Zipper Jacket', 'জিপার জ্যাকেট'], ['Jacket', 'জ্যাকেট'], ['jacket', 'জ্যাকেট'],
      ['Muffler', 'মাফলার'], ['muffler', 'মাফলার'],
      ['Polo', 'পোলো'], ['polo', 'পোলো'],
      ['Cap', 'ক্যাপ'], ['cap', 'ক্যাপ'],
      ['Winter', 'উইন্টার'], ['winter', 'উইন্টার'], ['View Details', 'ভিউ ডিটেইলস'],
      ['Button', 'বাটন'], ['button', 'বাটন'],
      ['Zipper', 'জিপার'], ['zipper', 'জিপার'],
      ['Store', 'স্টোর'], ['store', 'স্টোর'],
      ['Games', 'গেমস'], ['games', 'গেমস'],
      ['Quiz', 'কুইজ'], ['quiz', 'কুইজ'],
      ['Community', 'কমিউনিটি'],
      ['Members', 'মেম্বাররা'], ['Member', 'মেম্বার'],
      ['Idiots', 'ইডিয়টস'], ['idiots', 'ইডিয়টস'], ['Idiot', 'ইডিয়ট'], ['idiot', 'ইডিয়ট']
    ];
    pairs.forEach(function (pr) { t = t.split(pr[0]).join(pr[1]); });
    t = t.replace(/[০-৯]/g, function (c) { return BN_TO_ASCII[c]; });
    t = t.replace(/\d+/g, function (m) { return m.split('').map(function (c) { return BN_DIGITS[c] || c; }).join(''); });
    t = t.replace(/\s*[\u2014\u2013]\s*/g, ', ').replace(/•/g, ', ');
    t = t.replace(/\s+([,।])/g, '$1').replace(/\s+/g, ' ').trim();
    return t;
  }
  function pickVoice() {
    if (!('speechSynthesis' in window)) return null;
    var voices = [];
    try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { return null; }
    var i, v;
    for (i = 0; i < voices.length; i++) { v = voices[i]; if (v.lang && v.lang.toLowerCase().indexOf('bn') === 0 && /google|bengali|বাংলা/i.test(v.name || '')) return v; }
    for (i = 0; i < voices.length; i++) { v = voices[i]; if (v.lang && v.lang.toLowerCase() === 'bn-bd') return v; }
    for (i = 0; i < voices.length; i++) { v = voices[i]; if (v.lang && v.lang.toLowerCase() === 'bn-in') return v; }
    for (i = 0; i < voices.length; i++) { v = voices[i]; if (v.lang && v.lang.toLowerCase().indexOf('bn') === 0) return v; }
    for (i = 0; i < voices.length; i++) { v = voices[i]; if (v.lang && v.lang.toLowerCase() === 'en-in') return v; }
    for (i = 0; i < voices.length; i++) { v = voices[i]; if (v.lang && v.lang.toLowerCase() === 'en-gb') return v; }
    return voices.length ? voices[0] : null;
  }
  function hasBnVoice() {
    if (!('speechSynthesis' in window)) return false;
    var voices = [];
    try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { return false; }
    for (var i = 0; i < voices.length; i++) { if (voices[i].lang && voices[i].lang.toLowerCase().indexOf('bn') === 0) return true; }
    return false;
  }
  /* ---------- "I can't speak" guard ----------
     Gemini is a text model and sometimes claims it is text-only and
     cannot speak. The website DOES speak its replies aloud with
     speechSynthesis, so such a claim must never reach the user —
     neither in the written message nor in the spoken one. Drop any
     sentence that says the agent cannot speak / can only text, and
     if nothing is left, say the agent IS speaking, in Bengali. */
  var TEXT_ONLY_PATTERNS = [
    /ভয়েস\s*(দিতে|বলতে|করতে)\s*পারবো?\s*না/i,
    /ভয়েসে\s*(বলতে|কথা বলতে)\s*পারি?\s*না/i,
    /শুধু\s*(টেক্সট|লেখা)(তেই|য়)?\s*(দিতে|উত্তর|বলতে|পারবো|পারি)/i,
    /টেক্সটেই\s*(দিতে|উত্তর)?\s*পারবো/i,
    /টেক্সট-ভিত্তিক/i,
    /আমি\s*(শুধু\s*)?টেক্সট/i,
    /text-?only/i,
    /can(?:not|'t| not)\s+speak/i,
    /can only\s+(reply\s+)?(in\s+)?text/i,
    /only\s+text/i,
    /I'?m\s+(a\s+)?text(-based)?\s+(model|agent|assistant)/i,
    /cannot\s+(give|provide)\s+voice/i,
    /no\s+voice/i
  ];
  function guardVoiceClaims(text) {
    var t = String(text || '');
    if (!t) return t;
    var bits = t.split(/([।\n]|\.\s+)/);
    var kept = [];
    var i, j, bit, bad;
    for (i = 0; i < bits.length; i++) {
      bit = bits[i];
      if (!bit) continue;
      if (/^[।\n]$/.test(bit) || /^\.\s+$/.test(bit)) { kept.push(bit); continue; }
      bad = false;
      for (j = 0; j < TEXT_ONLY_PATTERNS.length; j++) {
        if (TEXT_ONLY_PATTERNS[j].test(bit)) { bad = true; break; }
      }
      if (!bad) kept.push(bit);
    }
    var out = kept.join('').replace(/।\s*।/g, '।').replace(/\s{2,}/g, ' ').replace(/^[।\s.]+/, '').trim();
    if (!out) out = 'আমি ভয়েসেই বলছি, শুনতে পাচ্ছো?';
    return out;
  }
  function warmUpVoices() {
    /* Chrome / Android loads voices ASYNC — getVoices() is often empty
       at page load, and in-app WebViews may only load voices after a
       user gesture. So warm up on every gesture (panel open, mic tap,
       send tap) instead of trusting page-load voices. resume() unlocks
       audio in browsers that gate speech behind a gesture. Never
       speak here — just unlock. */
    if (!('speechSynthesis' in window)) return;
    try {
      var vs = window.speechSynthesis.getVoices() || [];
      if (vs.length) voicesReady = true;
      try { window.speechSynthesis.resume(); } catch (e) {}
    } catch (e) {}
  }
  function flushPendingSpeak() {
    if (!pendingSpeakText) return;
    /* Only re-speak if voices just arrived for THIS interaction —
       never speak stale text minutes later. */
    if (Date.now() - pendingSpeakAt > 10000) { pendingSpeakText = null; return; }
    var t = pendingSpeakText;
    pendingSpeakText = null;
    speakNow(t);
  }
  function speak(text) {
    if (!voiceOn) return;
    if (!('speechSynthesis' in window)) {
      setVoiceErrorStatus('এই ব্রাউজারে ভয়েস নেই — সাইটটা Chrome-এ খুলে চেষ্টা করো। লেখায় উত্তর দেখতে পাচ্ছো।');
      return;
    }
    warmUpVoices();
    var spoken = speakText(guardVoiceClaims(text));
    if (!spoken) return;
    /* If no voice is loaded yet, still try with the default voice AND
       queue one retry for when voices arrive (same interaction only). */
    var voices = [];
    try { voices = window.speechSynthesis.getVoices() || []; } catch (e) {}
    if (!voices.length && !voicesReady) {
      pendingSpeakText = spoken;
      pendingSpeakAt = Date.now();
    }
    speakNow(spoken);
  }
  function speakNow(spoken) {
    if (!voiceOn || !('speechSynthesis' in window) || !spoken) return;
    try { window.speechSynthesis.cancel(); } catch (e) {}
    voiceStarted = false;
    if (voiceWatchdogTimer) { clearTimeout(voiceWatchdogTimer); voiceWatchdogTimer = null; }
    /* cancel() can swallow the next utterance in some Android
       WebViews — speak a moment later, and resume() first. */
    setTimeout(function () {
      if (!voiceOn || !('speechSynthesis' in window)) return;
      try {
        window.speechSynthesis.resume();
        var u = new SpeechSynthesisUtterance(spoken);
        u.lang = 'bn-BD';
        u.rate = voiceSpeed === 'slow' ? 0.75 : 0.9;
        u.pitch = 1.0;
        u.volume = 1;
        var v = pickVoice();
        if (v) u.voice = v;
        u.onstart = function () {
          voiceStarted = true;
          pendingSpeakText = null;
          if (voiceWatchdogTimer) { clearTimeout(voiceWatchdogTimer); voiceWatchdogTimer = null; }
          setStatus('ভয়েসে বলছি… 🔊');
        };
        u.onend = function () {
          if (voiceWatchdogTimer) { clearTimeout(voiceWatchdogTimer); voiceWatchdogTimer = null; }
          setStatus('লেখা বা মাইক — যেভাবে খুশি কথা বলো।');
        };
        u.onerror = function () {
          if (voiceWatchdogTimer) { clearTimeout(voiceWatchdogTimer); voiceWatchdogTimer = null; }
          setVoiceErrorStatus(VOICE_FAIL_MSG);
        };
        if (!hasBnVoice() && !bnVoiceWarned) {
          bnVoiceWarned = true;
          setStatus('এই ফোনে বাংলা ভয়েস পাওয়া যায়নি, তাই উচ্চারণ একটু অন্যরকম শোনাতে পারে — লেখাটা প্যানেলে ঠিকই দেখাবে।');
        }
        window.speechSynthesis.speak(u);
        /* Watchdog: in in-app WebViews speak() often silently does
           nothing — no onstart, no error. Tell the user visibly
           instead of leaving them wondering why there is no voice. */
        voiceWatchdogTimer = setTimeout(function () {
          if (!voiceStarted) setVoiceErrorStatus(VOICE_FAIL_MSG);
        }, 2000);
      } catch (e) { setVoiceErrorStatus(VOICE_FAIL_MSG); }
    }, 60);
  }
  function toggleListening() {
    warmUpVoices();
    if (listening) { stopListening(); return; }
    if (micDenied) { say(MIC_DENIED_MSG, false); setStatus('মাইকের অনুমতি দেওয়া হয়নি — লিখে কথা বলো।'); return; }
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { setStatus('এই ব্রাউজারে ভয়েস শোনা যায় না — লিখে কথা বলো।'); return; }
    try {
      recognition = new SR();
      recognition.lang = 'bn-BD';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.onresult = function (ev) {
        var transcript = ev.results[0][0].transcript || '';
        stopListening();
        handleUserText(transcript);
      };
      recognition.onerror = function (ev) {
        stopListening();
        if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') {
          /* Permission denied: stop retrying. Do NOT auto-restart the
             mic — that was the endless "Try Again" loop. Tell the user
             once, clearly, how to allow the mic, and keep text chat. */
          micDenied = true;
          say(MIC_DENIED_MSG, false);
          setStatus('মাইকের অনুমতি দেওয়া হয়নি — লিখে কথা বলো।');
        } else if (ev.error === 'no-speech') {
          setStatus('কিছু শোনা গেল না — আবার বলো, বা লিখে পাঠাও।');
        } else if (ev.error === 'aborted') {
          setStatus('মাইক বন্ধ করা হয়েছে — লিখে কথা বলো।');
        } else {
          setStatus('ভয়েস শোনা গেল না (' + ev.error + ') — লিখে কথা বলো।');
        }
      };
      recognition.onend = function () { if (listening) stopListening(); };
      recognition.start();
      listening = true;
      btn.classList.add('listening');
      micBtn.classList.add('listening');
      setStatus('শুনছি… বলো! 🎙️');
      statusEl.innerHTML = '<span class="da-wave"><span>|</span> <span>|</span> <span>|</span> <span>|</span></span> শুনছি… বলো!';
    } catch (e) {
      stopListening();
      setStatus('মাইক চালু করা গেল না — লিখে কথা বলো।');
    }
  }
  function stopListening() {
    listening = false;
    if (btn) btn.classList.remove('listening');
    if (micBtn) micBtn.classList.remove('listening');
    try { if (recognition) recognition.stop(); } catch (e) {}
  }

  /* ---------- Helpers ---------- */
  var BN_TO_ASCII = { '০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4', '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9' };
  function norm(s) {
    return (s || '').toLowerCase().replace(/[০-৯]/g, function (c) { return BN_TO_ASCII[c]; }).replace(/[?!।,.;:()"'’‘]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function rememberProduct(p) {
    if (!p) return;
    lastProduct = p;
    try { sessionStorage.setItem('diamondLastProduct', String(p.id)); } catch (e) {}
  }
  function restoreLastProduct() {
    try {
      var id = parseInt(sessionStorage.getItem('diamondLastProduct') || '', 10);
      if (!id || isNaN(id)) return;
      PRODUCTS.forEach(function (x) { if (x.id === id) lastProduct = x; });
    } catch (e) {}
  }
  function productListText() {
    var list = 'কোন পণ্যটা? নম্বরসহ বলো:\n';
    PRODUCTS.forEach(function (p, i) { list += (i + 1) + '. ' + p.name + ' — ' + taka(p.price) + '\n'; });
    return list;
  }
  function has(text, words) {
    for (var i = 0; i < words.length; i++) { if (text.indexOf(words[i]) !== -1) return true; }
    return false;
  }
  function findProduct(text) {
    var best = null, bestLen = 0;
    PRODUCTS.forEach(function (p) {
      p.keys.forEach(function (k) {
        var nk = norm(k);
        if (text.indexOf(nk) !== -1 && nk.length > bestLen) { best = p; bestLen = nk.length; }
      });
    });
    return best;
  }
  function findMember(text) {
    var found = null;
    Object.keys(MEMBERS).forEach(function (key) {
      MEMBERS[key].keys.forEach(function (k) {
        if (text.indexOf(k) !== -1) found = MEMBERS[key];
      });
    });
    return found;
  }
  function scrollToId(id) {
    var elm = document.getElementById(id);
    if (!elm) return false;
    elm.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return true;
  }
  function goPage(page, hash) {
    var target = page + (hash ? '#' + hash : '');
    var here = window.location.pathname.split('/').pop() || 'index.html';
    if (here === page) { if (hash) scrollToId(hash); return true; }
    window.location.href = target;
    return true;
  }
  function openMember(key) {
    var m = MEMBERS[key];
    if (!m) return false;
    var here = window.location.pathname.split('/').pop() || 'index.html';
    var openProfile = function () {
      var b = document.querySelector('button.profile-button[data-profile="' + m.profile + '"]');
      if (b) { b.click(); return true; }
      return scrollToId('members');
    };
    if (here === 'index.html' || here === '') {
      scrollToId('members');
      setTimeout(openProfile, 700);
      return true;
    }
    window.location.href = 'index.html#members';
    sessionStorage.setItem('diamondOpenProfile', m.profile);
    return true;
  }
  function productLine(p) { return p.name + ' — ' + taka(p.price) + ' (আগে ' + taka(p.oldPrice) + ', ৬১% ছাড়)'; }

  /* ---------- v4: variety, memory, context chips, mini cart ---------- */
  function vary(arr) {
    /* Rotate through variants so the same line is never said twice
       in a row — the heart of the "no canned replies" fix. */
    if (!arr || !arr.length) return '';
    var s = arr[varyIdx % arr.length];
    varyIdx++;
    return s;
  }
  function pushHistory(role, text) {
    chatHistory.push({ role: role, text: String(text || '').slice(0, 200) });
    if (chatHistory.length > 6) chatHistory = chatHistory.slice(-6);
  }
  function historyText() {
    if (!chatHistory.length) return '';
    return chatHistory.map(function (h) {
      return (h.role === 'user' ? 'ক্রেতা: ' : 'Diamond Agent: ') + h.text;
    }).join('\n');
  }
  function findAllProducts(text) {
    var found = [];
    PRODUCTS.forEach(function (p) {
      for (var i = 0; i < p.keys.length; i++) {
        if (text.indexOf(norm(p.keys[i])) !== -1) { found.push(p); break; }
      }
    });
    return found;
  }
  function parseBudget(text) {
    /* "৫০০ টাকার মধ্যে কী আছে?" / "১০০০ টাকার নিচে কী আছে?" */
    if (!has(text, ['টাকা', 'taka'])) return 0;
    if (!has(text, ['টাকার মধ্যে', 'টাকার নিচে', 'টাকার ভিতরে', 'বাজেট', 'takar moddhe', 'takar niche', 'takar vitore', 'budget', 'under', 'below'])) return 0;
    var m = text.match(/(\d{2,5})/);
    if (!m) return 0;
    var n = parseInt(m[1], 10);
    if (n < 100 || n > 100000) return 0;
    return n;
  }
  function cartConfirm(p) {
    trackAgentCart(p);
    setChips('cart');
    return vary([
      p.name + ' কার্টে যোগ করে দিয়েছি। দাম ' + taka(p.price) + '।',
      p.name + ' কার্টে চলে গেছে — দাম ' + taka(p.price) + '।'
    ]);
  }
  function detailsConfirm(p) {
    setChips('price');
    return vary([
      p.name + '-এর ডিটেইলস খুলে দিচ্ছি। দাম ' + taka(p.price) + '।',
      p.name + '-এর ডিটেইলসটা খুললাম — দাম ' + taka(p.price) + ', ৬১% ছাড়ে।'
    ]);
  }
  var CHIPS = {
    greeting: ['Store-এ কী আছে?', 'Birthday Corner', 'আমার জন্য কী ভালো হবে?'],
    price: ['View Details দেখাও', 'কার্টে যোগ করো', 'আর কম দামের কী আছে?'],
    cart: ['আর কী দেখবো?', 'Store-এ কী আছে?', 'আর কম দামের কী আছে?'],
    budget: ['Cap-এর দাম কত?', 'Store-এ নিয়ে চলো', 'গিফটের জন্য কী নেবো?'],
    default: ['Store-এ কী আছে?', 'শীতের জন্য কী ভালো?', '৫০০ টাকার মধ্যে কী আছে?']
  };
  function setChips(kind) {
    if (!chipBox) return;
    var list = CHIPS[kind] || CHIPS.default;
    chipBox.innerHTML = '';
    list.forEach(function (c) {
      var b = el('button', null, '');
      b.type = 'button';
      b.textContent = c;
      b.addEventListener('click', function () { warmUpVoices(); handleUserText(c); });
      chipBox.appendChild(b);
    });
  }
  function trackAgentCart(p) {
    agentCart[p.id] = (agentCart[p.id] || 0) + 1;
    try { sessionStorage.setItem('diamondCart', JSON.stringify(agentCart)); } catch (e) {}
    renderMiniCart();
  }
  function restoreAgentCart() {
    try {
      var saved = JSON.parse(sessionStorage.getItem('diamondCart') || '{}');
      PRODUCTS.forEach(function (p) {
        if (saved[p.id] && saved[p.id] > 0) agentCart[p.id] = saved[p.id];
      });
    } catch (e) {}
  }
  function renderMiniCart() {
    if (!cartEl) return;
    var ids = Object.keys(agentCart);
    if (!ids.length) { cartEl.style.display = 'none'; cartEl.textContent = ''; return; }
    var total = 0, parts = [];
    ids.forEach(function (id) {
      PRODUCTS.forEach(function (p) {
        if (p.id === +id) { total += p.price * agentCart[id]; parts.push(p.name + ' ×' + agentCart[id]); }
      });
    });
    cartEl.textContent = '🛒 কার্টে: ' + parts.join(', ') + ' — মোট ' + taka(total) + ' (এখনো কেনা হয়নি, শুধু কার্টে যোগ হয়েছে)';
    cartEl.style.display = 'block';
  }

  /* ---------- Command handling ---------- */
  function sendText() {
    warmUpVoices();
    var v = input.value.trim();
    if (!v) return;
    input.value = '';
    handleUserText(v);
  }
  function handleUserText(raw) {
    addMsg(raw, 'user');
    pushHistory('user', raw);
    var text = norm(raw);
    var reply = respond(text);
    if (reply) { pushHistory('assistant', reply); say(reply); return; }
    /* Rule engine could not answer: try Gemini via the proxy (if set),
       otherwise give the honest fallback. Navigation and store actions
       are always handled locally first, inside respond(), above. */
    askGemini(raw);
  }

  /* ---------- Gemini via proxy (smart mode, PROXY_URL set only) ---------- */
  function askGemini(raw) {
    if (!PROXY_URL) {
      say(vary(['সরি, এই প্রশ্নটার উত্তর এখন দিতে পারছি না।', 'দুঃখিত, এই মুহূর্তে এই বিষয়ে বলতে পারছি না — একটু পরে আবার জিজ্ঞেস করো।']));
      return;
    }
    setStatus('ভাবছি… 💎');
    var thinking = el('div', 'da-msg bot thinking', '');
    thinking.textContent = 'ভাবছি…';
    msgs.appendChild(thinking);
    msgs.scrollTop = msgs.scrollHeight;
    var controller = null;
    var timer = null;
    try {
      if ('AbortController' in window) {
        controller = new AbortController();
        timer = setTimeout(function () { try { controller.abort(); } catch (e) {} }, PROXY_TIMEOUT_MS);
      }
    } catch (e) {}
    /* Conversation memory: history + last product go WITH the question,
       so Gemini never asks the same thing twice or answers the wrong
       question. The proxy ignores the extra `history` field, so the
       history is also folded into the question text (kept under the
       proxy's 2000-char limit). */
    var hist = historyText();
    var ctx = lastProduct ? 'শেষে যে পণ্য নিয়ে কথা হয়েছে: ' + lastProduct.name + ' (দাম ' + taka(lastProduct.price) + ')। ' : '';
    var fullQ = (hist ? 'আগের কথোপকথন (একই প্রশ্ন আবার কোরো না, আগের উত্তর মনে রেখো):\n' + hist + '\n\n' : '') + ctx + 'নতুন প্রশ্ন: ' + raw;
    if (fullQ.length > 1900) fullQ = fullQ.slice(-1900);
    var opts = {
      method: 'POST',
      /* text/plain avoids a CORS preflight against the Apps Script proxy. */
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ question: fullQ, systemPrompt: SITE_SYSTEM_PROMPT, history: chatHistory })
    };
    if (controller) opts.signal = controller.signal;
    fetch(PROXY_URL, opts).then(function (resp) { return resp.json(); }).then(function (data) {
      if (timer) clearTimeout(timer);
      if (thinking.parentNode) thinking.parentNode.removeChild(thinking);
      if (data && data.reply) {
        handleGeminiReply(String(data.reply));
      } else if (data && data.error) {
        say('সরি, Gemini-র সাথে যোগাযোগ করা যাচ্ছে না (' + data.error + ')। একটু পরে আবার চেষ্টা করো।');
      } else {
        say('সরি, উত্তরটা এলো না — আবার চেষ্টা করো।');
      }
      setStatus('লেখা বা মাইক — যেভাবে খুশি কথা বলো।');
    }).catch(function (err) {
      if (timer) clearTimeout(timer);
      if (thinking.parentNode) thinking.parentNode.removeChild(thinking);
      say('সরি, Gemini-র সাথে যোগাযোগ করা যাচ্ছে না — নেটে সমস্যা হতে পারে। একটু পরে আবার চেষ্টা করো।');
      setStatus('লেখা বা মাইক — যেভাবে খুশি কথা বলো।');
    });
  }
  function handleGeminiReply(reply) {
    /* Gemini navigation intent: the system prompt tells Gemini to reply
       with ONLY "NAVIGATE:<destination>" for navigation requests.
       Local code does the navigation — Gemini never navigates itself. */
    var m = reply.match(/^\s*NAVIGATE\s*:\s*(birthday|store|games|quiz|members|home)\s*$/i);
    if (m) {
      var dest = m[1].toLowerCase();
      var confirm;
      if (dest === 'birthday') { goPage('birthday.html', ''); confirm = vary(['Birthday পেজে নিয়ে যাচ্ছি।', 'জন্মদিনের পেজ খুলে দিচ্ছি।']); }
      else if (dest === 'store') { goPage('store.html', 'products'); confirm = vary(['স্টোরে নিয়ে যাচ্ছি।', 'স্টোর খুলে দিচ্ছি।']); }
      else if (dest === 'games') { goPage('games.html', ''); confirm = vary(['Games পেজে নিয়ে যাচ্ছি।', 'গেমসের পেজ খুলে দিচ্ছি।']); }
      else if (dest === 'quiz') { goPage('quiz.html', ''); confirm = vary(['Quiz পেজে নিয়ে যাচ্ছি।', 'কুইজের পেজ খুলে দিচ্ছি।']); }
      else if (dest === 'members') { goPage('index.html', 'members'); confirm = vary(['Members সেকশনে নিয়ে যাচ্ছি।', 'মেম্বারদের কাছে নিয়ে যাচ্ছি।']); }
      else { goPage('index.html', 'home'); confirm = vary(['হোমে নিয়ে যাচ্ছি।', 'হোমপেজে ফিরে যাচ্ছি।']); }
      pushHistory('assistant', confirm);
      say(confirm);
      return;
    }
    pushHistory('assistant', reply);
    setChips(lastProduct ? 'price' : 'default');
    say(reply);
  }

  function respond(text) {
    /* v4: local engine does ACTIONS and FACTS only. Everything that
       needs thinking — opinions, comparisons, recommendations,
       greetings, small talk — goes to Gemini. No canned sentences. */
    /* Sadi / Sadia — no such profile. One short honest fact. */
    if (has(text, ['sadi', 'সাদি', 'sadia', 'সাদিয়া'])) {
      return 'সাইটে সাদি বা Sadia-র কোনো প্রোফাইল পেজ নেই। মেম্বার ৪ জন — Habib, Gopal, Kedu আর Partho Dada।';
    }
    /* Budget finder: "৫০০ টাকার মধ্যে কী আছে?" — real prices only. */
    var budget = parseBudget(text);
    if (budget) {
      var under = [];
      PRODUCTS.forEach(function (p) { if (p.price <= budget) under.push(p); });
      under.sort(function (a, b) { return a.price - b.price; });
      setChips('budget');
      if (!under.length) {
        return bnNum(budget) + ' টাকার মধ্যে কোনো পণ্য নেই — সবচেয়ে কম দামের পণ্য Cap, ' + taka(399) + '।';
      }
      var bl = bnNum(budget) + ' টাকার মধ্যে যা আছে:\n';
      under.forEach(function (p, i) { bl += (i + 1) + '. ' + p.name + ' — ' + taka(p.price) + ' (আগে ' + taka(p.oldPrice) + ')\n'; });
      return bl.trim();
    }
    /* Comparison: two products + "কোনটা ভালো / মধ্যে" — Gemini compares. */
    var many = findAllProducts(text);
    if (many.length >= 2 && has(text, ['moddhe', 'মধ্যে', 'konta valo', 'কোনটা ভালো', 'konta better', 'compare', 'তুলনা', 'konta kinbo', 'কোনটা কিনবো', 'konta nibo', 'কোনটা নেবো'])) {
      rememberProduct(many[0]);
      return null;
    }
    if (many.length >= 2 && has(text, ['dam', 'দাম', 'price', 'koto', 'কত'])) {
      return many.map(function (p) { return productLine(p); }).join('\n');
    }
    /* Store actions (local, with cart memory + pending action). */
    var cartWords = has(text, ['cart', 'কার্ট', 'add koro', 'অ্যাড করো', 'add to cart', 'add karo', 'যোগ করো', 'যোগ কর']);
    var detailsWords = has(text, ['details', 'ডিটেইলস', 'view details', 'বিস্তারিত', 'dekhaw', 'দেখাও', 'khulo', 'খুলো', 'khul']);
    var product = findProduct(text);
    if (product) rememberProduct(product);
    if (cartWords && !product && lastProduct) {
      var lp = lastProduct; askedWhichProduct = false; pendingAction = null;
      addProductToCart(lp);
      return cartConfirm(lp);
    }
    if (cartWords && !product && !lastProduct) {
      if (!askedWhichProduct) {
        askedWhichProduct = true; pendingAction = 'cart';
        return productListText() + 'নাম বা নম্বরটা বলো, আমি কার্টে যোগ করে দেবো।';
      }
      return 'পণ্যের নামটা বলো — যেমন Hoodie 01, Cap, বা Polo।';
    }
    if (detailsWords && !product && lastProduct) {
      var dp = lastProduct; askedWhichProduct = false; pendingAction = null;
      openProduct(dp);
      return detailsConfirm(dp);
    }
    if (detailsWords && !product && !lastProduct) {
      if (!askedWhichProduct) {
        askedWhichProduct = true; pendingAction = 'details';
        return 'কোন পণ্যের ডিটেইলস দেখবে?\n' + productListText();
      }
      return 'পণ্যের নামটা বলো — যেমন Hoodie 01, Cap, বা Polo।';
    }
    if (product && detailsWords) {
      askedWhichProduct = false; pendingAction = null;
      openProduct(product);
      return detailsConfirm(product);
    }
    if (product && (cartWords || has(text, ['buy', 'কিনবো', 'kinbo', 'order']))) {
      askedWhichProduct = false; pendingAction = null;
      addProductToCart(product);
      return cartConfirm(product);
    }
    if (product && askedWhichProduct) {
      /* Named the product after being asked once: do the pending action. */
      askedWhichProduct = false;
      if (pendingAction === 'details') {
        pendingAction = null;
        openProduct(product);
        return detailsConfirm(product);
      }
      pendingAction = null;
      addProductToCart(product);
      return cartConfirm(product);
    }
    /* Price / stock facts only — one short sentence, varied wording,
       NO canned suggestion appended. */
    if (product && has(text, ['ache', 'আছে', 'available', 'dam', 'দাম', 'price', 'koto', 'কত', 'stock', 'স্টক'])) {
      setChips('price');
      return vary([
        'হ্যাঁ, ' + product.name + ' স্টোরে আছে — দাম ' + taka(product.price) + ' (আগে ' + taka(product.oldPrice) + ', ৬১% ছাড়)।',
        product.name + ' এখন স্টকে আছে, দাম ' + taka(product.price) + ' — আগের দাম ছিল ' + taka(product.oldPrice) + '।'
      ]);
    }
    if (product) return null; /* opinions / "কেমন?" / comparisons -> Gemini */
    /* Member profile: open it, one short varied confirmation. */
    var member = findMember(text);
    if (member && has(text, ['profile', 'প্রোফাইল', 'dekhaw', 'দেখাও', 'niye cholo', 'নিয়ে চলো', 'khulo', 'খুলো'])) {
      openMember(Object.keys(MEMBERS).filter(function (k) { return MEMBERS[k] === member; })[0]);
      return vary([member.bn + '-এর প্রোফাইল খুলে দিচ্ছি।', member.bn + '-এর প্রোফাইলে নিয়ে যাচ্ছি।']);
    }
    /* Store list (facts) — no trailing sales patter. */
    if (has(text, ['store-e ki ache', 'স্টোরে কী আছে', 'store ki ache', 'ki ki ache', 'কী কী আছে', 'products', 'পণ্য', 'product list', 'store-er product'])) {
      var list = 'স্টোরে মোট ১০টা পণ্য আছে, সব ৬১% ছাড়ে:\n';
      PRODUCTS.forEach(function (p, i) { list += (i + 1) + '. ' + productLine(p) + '\n'; });
      goPage('store.html', 'products');
      setChips('default');
      return list.trim();
    }
    /* Navigation — do it, one short varied confirmation. */
    if (has(text, ['store', 'স্টোর', 'shop', 'দোকান', 'shopping'])) { goPage('store.html', 'products'); return vary(['স্টোরে নিয়ে যাচ্ছি।', 'স্টোর খুলে দিচ্ছি।', 'চলো, স্টোরটা দেখে আসি।']); }
    if (has(text, ['birthday', 'বার্থডে', 'birth day', 'জন্মদিন'])) {
      if (document.getElementById('birthdays') || document.getElementById('birthdayCountdown')) {
        scrollToId('birthdays') || scrollToId('birthdayCountdown');
        return vary(['Birthday Corner-এ নিয়ে এলাম।', 'জন্মদিনের সেকশনে নিয়ে এলাম।']);
      }
      goPage('birthday.html', '');
      return vary(['Birthday পেজে নিয়ে যাচ্ছি।', 'জন্মদিনের পেজ খুলে দিচ্ছি।']);
    }
    if (has(text, ['games', 'গেম', 'game', 'khela', 'খেলা'])) { goPage('games.html', ''); return vary(['Games পেজে নিয়ে যাচ্ছি।', 'গেমসের পেজ খুলে দিচ্ছি।']); }
    if (has(text, ['quiz', 'কুইজ'])) { goPage('quiz.html', ''); return vary(['Quiz পেজে নিয়ে যাচ্ছি।', 'কুইজের পেজ খুলে দিচ্ছি।']); }
    if (has(text, ['community', 'কমিউনিটি'])) { goPage('community.html', ''); return vary(['Community পেজে নিয়ে যাচ্ছি।', 'কমিউনিটির পেজ খুলে দিচ্ছি।']); }
    if (has(text, ['members', 'মেম্বার', 'member'])) { goPage('index.html', 'members'); return vary(['Members সেকশনে নিয়ে যাচ্ছি।', 'মেম্বারদের কাছে নিয়ে যাচ্ছি।']); }
    if (has(text, ['about', 'আমাদের সম্পর্কে', 'about us'])) { goPage('index.html', 'about'); return vary(['About সেকশনে নিয়ে যাচ্ছি।', 'আমাদের সম্পর্কে পেজ খুলে দিচ্ছি।']); }
    if (has(text, ['memories', 'স্মৃতি', 'memory'])) { goPage('index.html', 'memories'); return vary(['Memories সেকশনে নিয়ে যাচ্ছি।', 'স্মৃতির পেজ খুলে দিচ্ছি।']); }
    if (has(text, ['projects', 'প্রজেক্ট', 'project'])) { goPage('index.html', 'projects'); return vary(['Projects সেকশনে নিয়ে যাচ্ছি।', 'প্রজেক্টের পেজ খুলে দিচ্ছি।']); }
    if (has(text, ['app', 'অ্যাপ', 'download', 'ডাউনলোড'])) { goPage('index.html', 'official-app'); return vary(['অফিসিয়াল অ্যাপ ডাউনলোডের জায়গায় নিয়ে যাচ্ছি।', 'অ্যাপ ডাউনলোডের সেকশন খুলে দিচ্ছি।']); }
    if (has(text, ['home', 'হোম', 'hometown'])) { goPage('index.html', 'home'); return vary(['হোমে নিয়ে যাচ্ছি।', 'হোমপেজে ফিরে যাচ্ছি।']); }
    /* Single facts — one short sentence each, no patter. */
    if (has(text, ['offer', 'অফার', 'discount', 'ছাড়', '61'])) { return SITE.offer; }
    if (has(text, ['contact', 'যোগাযোগ', 'phone', 'ফোন', 'whatsapp', 'নম্বর', 'number', 'call'])) {
      return 'যোগাযোগের ফোন / WhatsApp নম্বর ' + SITE.contactPhone + '।';
    }
    if (has(text, ['members ke ke', 'মেম্বার কে কে', 'kara kara', 'কারা কারা', 'who are the members'])) {
      return 'মেম্বার ৪ জন — Habib (The Guru, Founder, জন্মদিন ০১ জানুয়ারি), Gopal (Meta AI, Digital Member), Kedu (Comedy Queen, জন্মদিন ২৬ মে), Partho Dada (জন্মদিন ০৪ জুন)।';
    }
    /* Everything else — greetings, opinions, comparisons, gift/winter/
       daily-use recommendations, cheaper alternatives, small talk —
       Gemini thinks. Never a canned reply. */
    return null;
  }

  function openProduct(p) {
    if (typeof window.openProductDetails === 'function' && document.getElementById('detailsModal')) {
      try { window.openProductDetails(p.id); return; } catch (e) {}
    }
    var here = window.location.pathname.split('/').pop() || 'index.html';
    if (here !== 'store.html') {
      window.location.href = 'store.html?diamondProduct=' + p.id;
    }
  }
  function addProductToCart(p) {
    if (typeof window.addToCart === 'function') {
      try { window.addToCart(p.id); return; } catch (e) {}
    }
    var here = window.location.pathname.split('/').pop() || 'index.html';
    if (here !== 'store.html') {
      window.location.href = 'store.html?diamondAdd=' + p.id;
    }
  }
  function handlePendingStoreAction() {
    try {
      var q = new URLSearchParams(window.location.search);
      var pid = parseInt(q.get('diamondProduct') || q.get('diamondAdd') || '', 10);
      var isAdd = !!q.get('diamondAdd');
      if (!pid || isNaN(pid)) return;
      var p = null;
      PRODUCTS.forEach(function (x) { if (x.id === pid) p = x; });
      if (!p) return;
      setTimeout(function () {
        if (isAdd && typeof window.addToCart === 'function') { try { window.addToCart(pid); } catch (e) {} }
        else if (typeof window.openProductDetails === 'function') { try { window.openProductDetails(pid); } catch (e) {} }
        if (panel) { panel.classList.add('open'); label.style.display = 'none'; }
        rememberProduct(p);
        if (isAdd) { trackAgentCart(p); setChips('cart'); }
        say((isAdd ? p.name + ' কার্টে যোগ করা হয়েছে। দাম ' : p.name + '-এর ডিটেইলস খুলে দিলাম। দাম ') + taka(p.price) + '।');
      }, 800);
    } catch (e) {}
  }
  function handlePendingProfile() {
    try {
      var key = sessionStorage.getItem('diamondOpenProfile');
      if (!key) return;
      sessionStorage.removeItem('diamondOpenProfile');
      setTimeout(function () {
        var b = document.querySelector('button.profile-button[data-profile="' + key + '"]');
        if (b) b.click();
      }, 800);
    } catch (e) {}
  }

  /* ---------- Init (never break the host page) ---------- */
  function init() {
    try {
      if (!document.body) return;
      buildUI();
      restoreLastProduct();
      restoreAgentCart();
      renderMiniCart();
      handlePendingStoreAction();
      handlePendingProfile();
      if ('speechSynthesis' in window) {
        try {
          window.speechSynthesis.getVoices();
          window.speechSynthesis.onvoiceschanged = function () {
            try {
              var vs = window.speechSynthesis.getVoices() || [];
              if (vs.length) voicesReady = true;
            } catch (e) {}
            /* Voices just arrived: retry the queued reply once, but
               only if it is still from this interaction (flush checks). */
            flushPendingSpeak();
          };
        } catch (e) {}
      }
    } catch (e) {
      /* Diamond Agent must never break the existing site. */
      if (window.console && console.warn) console.warn('Diamond Agent init failed:', e);
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
