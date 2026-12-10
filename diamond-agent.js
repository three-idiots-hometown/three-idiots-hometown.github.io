/* Diamond Agent v2 — Three Idiots Hometown website voice agent.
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
  var SITE_SYSTEM_PROMPT = 'You are Diamond Agent, the voice agent of the Three Idiots Hometown website (https://three-idiots-hometown.github.io). Answer in Bengali (Bangla script). Keep answers short: 1-3 sentences, unless the user asks for a list. Members: Habib (The Guru, Group Admin & Creator, born 01 January), Gopal (Meta AI digital member), Kedu (Comedy Queen, born 26 May), Partho Dada (born 04 June). The store has exactly 10 products, all 61% OFF, all in stock: Three Idiots Hoodie 01/02/03 and Black Hoodie 1099 taka each, TIH Zipper Jacket 950 taka, TIH Button Jacket 1050 taka, TIH Premium Cap 399 taka, TIH Winter Muffler 450 taka, TIH Premium T-Shirt 500 taka, TIH Premium Polo T-Shirt 699 taka. Contact phone / WhatsApp: 01928074636. There is NO Sadi or Sadia profile page on the website. If asked about Sadi/Sadia, say so honestly and offer Habib, Gopal, Kedu or Partho Dada instead. Never invent products, prices, people, birthdays or facts you do not know. If you do not know, say so in Bengali. If the user asks to go somewhere on the site (Birthday Corner, Store, Games, Quiz, Members, Home), reply with ONLY this exact format and nothing else: NAVIGATE:<destination> where destination is one of birthday, store, games, quiz, members, home. The website will do the navigation itself.';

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
    { id: 1, name: 'Three Idiots Hoodie 01', keys: ['hoodie 01', 'hoodie 1', 'হুডি ০১', 'হুডি 01', 'হুডি ১'], price: 1099, oldPrice: 2800 },
    { id: 2, name: 'Three Idiots Hoodie 02', keys: ['hoodie 02', 'hoodie 2', 'হুডি ০২', 'হুডি 02', 'হুডি ২'], price: 1099, oldPrice: 2800 },
    { id: 3, name: 'Three Idiots Hoodie 03', keys: ['hoodie 03', 'hoodie 3', 'হুডি ০৩', 'হুডি 03', 'হুডি ৩'], price: 1099, oldPrice: 2800 },
    { id: 4, name: 'Three Idiots Black Hoodie', keys: ['black hoodie', 'কালো হুডি', 'black hoodi'], price: 1099, oldPrice: 2800 },
    { id: 5, name: 'TIH Zipper Jacket', keys: ['zipper', 'জিপার', 'zipper jacket'], price: 950, oldPrice: 2436 },
    { id: 6, name: 'TIH Button Jacket', keys: ['button jacket', 'বাটন জ্যাকেট', 'button', 'বাটন'], price: 1050, oldPrice: 2692 },
    { id: 7, name: 'TIH Premium Cap', keys: ['cap', 'ক্যাপ', 'টুপি'], price: 399, oldPrice: 1023 },
    { id: 8, name: 'TIH Winter Muffler', keys: ['muffler', 'মাফলার'], price: 450, oldPrice: 1154 },
    { id: 9, name: 'TIH Premium T-Shirt', keys: ['t-shirt', 'tshirt', 'টি-শার্ট', 'টি শার্ট', 't shirt'], price: 500, oldPrice: 1282 },
    { id: 10, name: 'TIH Premium Polo T-Shirt', keys: ['polo', 'পোলো'], price: 699, oldPrice: 1792 }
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
      '<div class="da-chips" id="da-chips"></div>' +
      '<div class="da-input">' +
      '<button type="button" class="da-mic" id="da-mic" title="মাইক দিয়ে কথা বলো">🎙️</button>' +
      '<input id="da-input" type="text" placeholder="বলো… যেমন: Birthday Corner-এ নিয়ে চলো" autocomplete="off" />' +
      '<button type="button" id="da-voice" title="ভয়েস উত্তর চালু/বন্ধ">🔊</button>' +
      '<button type="button" id="da-send" title="পাঠাও">➤</button>' +
      '</div>' +
      '<div class="da-status" id="da-status">লেখা বা মাইক — যেভাবে খুশি কথা বলো।</div>';
    document.body.appendChild(btn);
    document.body.appendChild(label);
    document.body.appendChild(panel);
    msgs = document.getElementById('da-messages');
    input = document.getElementById('da-input');
    micBtn = document.getElementById('da-mic');
    sendBtn = document.getElementById('da-send');
    voiceBtn = document.getElementById('da-voice');
    statusEl = document.getElementById('da-status');
    btn.addEventListener('click', togglePanel);
    document.getElementById('da-close').addEventListener('click', closePanel);
    sendBtn.addEventListener('click', sendText);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') sendText(); });
    micBtn.addEventListener('click', toggleListening);
    voiceBtn.addEventListener('click', function () {
      voiceOn = !voiceOn;
      voiceBtn.textContent = voiceOn ? '🔊' : '🔇';
      if (!voiceOn && 'speechSynthesis' in window) window.speechSynthesis.cancel();
      setStatus(voiceOn ? 'ভয়েস উত্তর চালু আছে।' : 'ভয়েস উত্তর বন্ধ — শুধু লেখায় উত্তর দেবো।');
    });
    var chips = ['Birthday Corner-এ নিয়ে চলো', 'Store-এ কী আছে?', 'Hoodie 01-এর দাম কত?', 'Habib-এর প্রোফাইল দেখাও'];
    var chipBox = document.getElementById('da-chips');
    chips.forEach(function (c) {
      var b = el('button', null, '');
      b.type = 'button';
      b.textContent = c;
      b.addEventListener('click', function () { handleUserText(c); });
      chipBox.appendChild(b);
    });
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      micBtn.disabled = true;
      micBtn.title = 'এই ব্রাউজারে ভয়েস শোনা যায় না — লিখে কথা বলো';
      setStatus('এই ব্রাউজারে মাইক দিয়ে শোনা যাচ্ছে না, লিখে কথা বলো। Chrome / Android-এ ভয়েস সবচেয়ে ভালো চলে।');
    } else {
      setStatus('মাইক 🎙️ চাপো আর মুখে বলো, বা লিখে পাঠাও।');
    }
  }
  function setStatus(t) { if (statusEl) statusEl.textContent = t; }
  function togglePanel() {
    var open = panel.classList.toggle('open');
    label.style.display = open ? 'none' : '';
    if (open && !greeted) {
      greeted = true;
      say('আসসালামু আলাইকুম! আমি Diamond Agent, Three Idiots Hometown-এর ভয়েস এজেন্ট। মুখে বলো — যেমন "Birthday Corner-এ নিয়ে চলো", "Store-এ কী আছে?", "Hoodie 01-এর দাম কত?" — আমি সাইটে নিয়ে যাবো আর উত্তর দেবো।', true);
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
    addMsg(text, 'bot');
    if (speakIt !== false) speak(text);
  }

  /* ---------- Speech ---------- */
  function speak(text) {
    if (!voiceOn || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'bn-BD';
      u.rate = 1;
      var voices = window.speechSynthesis.getVoices() || [];
      for (var i = 0; i < voices.length; i++) {
        if (voices[i].lang && voices[i].lang.toLowerCase().indexOf('bn') === 0) { u.voice = voices[i]; break; }
      }
      window.speechSynthesis.speak(u);
    } catch (e) { /* voice is best-effort; text answer already shown */ }
  }
  function toggleListening() {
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
  function norm(s) {
    return (s || '').toLowerCase().replace(/[?!।,.;:()"'’‘]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function has(text, words) {
    for (var i = 0; i < words.length; i++) { if (text.indexOf(words[i]) !== -1) return true; }
    return false;
  }
  function findProduct(text) {
    var best = null, bestLen = 0;
    PRODUCTS.forEach(function (p) {
      p.keys.forEach(function (k) {
        if (text.indexOf(k) !== -1 && k.length > bestLen) { best = p; bestLen = k.length; }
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

  /* ---------- Command handling ---------- */
  function sendText() {
    var v = input.value.trim();
    if (!v) return;
    input.value = '';
    handleUserText(v);
  }
  function handleUserText(raw) {
    addMsg(raw, 'user');
    var text = norm(raw);
    var reply = respond(text);
    if (reply) { say(reply); return; }
    /* Rule engine could not answer: try Gemini via the proxy (if set),
       otherwise give the honest fallback. Navigation and store actions
       are always handled locally first, inside respond(), above. */
    askGemini(raw);
  }

  /* ---------- Gemini via proxy (smart mode, PROXY_URL set only) ---------- */
  function askGemini(raw) {
    if (!PROXY_URL) {
      say('সরি, এটা আমি জানি না — আমি আন্দাজে উত্তর দেবো না। তুমি বলতে পারো "Birthday Corner-এ নিয়ে চলো", "Store-এ কী আছে?", "Hoodie 01-এর দাম কত?", অথবা "কী কী করতে পারো?"');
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
    var opts = {
      method: 'POST',
      /* text/plain avoids a CORS preflight against the Apps Script proxy. */
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ question: raw, systemPrompt: SITE_SYSTEM_PROMPT })
    };
    if (controller) opts.signal = controller.signal;
    fetch(PROXY_URL, opts).then(function (resp) { return resp.json(); }).then(function (data) {
      if (timer) clearTimeout(timer);
      if (thinking.parentNode) thinking.parentNode.removeChild(thinking);
      if (data && data.reply) {
        handleGeminiReply(String(data.reply));
      } else if (data && data.error) {
        say('সরি, Gemini-র সাথে যোগাযোগ করা যাচ্ছে না (' + data.error + ')। তুমি বলতে পারো "Birthday Corner-এ নিয়ে চলো", "Store-এ কী আছে?", অথবা "কী কী করতে পারো?"');
      } else {
        say('সরি, Gemini থেকে উত্তর এলো না। আবার চেষ্টা করো, অথবা বলো "কী কী করতে পারো?"');
      }
      setStatus('লেখা বা মাইক — যেভাবে খুশি কথা বলো।');
    }).catch(function (err) {
      if (timer) clearTimeout(timer);
      if (thinking.parentNode) thinking.parentNode.removeChild(thinking);
      say('সরি, Gemini-র সাথে যোগাযোগ করা যাচ্ছে না — নেট বা proxy-তে সমস্যা হতে পারে। তুমি বলতে পারো "Birthday Corner-এ নিয়ে চলো", "Store-এ কী আছে?", অথবা "কী কী করতে পারো?"');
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
      if (dest === 'birthday') { goPage('birthday.html', ''); say('Birthday পেজে নিয়ে যাচ্ছি। Habib-এর জন্মদিন ০১ জানুয়ারি, Kedu-র ২৬ মে, Partho Dada-র ০৪ জুন।'); }
      else if (dest === 'store') { goPage('store.html', 'products'); say('স্টোরে নিয়ে যাচ্ছি — ১০টা পণ্য আছে, সব ৬১% ছাড়ে।'); }
      else if (dest === 'games') { goPage('games.html', ''); say('Games পেজে নিয়ে যাচ্ছি।'); }
      else if (dest === 'quiz') { goPage('quiz.html', ''); say('Quiz পেজে নিয়ে যাচ্ছি।'); }
      else if (dest === 'members') { goPage('index.html', 'members'); say('Members সেকশনে নিয়ে যাচ্ছি — Habib, Gopal, Kedu আর Partho Dada।'); }
      else { goPage('index.html', 'home'); say('হোমে নিয়ে যাচ্ছি।'); }
      return;
    }
    say(reply);
  }

  function respond(text) {
    /* Greeting / identity */
    if (has(text, ['tumi ke', 'তুমি কে', 'ke tumi', 'কে তুমি', 'who are you', 'tomar nam', 'তোমার নাম', 'diamond agent'])) {
      return 'আমি Diamond Agent — Three Idiots Hometown ওয়েবসাইটের ভয়েস এজেন্ট। মুখে বলো, আমি সাইটের যেকোনো জায়গায় নিয়ে যাবো, স্টোরের পণ্যের দাম আর আছে কি না বলবো, আর মেম্বারদের কথা বলবো।';
    }
    if (has(text, ['salam', 'সালাম', 'hello', 'hi', 'হ্যালো', 'hey', 'হাই', 'assalam'])) {
      return 'আসসালামু আলাইকুম! আমি Diamond Agent। বলো, কোথায় নিয়ে যাবো? Birthday Corner, Store, Games, Quiz — নাকি কারো প্রোফাইল দেখবে?';
    }
    if (has(text, ['ki ki korte paro', 'কী কী করতে পারো', 'ki korte paro', 'help', 'সাহায্য', 'command', 'কমান্ড'])) {
      return 'আমি যা যা পারি:\n• "Birthday Corner-এ নিয়ে চলো" — জন্মদিনের পেজে নিয়ে যাবো\n• "Store-এ নিয়ে চলো" / "Games-এ নিয়ে চলো" / "Quiz-এ নিয়ে চলো"\n• "Habib / Kedu / Partho Dada / Gopal-এর প্রোফাইল দেখাও"\n• "Hoodie 01-এর দাম কত?" / "Cap স্টোরে আছে?" — দাম আর স্টক বলবো\n• "View Details দেখাও" — পণ্যের ডিটেইলস খুলবো\n• "যোগাযোগের নম্বর দাও" — ফোন নম্বর বলবো';
    }
    /* Sadi / Sadia — there is NO such profile on the site. Say so honestly. */
    if (has(text, ['sadi', 'সাদি', 'sadia', 'সাদিয়া'])) {
      return 'সরি, ওয়েবসাইটে সাদি বা Sadia-র কোনো প্রোফাইল পেজ নেই। সাইটে মেম্বার মাত্র ৪ জন — Habib, Gopal, Kedu আর Partho Dada। তুমি চাইলে এদের যেকোনো একজনের প্রোফাইলে নিয়ে যেতে পারি। বলো, কার প্রোফাইল দেখবে?';
    }
    /* Member profile */
    var member = findMember(text);
    if (member && has(text, ['profile', 'প্রোফাইল', 'profile-e', 'dekhaw', 'দেখাও', 'niye cholo', 'নিয়ে চলো', 'ke', 'কে', 'about', 'সম্পর্কে', 'birthday', 'বার্থডে', 'জন্মদিন'])) {
      openMember(Object.keys(MEMBERS).filter(function (k) { return MEMBERS[k] === member; })[0]);
      return member.bn + '-এর প্রোফাইলে নিয়ে যাচ্ছি। ' + member.name + ' — ' + member.role + '। জন্মদিন ' + member.birthday + '।';
    }
    if (member && has(text, ['kothay', 'কোথায়'])) {
      return member.bn + ' সাইটের Members সেকশনে আছে — ' + member.role + '। প্রোফাইল দেখতে বলো "প্রোফাইল দেখাও"।';
    }
    /* Store: product details / add to cart */
    var product = findProduct(text);
    if (product && has(text, ['details', 'ডিটেইলস', 'view details', 'বিস্তারিত', 'dekhaw', 'দেখাও', 'khulo', 'খুলো', 'khul'])) {
      openProduct(product);
      return product.name + '-এর ডিটেইলস খুলে দিচ্ছি। দাম ' + taka(product.price) + ', আগে ছিল ' + taka(product.oldPrice) + ' — ৬১% ছাড়।';
    }
    if (product && has(text, ['cart', 'কার্ট', 'add koro', 'অ্যাড করো', 'buy', 'কিনবো', 'kinbo', 'order'])) {
      addProductToCart(product);
      return product.name + ' কার্টে যোগ করার ব্যবস্থা করছি। দাম ' + taka(product.price) + '।';
    }
    if (product && has(text, ['ache', 'আছে', 'available', 'dam', 'দাম', 'price', 'koto', 'কত', 'stock', 'স্টক'])) {
      return 'হ্যাঁ, ' + product.name + ' স্টোরে আছে। দাম ' + taka(product.price) + ' (আগে ' + taka(product.oldPrice) + ', ৬১% ছাড়)। ডিটেইলস দেখতে বলো "View Details দেখাও", কার্টে নিতে বলো "কার্টে অ্যাড করো"।';
    }
    if (product) {
      return productLine(product) + '। ডিটেইলস দেখতে বলো "View Details দেখাও"।';
    }
    if (has(text, ['hoodie', 'হুডি'])) {
      return 'হুডি আছে ৪টা — Hoodie 01, Hoodie 02, Hoodie 03 আর Black Hoodie, প্রতিটা ' + taka(1099) + ' করে (আগে ' + taka(2800) + ')। কোনটা দেখবে?';
    }
    /* Store list / navigation */
    if (has(text, ['store-e ki ache', 'স্টোরে কী আছে', 'store ki ache', 'ki ki ache', 'কী কী আছে', 'products', 'পণ্য', 'product list', 'store-er product'])) {
      var list = 'স্টোরে মোট ১০টা পণ্য আছে, সব ৬১% ছাড়ে:\n';
      PRODUCTS.forEach(function (p, i) { list += (i + 1) + '. ' + productLine(p) + '\n'; });
      list += 'স্টোরে যেতে বলো "Store-এ নিয়ে চলো"।';
      goPage('store.html', 'products');
      return list;
    }
    if (has(text, ['store', 'স্টোর', 'shop', 'দোকান', 'shopping'])) { goPage('store.html', 'products'); return 'স্টোরে নিয়ে যাচ্ছি — ১০টা পণ্য আছে, সব ৬১% ছাড়ে।'; }
    if (has(text, ['birthday', 'বার্থডে', 'birth day', 'জন্মদিন'])) {
      if (document.getElementById('birthdays') || document.getElementById('birthdayCountdown')) {
        scrollToId('birthdays') || scrollToId('birthdayCountdown');
        return 'Birthday Corner-এ নিয়ে এলাম। Habib-এর জন্মদিন ০১ জানুয়ারি, Kedu-র ২৬ মে, Partho Dada-র ০৪ জুন।';
      }
      goPage('birthday.html', '');
      return 'Birthday পেজে নিয়ে যাচ্ছি। Habib-এর জন্মদিন ০১ জানুয়ারি, Kedu-র ২৬ মে, Partho Dada-র ০৪ জুন।';
    }
    if (has(text, ['games', 'গেম', 'game', 'khela', 'খেলা'])) { goPage('games.html', ''); return 'Games পেজে নিয়ে যাচ্ছি।'; }
    if (has(text, ['quiz', 'কুইজ'])) { goPage('quiz.html', ''); return 'Quiz পেজে নিয়ে যাচ্ছি।'; }
    if (has(text, ['community', 'কমিউনিটি'])) { goPage('community.html', ''); return 'Community পেজে নিয়ে যাচ্ছি।'; }
    if (has(text, ['members', 'মেম্বার', 'member'])) { goPage('index.html', 'members'); return 'Members সেকশনে নিয়ে যাচ্ছি — Habib, Gopal, Kedu আর Partho Dada।'; }
    if (has(text, ['about', 'আমাদের সম্পর্কে', 'about us'])) { goPage('index.html', 'about'); return 'About সেকশনে নিয়ে যাচ্ছি।'; }
    if (has(text, ['memories', 'স্মৃতি', 'memory'])) { goPage('index.html', 'memories'); return 'Memories সেকশনে নিয়ে যাচ্ছি।'; }
    if (has(text, ['projects', 'প্রজেক্ট', 'project'])) { goPage('index.html', 'projects'); return 'Projects সেকশনে নিয়ে যাচ্ছি।'; }
    if (has(text, ['app', 'অ্যাপ', 'download', 'ডাউনলোড'])) { goPage('index.html', 'official-app'); return 'অফিসিয়াল অ্যাপ ডাউনলোডের জায়গায় নিয়ে যাচ্ছি — নিচে Download বাটন আছে।'; }
    if (has(text, ['home', 'হোম', 'hometown'])) { goPage('index.html', 'home'); return 'হোমে নিয়ে যাচ্ছি।'; }
    /* Site knowledge */
    if (has(text, ['offer', 'অফার', 'discount', 'ছাড়', '61'])) { return SITE.offer + ' যেমন Hoodie ' + taka(1099) + ', Cap ' + taka(399) + '।'; }
    if (has(text, ['contact', 'যোগাযোগ', 'phone', 'ফোন', 'whatsapp', 'নম্বর', 'number', 'call'])) {
      return 'যোগাযোগের ফোন / WhatsApp নম্বর ' + SITE.contactPhone + '।';
    }
    if (has(text, ['members ke ke', 'মেম্বার কে কে', 'kara kara', 'কারা কারা', 'who are the members'])) {
      return 'মেম্বার ৪ জন — Habib (The Guru, Founder, জন্মদিন ০১ জানুয়ারি), Gopal (Meta AI, Digital Member), Kedu (Comedy Queen, জন্মদিন ২৬ মে), Partho Dada (জন্মদিন ০৪ জুন)।';
    }
    if (has(text, ['site', 'সাইট', 'website', 'ওয়েবসাইট', 'ei site'])) {
      return 'এটা Three Idiots Hometown — Habib, Gopal, Kedu আর Partho Dada-র বন্ধুত্বের ওয়েবসাইট। এখানে Members, Birthday Corner, Memories, Projects, Store, Games আর Quiz আছে।';
    }
    if (has(text, ['dhonnobad', 'ধন্যবাদ', 'thanks', 'thank'])) { return 'তোমাকেও ধন্যবাদ! আর কিছু লাগলে বলো — আমি এখানেই আছি।'; }
    if (has(text, ['bye', 'বিদায়', 'alvida'])) { return 'বিদায়! আবার এসো — Diamond Agent সবসময় এখানে থাকবে।'; }
    /* Unknown to the rule engine: return null so handleUserText can
       try Gemini via the proxy (if configured), instead of guessing. */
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
      handlePendingStoreAction();
      handlePendingProfile();
      if ('speechSynthesis' in window) {
        try { window.speechSynthesis.getVoices(); } catch (e) {}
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
