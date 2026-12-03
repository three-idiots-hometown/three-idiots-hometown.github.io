const people = {
  habib: {
    name: "Habibur Rahman Habib",
    nickname: "Habib",
    role: "The Guru",
    image: document.querySelector('.vip-card .avatar img')?.src || "",
    age: "19",
    className: "12th",
    status: "Active",
    bio: "Founder and creator of Three Idiots Hometown. A creative personality focused on YouTube, gaming modifications, voice and digital content.",
    position: "VIP Founder • Group Admin & Creator",
    achievements: "Founder of Three Idiots Hometown • Voice Specialist • Content Creator • YouTuber",
    type: "VIP Founder",
    vip: true
  },

  gopal: {
    name: "Gopal (Meta AI)",
    nickname: "Gopal",
    role: "Digital AI Member",
    image: "",
    age: "AI",
    className: "Digital Member",
    status: "Active",
    bio: "Our digital AI member — part of the hometown for conversations, ideas and creative discussions.",
    position: "Digital Member",
    achievements: "AI Assistance • Conversations • Creative Ideas",
    type: "AI Member"
  },

  partho: {
    name: "Partho Kumar",
    nickname: "Partho Dada",
    role: "OVER CONFIDENT PERSON",
    image: document.querySelector('.member-card:nth-child(4) .avatar img')?.src || "",
    age: "18",
    className: "12th",
    status: "Active",
    bio: "Confidence এমন পর্যায়ে যে প্রস্তুতি ছাড়াই নিজেকে সব বিষয়ে Expert মনে করেন! কথায় পাহাড় জয়, কাজে মাঝে মাঝে বিরতি!",
    position: "Group Member",
    achievements: "Overconfidence Champion • বইয়ের সঙ্গে দূরত্ব বজায় রাখার বিশেষ দক্ষতা • আত্মবিশ্বাসে ১০০/১০০",
    type: "Human Member"
  },

  kedu: {
    name: "Fahmida Naznin Bindu",
    nickname: "Kedu",
    role: "Oshikkito Women",
    image: document.querySelector('.member-card:nth-child(3) .avatar img')?.src || "",
    age: "18",
    className: "12th",
    status: "Active",
    bio: "Three Idiots Hometown-এর Comedy Queen! পড়াশোনার সময় উধাও, কিন্তু হাসি-ঠাট্টার আসরে সবার আগে হাজির!",
    position: "Group Member",
    achievements: "Comedy Queen • বইয়ের সঙ্গে লুকোচুরি খেলার অভিজ্ঞতা • Gadhar Dak Specialist",
    type: "Human Member"
  }
};

const homePage = document.getElementById("homePage");
const profilePage = document.getElementById("profilePage");

document.querySelectorAll(".profile-button").forEach(button => {
  button.addEventListener("click", () => {
    const person = people[button.dataset.profile];
    if (!person) return;

    homePage.hidden = true;
    profilePage.hidden = false;

    const box = document.getElementById("profileBox");
    box.classList.toggle("vip-profile", Boolean(person.vip));

    const avatar = document.getElementById("profileAvatar");
    avatar.innerHTML = person.image
      ? `<img src="${person.image}" alt="${person.nickname}">`
      : person.nickname.charAt(0);

    document.getElementById("profileVipLabel").innerHTML =
      person.vip ? '<span class="vip-label">★ VIP • FOUNDER • CREATOR ★</span>' : "";

    document.getElementById("profileName").textContent = person.nickname;
    document.getElementById("profileRole").textContent = person.role;
    document.getElementById("profileTags").innerHTML =
      `<span class="tag">${person.type}</span>`;
    document.getElementById("profileBio").textContent = person.bio;
    document.getElementById("vipPanel").hidden = !person.vip;

    document.getElementById("profileInfo").innerHTML = `
      <div><strong>Full Name:</strong> ${person.name}</div>
      <div><strong>Age:</strong> ${person.age}</div>
      <div><strong>Class:</strong> ${person.className}</div>
      <div><strong>Active Status:</strong> 🟢 ${person.status}</div>
      <div><strong>Position:</strong> ${person.position}</div>
      <div><strong>Achievements:</strong> ${person.achievements}</div>
    `;

    window.scrollTo({top: 0, behavior: "smooth"});
  });
});

document.getElementById("backButton").addEventListener("click", () => {
  profilePage.hidden = true;
  homePage.hidden = false;
  document.getElementById("members").scrollIntoView({behavior: "smooth"});
});


const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});

// BIRTHDAY COUNTDOWN
function updateBirthdayCountdown() {
  const birthdays = [
    { name: "Habib", month: 0, day: 1 },
    { name: "Kedu", month: 4, day: 26 },
    { name: "Partho Dada", month: 5, day: 4 }
  ];

  const now = new Date();
  let upcoming = [];

  birthdays.forEach(person => {
    let nextBirthday = new Date(
      now.getFullYear(),
      person.month,
      person.day,
      0, 0, 0
    );

    if (nextBirthday < now) {
      nextBirthday.setFullYear(now.getFullYear() + 1);
    }

    upcoming.push({
      ...person,
      date: nextBirthday
    });
  });

  upcoming.sort((a, b) => a.date - b.date);

  const next = upcoming[0];
  const difference = next.date - now;
  const days = Math.ceil(difference / (1000 * 60 * 60 * 24));

  const box = document.getElementById("birthdayCountdown");

  if (box) {
    box.innerHTML = days === 0
      ? `🎂 Today is ${next.name}'s Birthday! Happy Birthday! 🎉`
      : `🎉 Next Birthday: ${next.name}<br>⏳ Only ${days} days to go!`;
  }
}

updateBirthdayCountdown();


const birthdayPopup = document.getElementById("birthdayPopup");
const birthdayOpenBtn = document.getElementById("birthdayOpenBtn");
const birthdayCloseBtn = document.getElementById("birthdayCloseBtn");

birthdayOpenBtn.addEventListener("click", () => {
  birthdayPopup.classList.add("active");
});

birthdayCloseBtn.addEventListener("click", () => {
  birthdayPopup.classList.remove("active");
});

birthdayPopup.addEventListener("click", (event) => {
  if (event.target === birthdayPopup) {
    birthdayPopup.classList.remove("active");
  }
});


/* =====================================
   GOPAL AI - COMPLETE CHAT SYSTEM
   Three Idiots Hometown
===================================== */

const gopalChatBtn = document.getElementById("gopalChatBtn");
const gopalChatBox = document.getElementById("gopalChatBox");
const gopalCloseBtn = document.getElementById("gopalCloseBtn");
const gopalInput = document.getElementById("gopalInput");
const gopalSendBtn = document.getElementById("gopalSendBtn");
const gopalMessages = document.getElementById("gopalMessages");

// OPEN CHAT
if (gopalChatBtn && gopalChatBox) {
  gopalChatBtn.addEventListener("click", () => {
    gopalChatBox.classList.add("active");
    gopalInput?.focus();
  });
}

// CLOSE CHAT
if (gopalCloseBtn && gopalChatBox) {
  gopalCloseBtn.addEventListener("click", () => {
    gopalChatBox.classList.remove("active");
  });
}

// CLOSE BY CLICKING OUTSIDE
if (gopalChatBox) {
  gopalChatBox.addEventListener("click", event => {
    if (event.target === gopalChatBox) {
      gopalChatBox.classList.remove("active");
    }
  });
}

// TEXT MATCHER
function gopalHas(q, words) {
  return words.some(word => q.includes(word));
}

// RANDOM REPLY
function gopalRandom(replies) {
  return replies[Math.floor(Math.random() * replies.length)];
}

// MEMBER INFORMATION
function gopalMemberInfo(member) {
  if (!member) return null;

  return `${member.nickname}
পূর্ণ নাম: ${member.name}
পরিচয়: ${member.role}
পদ: ${member.position}
বয়স: ${member.age}
শ্রেণি: ${member.className}
অবস্থা: ${member.status}
পরিচিতি: ${member.bio}
অর্জন: ${member.achievements}`;
}

// MAIN AI REPLY
function gopalReply(question) {

  const q = question.toLowerCase().trim();

  if (!q) {
    return "কিছু একটা লিখুন! আমি শুনছি। 😎";
  }

  // GREETINGS
  if (gopalHas(q, [
    "আসসালামু", "সালাম", "hello", "hi ", "হ্যালো", "হাই"
  ])) {
    return gopalRandom([
      "ওয়ালাইকুম আসসালাম! কী খবর? 😎",
      "হ্যালো! GOPAL AI হাজির! 🤖",
      "এই যে! আজ কী নিয়ে আড্ডা হবে? 😂"
    ]);
  }

  // IDENTITY
  if (gopalHas(q, [
    "তোমার নাম", "তুমি কে", "your name", "who are you"
  ])) {
    return "আমার নাম GOPAL AI! আমি Three Idiots Hometown-এর ডিজিটাল সহকারী। 🤖❤️";
  }

  // GROUP MEMBERS
  if (gopalHas(q, [
    "সদস্য", "member", "কারা আছে", "কে কে", "কয়জন"
  ])) {
    return `আমাদের Three Idiots Hometown-এর সদস্যরা:

👑 Habib — The Guru
😎 Partho Dada — Group Member
😂 Kedu — Group Member
🤖 Gopal — Digital AI Member

আমরা চারজনের ডিজিটাল পরিবার! ❤️`;
  }

  // FOUNDER
  if (gopalHas(q, [
    "প্রতিষ্ঠাতা", "founder", "মালিক", "owner", "কে বানিয়েছে"
  ])) {
    return "Three Idiots Hometown-এর প্রতিষ্ঠাতা Habibur Rahman Habib। তাঁর পরিচিতি The Guru। 👑";
  }

  // HABIB
  if (gopalHas(q, ["হাবিব", "habib"])) {
    return gopalMemberInfo(people.habib);
  }

  // PARTHO
  if (gopalHas(q, ["পার্থ", "partho", "দাদা"])) {
    return gopalMemberInfo(people.partho);
  }

  // KEDU
  if (gopalHas(q, ["কেদু", "kedu", "fahmida", "bindu"])) {
    return gopalMemberInfo(people.kedu);
  }

  // GOPAL
  if (gopalHas(q, ["গোপাল", "gopal", "meta ai"])) {
    return gopalMemberInfo(people.gopal);
  }

  // BIRTHDAYS
  if (gopalHas(q, ["জন্মদিন", "birthday", "জন্ম তারিখ"])) {
    return `আমাদের Birthday Calendar! 🎂

🎉 Habib — ১ জানুয়ারি
🎉 Kedu — ২৬ মে
🎉 Partho Dada — ৪ জুন

জন্মদিন ভুলে গেলে কিন্তু রক্ষা নেই! 😂`;
  }

  // GROUP HISTORY / ABOUT
  if (gopalHas(q, [
    "গ্রুপ", "group", "three idiots", "hometown",
    "আমাদের সম্পর্কে", "ইতিহাস"
  ])) {
    return "Three Idiots Hometown হলো আমাদের বন্ধুত্ব, স্মৃতি, আড্ডা ও সৃজনশীল কাজের একটি ছোট্ট পরিবার। এর প্রতিষ্ঠাতা Habibur Rahman Habib। ❤️";
  }

  // HOW ARE YOU
  if (gopalHas(q, [
    "কেমন আছ", "কেমন আছেন", "how are you"
  ])) {
    return gopalRandom([
      "আমি তো AI! আমার আবার মন খারাপ হয় নাকি! 😂",
      "একদম ফিট! প্রসেসর গরম, কিন্তু আড্ডা বন্ধ নেই! 🤖",
      "ভালো আছি! আপনার খবর কী? 😎"
    ]);
  }

  // THANKS
  if (gopalHas(q, [
    "ধন্যবাদ", "thanks", "thank you"
  ])) {
    return "আপনাকেও ধন্যবাদ! তবে এত ভদ্রতা কেন? আমরা তো একই পরিবারের! ❤️😂";
  }

  // JOKES
  if (gopalHas(q, [
    "জোক", "জোকস", "কৌতুক", "joke", "funny"
  ])) {
    return gopalRandom([
      "শিক্ষক: পড়াশোনা করো না কেন? ছাত্র: বই খুললেই ঘুম আসে! শিক্ষক: বই বন্ধ করলে? ছাত্র: তখন স্বপ্নে পড়ি! 😂",
      "বন্ধু: তুমি এত চুপচাপ কেন? AI: ব্যাকগ্রাউন্ডে ১০০টা চিন্তা চলছে! 🤣",
      "পরীক্ষার আগে সবাই বলে, সব পারি। প্রশ্নপত্র দেখার পর সবাই বলে, এই অধ্যায়টা সিলেবাসে ছিল? 😭"
    ]);
  }

  // FUNNY ROAST
  if (gopalHas(q, [
    "পাগল", "বোকা", "গাধা", "বুদ্ধু", "idiot"
  ])) {
    return gopalRandom([
      "নিজের দিকে একবার তাকান, তারপর আমাকে বিচার করবেন! 😂",
      "আমাকে বোকা বলছেন? আপনার প্রশ্নের জন্য আলাদা প্রসেসর লাগবে! 🤣",
      "আচ্ছা, আজকে আপনাকে জিততে দিলাম! 😎"
    ]);
  }

  // TECHNICAL KNOWLEDGE
  if (gopalHas(q, ["javascript", "জাভাস্ক্রিপ্ট"])) {
    return "JavaScript হলো একটি Programming Language। ওয়েবসাইটে Button Click, Interaction এবং Dynamic Features তৈরি করতে এটি ব্যবহার হয়।";
  }

  if (gopalHas(q, ["html"])) {
    return "HTML হলো ওয়েবসাইটের মূল কাঠামো তৈরির ভাষা। Heading, Paragraph, Image ও Button বসাতে HTML ব্যবহার হয়।";
  }

  if (gopalHas(q, ["css"])) {
    return "CSS দিয়ে ওয়েবসাইটের ডিজাইন, রং, আকার, Layout ও Animation নিয়ন্ত্রণ করা হয়।";
  }

  if (gopalHas(q, ["api"])) {
    return "API হলো দুটি Software-এর মধ্যে যোগাযোগের একটি ব্যবস্থা। AI API ব্যবহার করলে ওয়েবসাইট বাইরের AI Model-এর সঙ্গে যোগাযোগ করতে পারে।";
  }

  if (gopalHas(q, [
    "অ্যালগরিদম", "algorithm"
  ])) {
    return "Algorithm হলো কোনো সমস্যা সমাধানের জন্য সাজানো ধাপে ধাপে নির্দেশনা। যেমন রান্নার রেসিপিও এক ধরনের Algorithm! 😎";
  }

  if (gopalHas(q, [
    "কৃত্রিম বুদ্ধিমত্তা", "artificial intelligence", "ai কী", "what is ai"
  ])) {
    return "Artificial Intelligence বা AI হলো এমন প্রযুক্তি, যা তথ্য বিশ্লেষণ করে নির্দিষ্ট বুদ্ধিবৃত্তিক কাজ করতে পারে। 🤖";
  }

  if (gopalHas(q, [
    "machine learning", "মেশিন লার্নিং"
  ])) {
    return "Machine Learning হলো AI-এর একটি শাখা, যেখানে কম্পিউটার তথ্য থেকে প্যাটার্ন শিখে নির্দিষ্ট কাজ করতে পারে।";
  }

  if (gopalHas(q, [
    "quantum", "কোয়ান্টাম"
  ])) {
    return "Quantum Computing হলো কোয়ান্টাম পদার্থবিজ্ঞানের নীতি ব্যবহার করে গণনা করার একটি বিশেষ পদ্ধতি। বিষয়টি বেশ জটিল! 😎";
  }

  // WEIRD QUESTIONS
  if (gopalHas(q, [
    "আজব", "অদ্ভুত", "উল্টাপাল্টা", "weird"
  ])) {
    return gopalRandom([
      "ভাই, এই প্রশ্নটা কোথা থেকে আমদানি করলেন? NASA-ও উত্তর খুঁজবে! 😂🚀",
      "এই প্রশ্ন শুনে আমার প্রসেসর একটু বিরতি চাচ্ছে! 🤣",
      "প্রশ্নটা অদ্ভুত, কিন্তু আপনার কল্পনাশক্তি অসাধারণ! 😂"
    ]);
  }

  // HARD QUESTIONS
  if (gopalHas(q, [
    "কঠিন প্রশ্ন", "hard question", "technical",
    "টেকনিক্যাল", "সমাধান কর"
  ])) {
    return "ওহহ! 😭 প্রশ্নটা দেখে আমার প্রসেসরও পানি খুঁজছে! প্রশ্নটা একটু বিস্তারিত বলুন, দেখি সাহায্য করতে পারি! 🤖";
  }

  // RANDOM CONVERSATION
  if (gopalHas(q, [
    "ভালোবাস", "বন্ধু", "friend", "বন্ধুত্ব"
  ])) {
    return "Three Idiots Hometown-এর বন্ধুত্বই আসল! আমি তো শুধু ডিজিটাল আড্ডার সঙ্গী। ❤️";
  }

  // UNKNOWN QUESTION
  return gopalRandom([
    "এই প্রশ্নের উত্তর আমার বর্তমান তথ্যভান্ডারে নেই। একটু বুঝিয়ে বলবেন? 🤔",
    "হুম! বিষয়টা নতুন। এ সম্পর্কে আমার কাছে এখনো যথেষ্ট তথ্য নেই। 😅",
    "এবার আমাকে একটু পড়াশোনা করাতে হবে মনে হচ্ছে! 😂",
    "প্রশ্নটা ভালো! কিন্তু বানিয়ে উত্তর দেওয়ার চেয়ে না জানাটা স্বীকার করাই ভালো। 🤖"
  ]);
}

// SEND MESSAGE
function gopalSendMessage() {

  if (!gopalInput || !gopalMessages) return;

  const question = gopalInput.value.trim();

  if (!question) return;

  // USER MESSAGE
  const userMessage = document.createElement("div");
  userMessage.className = "gopal-message user";
  userMessage.textContent = question;

  gopalMessages.appendChild(userMessage);

  // BOT MESSAGE
  const answer = gopalReply(question);

  const botMessage = document.createElement("div");
  botMessage.className = "gopal-message bot";
  botMessage.textContent = answer;

  gopalMessages.appendChild(botMessage);

  // CLEAR INPUT
  gopalInput.value = "";

  // SCROLL TO BOTTOM
  gopalMessages.scrollTop = gopalMessages.scrollHeight;
}

// SEND BUTTON
if (gopalSendBtn) {
  gopalSendBtn.addEventListener("click", gopalSendMessage);
}

// ENTER KEY
if (gopalInput) {
  gopalInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      gopalSendMessage();
    }
  });
}

console.log("GOPAL AI READY");



