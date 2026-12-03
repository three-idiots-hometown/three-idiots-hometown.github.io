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


// ===== GOPAL AI CHAT SYSTEM =====

const gopalChatBtn = document.getElementById("gopalChatBtn");
const gopalChatBox = document.getElementById("gopalChatBox");
const gopalCloseBtn = document.getElementById("gopalCloseBtn");
const gopalInput = document.getElementById("gopalInput");
const gopalSendBtn = document.getElementById("gopalSendBtn");
const gopalMessages = document.getElementById("gopalMessages");

gopalChatBtn.addEventListener("click", () => {
  gopalChatBox.classList.add("active");
});

gopalCloseBtn.addEventListener("click", () => {
  gopalChatBox.classList.remove("active");
});

function gopalReply(question) {
  const q = question.toLowerCase().trim();

  // GOPAL AI - MEMBER KNOWLEDGE
if (
  q.includes("সদস্য") ||
  q.includes("member") ||
  q.includes("কারা আছে") ||
  q.includes("কে কে")
) {
  return "Three Idiots Hometown-এর সদস্যরা হলেন Habib, Partho Dada এবং Kedu। আমাদের ডিজিটাল AI সদস্য GOPAL-ও রয়েছে। ❤️";
}

if (q.includes("প্রতিষ্ঠাতা") || q.includes("founder")) {
  return "Three Idiots Hometown-এর প্রতিষ্ঠাতা Habibur Rahman Habib। তাঁর পরিচিতি The Guru।";
}

if (q.includes("গোপাল") || q.includes("gopal")) {
  return "আমি GOPAL AI! Three Idiots Hometown-এর ডিজিটাল সদস্য ও সহকারী। 🤖";
}

  if (q.includes("তোমার নাম") || q.includes("তুমি কে") || q.includes("your name")) {
    return "আমার নাম GOPAL AI! আমি Three Idiots Hometown-এর নিজস্ব AI Assistant। 🤖";
  }

  if (q.includes("হাবিব") || q.includes("habib")) {
    return "হাবিবুর রহমান হাবিব আমাদের গ্রুপের প্রতিষ্ঠাতা। তাঁর ডাকনাম Habib এবং গ্রুপে তাঁর পরিচিতি The Guru।";
  }

  if (q.includes("কেদু") || q.includes("kedu")) {
    return "কেদু আমাদের Three Idiots Hometown পরিবারের একজন সদস্য। তাঁর জন্মদিন ২৬ মে।";
  }

  if (q.includes("পার্থ") || q.includes("partho")) {
    return "পার্থো দাদা আমাদের গ্রুপের একজন গুরুত্বপূর্ণ সদস্য। তাঁর জন্মদিন ৪ জুন।";
  }

  if (q.includes("জন্মদিন") || q.includes("birthday")) {
    return "আমাদের জন্মদিনগুলো হলো:\n🎂 Habib — ১ জানুয়ারি\n🎂 Kedu — ২৬ মে\n🎂 Partho Dada — ৪ জুন";
  }

  if (q.includes("গ্রুপ") || q.includes("group")) {
    return "Three Idiots Hometown আমাদের বন্ধুত্ব, স্মৃতি, আনন্দ ও একসঙ্গে কাজ করার একটি ছোট্ট পরিবার। ❤️";
  }

  if (q.includes("সালাম") || q.includes("আসসালামু")) {
    return "ওয়ালাইকুম আসসালাম! কেমন আছেন? 🙂";
  }

  if (q.includes("ধন্যবাদ") || q.includes("thanks")) {
    return "আপনাকেও ধন্যবাদ! Three Idiots Hometown-এর পাশে থাকুন। ❤️";

} 
// FRIENDLY MODE
if (
  q.includes("কেমন আছ") ||
  q.includes("how are you")
) {
  return "আমি তো AI, আমার আবার মন খারাপ হয় নাকি! 😂 তবে আপনাদের সঙ্গে আড্ডা দিতে সবসময় প্রস্তুত!";
}

if (q.includes("জোক") || q.includes("joke")) {
  return "এক ছাত্র AI-কে জিজ্ঞেস করল, পড়াশোনা না করে পাস করা যায়? AI বলল: যায়, তবে সেটা স্বপ্নে! 😂";
}

if (q.includes("পাগল") || q.includes("বোকা")) {
  return "নিজের দিকে একবার তাকান, তারপর আমাকে বিচার করবেন! 🙂🔥";
}

// HARD QUESTION REACTION
if (
  q.includes("টেকনিক্যাল") ||
  q.includes("technical") ||
  q.includes("অ্যালগরিদম") ||
  q.includes("algorithm") ||
  q.includes("কোয়ান্টাম") ||
  q.includes("quantum")
) {
  return "ওহহ! 😭 প্রশ্নটা দেখে আমার প্রসেসরও একটু পানি খুঁজছে! প্রশ্নটা বুঝিয়ে বলুন, দেখি কতদূর সাহায্য করতে পারি! 🤖";
}

// WEIRD QUESTION REACTION
if (
  q.includes("আজব") ||
  q.includes("উল্টাপাল্টা") ||
  q.includes("weird") ||
  q.includes("অদ্ভুত")
) {
  return "ভাই, এই প্রশ্নটা কোথা থেকে আমদানি করলেন? NASA-ও মনে হয় উত্তর খুঁজতে বসবে! 😂🚀";
}

// SMART FUNNY FALLBACK
const funnyReplies = [
  "প্রশ্নটা শুনে আমার AI-ও দুই মিনিটের ছুটি চাচ্ছে! 😂 একটু অন্যভাবে বলুন!",
  "এই প্রশ্নের জন্য আলাদা একটা মিটিং ডাকতে হবে মনে হচ্ছে! 🤣",
  "ভাই, মাথা খাটানোর দায়িত্ব শুধু আমার না, আপনিও একটু সাহায্য করেন! 😎",
  "প্রশ্নটা কঠিন না, আমার জ্ঞানটাই এখনো একটু ছোট! 😂",
  "এটার উত্তর আমার বর্তমান তথ্যভান্ডারে নেই। তবে প্রশ্ন করার স্টাইলটা অসাধারণ! 🤣"
];

return funnyReplies[Math.floor(Math.random() * funnyReplies.length)];
}

function gopalSendMessage() {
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

gopalSendBtn.addEventListener("click", gopalSendMessage);

gopalInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    gopalSendMessage();
  }
});

console.log("GOPAL AI LOADED");


