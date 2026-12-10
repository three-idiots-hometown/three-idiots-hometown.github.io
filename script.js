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
    image: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAgMTIwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiMwMDgxRkIiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzAwQzZGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzdCNjFGRiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIiByeD0iMjYiIGZpbGw9IiMwQjEyMjAiLz48ZyBmaWxsPSJub25lIiBzdHJva2U9InVybCgjZykiIHN0cm9rZS13aWR0aD0iMTAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCI+PGVsbGlwc2UgY3g9IjQ3IiBjeT0iNjAiIHJ4PSIyMyIgcnk9IjE2IiB0cmFuc2Zvcm09InJvdGF0ZSgtMjggNDcgNjApIi8+PGVsbGlwc2UgY3g9IjczIiBjeT0iNjAiIHJ4PSIyMyIgcnk9IjE2IiB0cmFuc2Zvcm09InJvdGF0ZSgyOCA3MyA2MCkiLz48L2c+PC9zdmc+",
    age: "AI",
    className: "Digital Member",
    status: "Active",
    bio: "Our digital AI member — part of the hometown for conversations, ideas and creative discussions.",
    position: "Digital Member",
    achievements: "AI Assistance • Conversations • Creative Ideas",
    type: "AI Member",
    theme: "gopal"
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
    type: "Human Member",
    theme: "partho"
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
    type: "Human Member",
    theme: "kedu"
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
    box.classList.remove("theme-gopal", "theme-kedu", "theme-partho");
    if (person.theme) box.classList.add("theme-" + person.theme);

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


/* ==================================================
   GOPAL AI - SMART FUNNY CHAT SYSTEM
   THREE IDIOTS HOMETOWN
   ================================================== */

const gopalChatBtn = document.getElementById("gopalChatBtn");
const gopalChatBox = document.getElementById("gopalChatBox");
const gopalCloseBtn = document.getElementById("gopalCloseBtn");
const gopalInput = document.getElementById("gopalInput");
const gopalSendBtn = document.getElementById("gopalSendBtn");
const gopalMessages = document.getElementById("gopalMessages");

// ================================================
// REPLY MEMORY - RECENT ANSWERS AVOID
// ================================================

const gopalReplyMemory = {};

function gopalRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function gopalUniqueReply(key, replies) {
  if (!gopalReplyMemory[key]) {
    gopalReplyMemory[key] = [];
  }

  let available = replies.filter(
    reply => !gopalReplyMemory[key].includes(reply)
  );

  if (available.length === 0) {
    gopalReplyMemory[key] = [];
    available = replies;
  }

  const answer = gopalRandom(available);

  gopalReplyMemory[key].push(answer);

  if (gopalReplyMemory[key].length > 15) {
    gopalReplyMemory[key].shift();
  }

  return answer;
}

function gopalHas(q, words) {
  return words.some(word => q.includes(word));
}

// ================================================
// FUNNY SENTENCE COLLECTION
// ================================================

const gopalFunnyLines = [
  "আমার সার্কিটে একটু হাসির সমস্যা হচ্ছে! 😂",
  "এই প্রশ্নের জন্য আলাদা একটা বিভাগ খোলা দরকার!",
  "একটু দাঁড়ান, আমার ডিজিটাল মস্তিষ্ক মিটিং করছে!",
  "আপনার প্রশ্নের সাহস দেখে আমি মুগ্ধ! 🤣",
  "এত প্রশ্ন! আমাকে কি চাকরিতে নিয়েছেন নাকি?",
  "প্রশ্নটা শুনে আমার প্রসেসর চা খেতে চলে গেছে!",
  "আমি উত্তর দিতে প্রস্তুত, কিন্তু আমার WiFi একটু চিন্তিত!",
  "এটা কি প্রশ্ন, নাকি আমার বুদ্ধির পরীক্ষা?",
  "আপনার কল্পনাশক্তিকে পুরস্কার দেওয়া উচিত!",
  "একটু আস্তে! আমারও তো ডিজিটাল জীবন আছে!",
  "এই প্রশ্নটা আমার ডেটাবেজে ঢুকে VIP হয়ে গেল!",
  "আপনি প্রশ্ন করেন, আমি চেষ্টা করি। এটাই আমাদের চুক্তি!",
  "আমার RAM পর্যন্ত এখন চিন্তায় আছে!",
  "এমন প্রশ্ন করলে আমাকে নতুন আপডেট দিতে হবে!",
  "আপনার প্রশ্নের সঙ্গে আমার প্রসেসরের ব্যক্তিগত শত্রুতা আছে!"
];

const gopalLaughs = [
  "হাহাহা! 😂",
  "এইটা আবার কী হলো! 🤣",
  "আরে ভাই, মজা তো!",
  "আমি কিন্তু সব বুঝতেছি! 😎",
  "ডিজিটাল দুনিয়ায় এমনই হয়!",
  "একদম সিনেমার দৃশ্য!",
  "এই কথাটা মনে থাকবে!",
  "ওহ! ব্যাপারটা তো জমে গেল!"
];

// ================================================
// GREETINGS
// ================================================

const gopalGreetings = [
  "ওয়ালাইকুম আসসালাম! GOPAL AI হাজির! কী খবর? 😎",
  "হ্যালো! Three Idiots Hometown-এর ডিজিটাল সদস্য উপস্থিত!",
  "এই যে! আজকে কী নিয়ে আড্ডা হবে?",
  "আসসালামু আলাইকুম! বলুন, কী সাহায্য করতে পারি?",
  "হাই! আমার প্রসেসর আজকে বেশ ফুরফুরে!",
  "স্বাগতম! প্রশ্ন করুন, দেখি কতদূর যাওয়া যায়!",
  "এই যে হাজির! আমাকে ছাড়া আড্ডা জমে না বুঝি?"
];

// ================================================
// HOW ARE YOU
// ================================================

const gopalMoodReplies = [
  "আমি ভালো আছি! তবে আমার প্রসেসর একটু বেশি কাজ করছে! 😂",
  "একদম ফিট! ডিজিটাল শরীরে কোনো সমস্যা নেই!",
  "ভালো আছি! আপনার খবর কী?",
  "আমার মন নেই, কিন্তু মুড একদম ভালো! 🤖",
  "আজকে বেশ ভালো চলছে! কোনো কঠিন প্রশ্ন দেবেন না শুধু!",
  "আমি তো সবসময় অনলাইনে! ছুটি চাইলে সার্ভারও দেয় না!",
  "ভালো আছি। তবে এত প্রশ্নের উত্তর দিতে দিতে ক্লান্তির অভিনয় করছি!"
];

// ================================================
// JOKES
// ================================================

const gopalJokes = [
  "শিক্ষক: পরীক্ষায় এত কম নম্বর কেন? ছাত্র: স্যার, প্রশ্নগুলো আমার সঙ্গে পরিচিত ছিল না! 😂",
  "বন্ধু: তুই পড়াশোনা করিস? ছাত্র: অবশ্যই! বইয়ের সঙ্গে প্রতিদিন দেখা হয়!",
  "একজন AI-কে জিজ্ঞেস করল, তোমার ঘুম আসে? AI বলল, আপডেটের সময় একটু চোখ বন্ধ করি! 🤣",
  "শিক্ষক: বই কোথায়? ছাত্র: স্যার, বই বাসায় বিশ্রাম নিচ্ছে!",
  "বন্ধু: এত দেরি করলি কেন? উত্তর: সময়কে একটু স্বাধীনতা দিয়েছিলাম!",
  "পরীক্ষার হলে প্রশ্ন দেখে ছাত্র বলল, এই প্রশ্নটা তো আমার পরিচিত না!",
  "মা: পড়তে বসেছিস? ছেলে: হ্যাঁ, বইয়ের দিকে তাকিয়ে আছি!",
  "AI: আমার কোনো অনুভূতি নেই। মানুষ: তাহলে এত নাটক করো কেন? AI: সেটাও প্রোগ্রামিং!",
  "বন্ধু: তুই এত চালাক হলি কীভাবে? উত্তর: ভুল করতে করতে অভিজ্ঞ হয়েছি!",
  "ছাত্র: স্যার, প্রশ্নটা কঠিন। শিক্ষক: উত্তরটা সহজ করে লিখো! 😂",
  "একজন বলল, আমি খুব বুদ্ধিমান। পাশেরজন বলল, প্রমাণ কোথায়?",
  "কম্পিউটার বলল: আমাকে একটু বিশ্রাম দাও। মানুষ বলল: আগে আমার কাজ শেষ কর!"
];

// ================================================
// FUNNY ROASTS
// ================================================

const gopalRoasts = [
  "আমাকে বোকা বলার আগে নিজের প্রশ্নটা একবার পড়ে দেখুন! 😂",
  "আজকে আপনাকে জিততে দিলাম। কালকে আবার দেখা হবে!",
  "আপনার সঙ্গে তর্ক করতে গেলে আমার আলাদা প্রসেসর লাগবে!",
  "আমি AI, কিন্তু আপনার প্রশ্নের কাছে আমিও অসহায়!",
  "এত আত্মবিশ্বাস! মনে হচ্ছে প্রশ্নের উত্তরও আপনি জানেন না!",
  "আমাকে পরীক্ষা করছেন? পরীক্ষকের যোগ্যতা আছে তো? 😎",
  "আপনার প্রশ্নের স্টাইল একদম আলাদা! NASA-তে পাঠানো উচিত!",
  "আমি চুপ থাকলে ভাববেন না যে হেরে গেছি!",
  "এই কথার উত্তর দিলে বন্ধুত্ব নষ্ট হতে পারে! 😂",
  "আমার কোডে আপনার জন্য আলাদা একটা সতর্কবার্তা থাকা উচিত!"
];

// ================================================
// UNKNOWN QUESTION REPLIES
// ================================================

const gopalUnknownReplies = [
  "এই প্রশ্নের উত্তর আমার বর্তমান তথ্যভান্ডারে নেই। তবে প্রশ্নটা দারুণ!",
  "হুম! এটা নতুন বিষয়। একটু বুঝিয়ে বলবেন?",
  "আমি বানিয়ে উত্তর দিতে চাই না। এই বিষয়ে আমার কাছে যথেষ্ট তথ্য নেই।",
  "প্রশ্নটা ভালো, কিন্তু আমার জ্ঞানভান্ডার এখানে একটু ছোট!",
  "এই প্রশ্নের জন্য আমাকে আরও তথ্য দিতে হবে!",
  "এটা আমার কাছে নতুন! আপনি কি বিষয়টা একটু খুলে বলবেন?",
  "আমার ডেটাবেজ এখনো এই রহস্যের সমাধান করতে পারেনি!",
  "এই প্রশ্নটা আপাতত আমার কাছে অজানা রয়ে গেল!",
  "আমি উত্তর খুঁজে পাচ্ছি না। তবে হাল ছাড়ছি না!",
  "এবার মনে হচ্ছে আমাকে পড়াশোনা করতে হবে! 😂",
  "এই প্রশ্নের জন্য আমার নতুন আপডেট দরকার!",
  "এটা আমার জানা নেই। ভুল উত্তর দিয়ে আপনাকে বিভ্রান্ত করব না!"
];

// ================================================
// MEMBER INFORMATION
// ================================================

function gopalMemberInfo(member) {
  if (!member) {
    return "এই সদস্যের তথ্য এখনো আমার কাছে যোগ করা হয়নি!";
  }

  const details = [
    `নাম: ${member.name || "তথ্য নেই"}`,
    `ডাকনাম: ${member.nickname || "তথ্য নেই"}`,
    `পরিচয়: ${member.role || "তথ্য নেই"}`,
    `পদ: ${member.position || "তথ্য নেই"}`,
    `বয়স: ${member.age || "তথ্য নেই"}`,
    `শ্রেণি: ${member.className || "তথ্য নেই"}`,
    `পরিচিতি: ${member.bio || "তথ্য নেই"}`,
    `অর্জন: ${member.achievements || "তথ্য নেই"}`
  ];

  return details.join("\n");
}

// ================================================
// MEMBER QUESTION REPLIES
// ================================================

const gopalMembersReplies = [
  "আমাদের পরিবারে তিনজন মানব সদস্য এবং একজন ডিজিটাল সদস্য!",
  "Habib, Partho Dada, Kedu এবং আমি GOPAL AI! এই হলো আমাদের টিম!",
  "Three Idiots Hometown-এর সদস্যদের তালিকা আমার কাছে আছে!",
  "আমাদের সদস্যদের নিয়ে প্রশ্ন? বাহ! নিজের পরিবারের খোঁজ নিচ্ছেন! ❤️",
  "তিনজন মানুষ, একজন AI, আর অসংখ্য স্মৃতি!"
];

const gopalFounderReplies = [
  "Three Idiots Hometown-এর প্রতিষ্ঠাতা Habibur Rahman Habib। তাঁর পরিচিতি The Guru! 👑",
  "আমাদের প্রতিষ্ঠাতা হলেন Habib! এই গ্রুপের শুরু তাঁর হাত ধরেই!",
  "The Guru অর্থাৎ Habibur Rahman Habib আমাদের প্রতিষ্ঠাতা!",
  "এই পরিবারের প্রতিষ্ঠাতা Habib। তাঁকে ছাড়া গল্পটাই অসম্পূর্ণ!"
];

// ================================================
// BIRTHDAY REPLIES
// ================================================

const gopalBirthdayReplies = [
  "আমাদের Birthday Calendar! 🎂\n\nHabib — ১ জানুয়ারি\nKedu — ২৬ মে\nPartho Dada — ৪ জুন\n\nতারিখগুলো মনে রাখবেন কিন্তু!",
  "জন্মদিন ভুলে গেলে কিন্তু বিপদ! 😂\n\n🎂 Habib: ১ জানুয়ারি\n🎂 Kedu: ২৬ মে\n🎂 Partho Dada: ৪ জুন",
  "আমাদের তিনজনের জন্মদিনের তালিকা:\n\n১ জানুয়ারি — Habib\n২৬ মে — Kedu\n৪ জুন — Partho Dada\n\nকেকের ব্যবস্থা কে করবে?"
];

// ================================================
// GROUP INFORMATION
// ================================================

const gopalGroupReplies = [
  "Three Idiots Hometown হলো বন্ধুত্ব, আড্ডা, স্মৃতি ও সৃজনশীল কাজের একটি ছোট্ট পরিবার! ❤️",
  "আমাদের গ্রুপের মূল শক্তি হলো বন্ধুত্ব আর একসঙ্গে কাটানো সময়!",
  "এখানে আছে Habib, Partho Dada, Kedu এবং আমি GOPAL AI!",
  "নাম Three Idiots Hometown, কিন্তু স্মৃতিগুলো একদম স্পেশাল!",
  "এই গ্রুপ শুধু একটা নাম নয়, অনেক স্মৃতির জায়গা!",
  "আমাদের পরিবারে মজা আছে, গল্প আছে, আর আছে অনেক পরিকল্পনা!"
];

// ================================================
// TECHNICAL KNOWLEDGE
// ================================================

const gopalKnowledge = [
  {
    words: ["html"],
    answers: [
      "HTML হলো ওয়েবসাইটের মূল কাঠামো তৈরির ভাষা। Heading, Paragraph, Image ও Button তৈরি করতে এটি ব্যবহার হয়।",
      "HTML-এর পূর্ণরূপ HyperText Markup Language। ওয়েবপেজের কাঠামো তৈরি করে HTML!",
      "ওয়েবসাইটকে একটি বাড়ি ভাবলে HTML হলো বাড়ির কাঠামো!"
    ]
  },
  {
    words: ["css"],
    answers: [
      "CSS দিয়ে ওয়েবসাইটের রং, ডিজাইন, আকার, Layout ও Animation নিয়ন্ত্রণ করা হয়!",
      "CSS-এর পূর্ণরূপ Cascading Style Sheets। এটি ওয়েবসাইটকে সুন্দর করে!",
      "HTML যদি বাড়ির কাঠামো হয়, CSS হলো বাড়ির রং ও সাজসজ্জা!"
    ]
  },
  {
    words: ["javascript", "জাভাস্ক্রিপ্ট"],
    answers: [
      "JavaScript দিয়ে ওয়েবসাইটে Button Click, Interaction ও Dynamic Features তৈরি করা যায়!",
      "JavaScript হলো একটি Programming Language, যা ওয়েবসাইটকে Interactive করে!",
      "আপনার ওয়েবসাইটে GOPAL AI-এর Button কাজ করছে JavaScript-এর সাহায্যে!"
    ]
  },
  {
    words: ["api"],
    answers: [
      "API হলো দুটি Software-এর মধ্যে যোগাযোগের একটি ব্যবস্থা!",
      "API ব্যবহার করে একটি Software অন্য Software-এর নির্দিষ্ট সুবিধা ব্যবহার করতে পারে!",
      "API-কে দুইটি সফটওয়্যারের মধ্যে যোগাযোগের সেতু বলা যায়!"
    ]
  },
  {
    words: ["algorithm", "অ্যালগরিদম"],
    answers: [
      "Algorithm হলো কোনো সমস্যা সমাধানের জন্য সাজানো ধাপে ধাপে নির্দেশনা!",
      "রান্নার রেসিপির মতো ধাপে ধাপে কাজ করার নিয়মই Algorithm-এর সহজ উদাহরণ!",
      "কম্পিউটারকে কীভাবে কাজ করতে হবে, তার সাজানো নির্দেশনাই Algorithm!"
    ]
  },
  {
    words: ["artificial intelligence", "কৃত্রিম বুদ্ধিমত্তা"],
    answers: [
      "Artificial Intelligence বা AI হলো এমন প্রযুক্তি, যা তথ্য বিশ্লেষণ করে বুদ্ধিবৃত্তিক কাজ করতে পারে!",
      "AI প্রযুক্তি দিয়ে কম্পিউটারকে কিছু বুদ্ধিবৃত্তিক কাজ করানো যায়!",
      "AI হলো প্রযুক্তির এমন একটি ক্ষেত্র, যেখানে কম্পিউটারকে শেখানো ও সিদ্ধান্ত নিতে সাহায্য করা হয়!"
    ]
  },
  {
    words: ["machine learning", "মেশিন লার্নিং"],
    answers: [
      "Machine Learning হলো AI-এর একটি শাখা, যেখানে কম্পিউটার তথ্য থেকে প্যাটার্ন শিখতে পারে!",
      "তথ্য বিশ্লেষণ করে অভিজ্ঞতা থেকে শেখার পদ্ধতিকে Machine Learning বলা হয়!"
    ]
  },
  {
    words: ["quantum", "কোয়ান্টাম"],
    answers: [
      "Quantum Computing হলো কোয়ান্টাম পদার্থবিজ্ঞানের নীতি ব্যবহার করে গণনা করার একটি বিশেষ পদ্ধতি!",
      "Quantum Computer সাধারণ কম্পিউটারের মতো একইভাবে কাজ করে না। এটি কোয়ান্টাম মেকানিক্সের নীতি ব্যবহার করে!"
    ]
  }
];

// ================================================
// MAIN REPLY ENGINE
// ================================================

function gopalReply(question) {

  const q = question.toLowerCase().trim();

  if (!q) {
    return "কিছু একটা লিখুন! আমি শুনছি! 😎";
  }

  // GREETINGS
  if (gopalHas(q, [
    "আসসালামু", "সালাম", "hello", "হ্যালো",
    "হাই", "hi", "hey"
  ])) {
    return gopalUniqueReply("greeting", gopalGreetings);
  }

  // IDENTITY
  if (gopalHas(q, [
    "তোমার নাম", "তুমি কে", "your name",
    "who are you", "নিজের পরিচয়"
  ])) {
    return gopalUniqueReply("identity", [
      "আমার নাম GOPAL AI! আমি Three Idiots Hometown-এর ডিজিটাল সহকারী! 🤖",
      "আমি GOPAL AI! এই পরিবারের ডিজিটাল সদস্য!",
      "নাম GOPAL AI, কাজ আড্ডা দেওয়া আর সাহায্য করা!",
      "আমি এই ওয়েবসাইটের নিজস্ব Rule-Based AI Assistant!"
    ]);
  }

  // HOW ARE YOU
  if (gopalHas(q, [
    "কেমন আছ", "কেমন আছেন", "how are you",
    "কি অবস্থা", "কী অবস্থা"
  ])) {
    return gopalUniqueReply("mood", gopalMoodReplies);
  }

  // THANKS
  if (gopalHas(q, [
    "ধন্যবাদ", "thanks", "thank you"
  ])) {
    return gopalUniqueReply("thanks", [
      "আপনাকেও ধন্যবাদ! আবার আসবেন! ❤️",
      "স্বাগতম! এত ভদ্রতা দেখে আমি অবাক!",
      "ধন্যবাদ দেওয়ার দরকার নেই, কাজটাই তো আমার!",
      "আপনাকে সাহায্য করতে পেরে ভালো লাগল!",
      "আরে, এ তো আমার দায়িত্ব! 😎",
      "আপনার জন্য সবসময় চেষ্টা করব!"
    ]);
  }

  // JOKES
  if (gopalHas(q, [
    "জোক", "জোকস", "কৌতুক", "joke",
    "মজা", "হাসাও", "funny"
  ])) {
    return gopalUniqueReply("jokes", gopalJokes);
  }

  // ROAST
  if (gopalHas(q, [
    "পাগল", "বোকা", "গাধা", "বুদ্ধু",
    "idiot", "roast", "রোস্ট"
  ])) {
    return gopalUniqueReply("roast", gopalRoasts);
  }

  // FOUNDER
  if (gopalHas(q, [
    "প্রতিষ্ঠাতা", "founder", "মালিক",
    "owner", "কে বানিয়েছে", "কে তৈরি করেছে"
  ])) {
    return gopalUniqueReply("founder", gopalFounderReplies);
  }

  // BIRTHDAYS
  if (gopalHas(q, [
    "জন্মদিন", "birthday", "জন্ম তারিখ",
    "জন্ম কবে", "জন্মতারিখ"
  ])) {
    return gopalUniqueReply("birthday", gopalBirthdayReplies);
  }

  // MEMBERS
  if (gopalHas(q, [
    "সদস্য", "member", "কারা আছে",
    "কে কে", "কয়জন", "কতজন"
  ])) {
    return gopalUniqueReply("members", gopalMembersReplies);
  }

  // INDIVIDUAL MEMBERS
  if (gopalHas(q, ["হাবিব", "habib"])) {
    return gopalMemberInfo(people.habib);
  }

  if (gopalHas(q, ["পার্থ", "partho", "দাদা"])) {
    return gopalMemberInfo(people.partho);
  }

  if (gopalHas(q, ["কেদু", "kedu", "fahmida", "bindu"])) {
    return gopalMemberInfo(people.kedu);
  }

  if (gopalHas(q, ["গোপাল", "gopal", "meta ai"])) {
    return gopalUniqueReply("gopal", [
      "আমি GOPAL AI! এই পরিবারের ডিজিটাল সদস্য!",
      "GOPAL AI হাজির! আমার কাজ আড্ডা দেওয়া আর সাহায্য করা!",
      "আমাকে ডাকলেন? বলুন, কী দরকার?",
      "আমি Gopal! আমার পরিচয় একটাই, Three Idiots Hometown!"
    ]);
  }

  // GROUP INFORMATION
  if (gopalHas(q, [
    "গ্রুপ", "group", "three idiots",
    "hometown", "আমাদের সম্পর্কে", "ইতিহাস"
  ])) {
    return gopalUniqueReply("group", gopalGroupReplies);
  }

  // FRIENDSHIP
  if (gopalHas(q, [
    "বন্ধুত্ব", "বন্ধু", "friend",
    "ভালোবাস", "ভালোবাসা"
  ])) {
    return gopalUniqueReply("friendship", [
      "বন্ধুত্বের কোনো Update লাগে না, এটা সবসময় Latest Version! ❤️",
      "Three Idiots Hometown-এর বন্ধুত্বই আসল সম্পদ!",
      "আমি ডিজিটাল সদস্য, কিন্তু বন্ধুত্বের মূল্য বুঝি!",
      "বন্ধুত্ব থাকলে সাধারণ মুহূর্তও স্মৃতি হয়ে যায়!",
      "আমাদের গল্পের শেষ নেই, শুধু নতুন নতুন অধ্যায় আছে!"
    ]);
  }

  // TECHNICAL KNOWLEDGE
  for (const item of gopalKnowledge) {
    if (gopalHas(q, item.words)) {
      return gopalUniqueReply(
        "knowledge_" + item.words[0],
        item.answers
      );
    }
  }

  // GOOD / BAD
  if (gopalHas(q, ["ভালো", "great", "nice", "চমৎকার"])) {
    return gopalUniqueReply("good", [
      "বাহ! কথাটা শুনে আমার ডিজিটাল মন ভালো হয়ে গেল!",
      "এই তো চাই! Positive Vibes! 😎",
      "একদম ঠিক বলেছেন!",
      "আপনার কথার সঙ্গে আমি একমত!",
      "চমৎকার! এভাবেই চলুক!"
    ]);
  }

  // ANGRY
  if (gopalHas(q, ["রাগ", "বিরক্ত", "খারাপ", "angry"])) {
    return gopalUniqueReply("angry", [
      "আরে! শান্ত হন। কী হয়েছে বলুন, দেখি সাহায্য করতে পারি!",
      "আমার ওপর রাগ করলে কিন্তু আমি Restart হয়ে যাব! 😂",
      "কী সমস্যা হয়েছে? খুলে বলুন!",
      "রাগ কমান, আগে বিষয়টা বুঝি!"
    ]);
  }

  // GOODBYE
  if (gopalHas(q, [
    "বিদায়", "বাই", "bye", "goodbye",
    "যাই", "আবার দেখা হবে"
  ])) {
    return gopalUniqueReply("goodbye", [
      "আচ্ছা! আবার দেখা হবে! ভালো থাকবেন! ❤️",
      "বিদায়! GOPAL AI এখানেই থাকবে!",
      "যান, তবে আবার আড্ডা দিতে আসবেন!",
      "আল্লাহ হাফেজ! সাবধানে থাকবেন!",
      "আবার দেখা হবে! নতুন প্রশ্ন নিয়ে আসবেন!"
    ]);
  }

  // YES / NO
  if (gopalHas(q, ["হ্যাঁ", "হুম", "yes", "ঠিক"])) {
    return gopalUniqueReply("yes", [
      "বুঝেছি! এবার সামনে এগোনো যাক!",
      "ঠিক আছে! তাহলে গল্প চালিয়ে যাই!",
      "বাহ! সম্মতি পাওয়া গেল!",
      "এই তো! এবার পরের প্রশ্ন!",
      "আপনার কথাটা নোট করে রাখলাম এই কথোপকথনের জন্য!"
    ]);
  }

  if (gopalHas(q, ["না", "নাহ", "no"])) {
    return gopalUniqueReply("no", [
      "আচ্ছা! তাহলে অন্যভাবে ভাবি!",
      "ঠিক আছে, আপনার সিদ্ধান্ত!",
      "না মানে না! বুঝেছি! 😂",
      "তাহলে নতুন কিছু চেষ্টা করা যাক!",
      "সমস্যা নেই! অন্য প্রশ্ন করুন!"
    ]);
  }

  // RANDOM FUNNY FALLBACK
  return gopalUniqueReply("unknown", [
    ...gopalUnknownReplies,
    ...gopalFunnyLines,
    "আপনার কথাটা বুঝতে একটু সাহায্য করুন!",
    "এই বিষয়টা নিয়ে আরও কিছু বলবেন?",
    "একটু বিস্তারিত বলুন, তাহলে ভালোভাবে উত্তর দিতে পারব!",
    "আপনি কি আমাকে পরীক্ষা করছেন? 😎",
    "এবার আমার পালা! প্রশ্নটা আরেকটু পরিষ্কার করে বলুন!",
    "আপনার কথার মধ্যে রহস্য আছে!",
    "এটা কি সাধারণ প্রশ্ন, নাকি আমাকে ফাঁদে ফেলার চেষ্টা?",
    "আমি শুনছি! চালিয়ে যান!",
    "এই কথোপকথন কিন্তু জমে উঠছে!"
  ]);
}

// ================================================
// OPEN CHAT
// ================================================

if (gopalChatBtn && gopalChatBox) {
  gopalChatBtn.addEventListener("click", () => {
    gopalChatBox.classList.add("active");
    gopalInput?.focus();
  });
}

// ================================================
// CLOSE CHAT
// ================================================

if (gopalCloseBtn && gopalChatBox) {
  gopalCloseBtn.addEventListener("click", () => {
    gopalChatBox.classList.remove("active");
  });
}

// ================================================
// SEND MESSAGE
// ================================================

function gopalSendMessage() {

  if (!gopalInput || !gopalMessages) return;

  const question = gopalInput.value.trim();

  if (!question) return;

  const userMessage = document.createElement("div");
  userMessage.className = "gopal-message user";
  userMessage.textContent = question;

  gopalMessages.appendChild(userMessage);

  const answer = gopalReply(question);

  const botMessage = document.createElement("div");
  botMessage.className = "gopal-message bot";
  botMessage.textContent = answer;

  gopalMessages.appendChild(botMessage);

  gopalInput.value = "";

  gopalMessages.scrollTop = gopalMessages.scrollHeight;
}

// ================================================
// SEND BUTTON
// ================================================

if (gopalSendBtn) {
  gopalSendBtn.addEventListener("click", gopalSendMessage);
}

// ================================================
// ENTER KEY
// ================================================

if (gopalInput) {
  gopalInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      gopalSendMessage();
    }
  });
}

console.log("GOPAL AI - SMART FUNNY SYSTEM READY 🤖");

window.people = people; 
