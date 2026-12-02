const people = {
  habib: {
    name: "Habibur Rahman Habib",
    nickname: "Habib",
    role: "The Guru",
    image: document.querySelector('.vip-card .avatar img')?.src || "",
    bio: "Founder and creator of Three Idiots Hometown. A creative personality focused on YouTube, gaming modifications, voice and digital content.",
    education: "Student",
    position: "VIP Founder • Group Admin & Creator",
    skills: "Professional YouTuber, Gaming Mod Creator, Voice Specialist, Content Creator",
    type: "VIP Founder",
    vip: true
  },
  gopal: {
    name: "Gopal (Meta AI)",
    nickname: "Gopal",
    role: "Digital AI Member",
    image: "",
    bio: "Our digital AI member — part of the hometown for conversations, ideas and creative discussions.",
    education: "Artificial Intelligence",
    position: "Digital Member",
    skills: "AI Assistance, Conversations, Ideas",
    type: "AI Member"
  },
  kedu: {
    name: "Fahmida Naznin Bindu",
    nickname: "Kedu",
    role: "অশিক্ষিত ওমেন",
    image: document.querySelector('.member-card:nth-child(3) .avatar img')?.src || "",
    bio: "A unique personality of Three Idiots Hometown, known for comedy and unforgettable funny moments.",
    education: "Student",
    position: "Group Member",
    skills: "Comedy, Entertainment",
    type: "Human Member"
  },
  partho: {
    name: "Partho Kumar",
    nickname: "Partho Dada",
    role: "OVER CONFIDENT PERSON",
    image: document.querySelector('.member-card:nth-child(4) .avatar img')?.src || "",
    bio: "A member of Three Idiots Hometown with a confident personality and a place in our unforgettable adventures.",
    education: "Student",
    position: "Group Member",
    skills: "Confidence, Adventures",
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
      <div><strong>Known As:</strong> ${person.nickname}</div>
      <div><strong>Education:</strong> ${person.education}</div>
      <div><strong>Position:</strong> ${person.position}</div>
      <div><strong>Skills &amp; Roles:</strong> ${person.skills}</div>
    `;

    window.scrollTo({top: 0, behavior: "smooth"});
  });
});

document.getElementById("backButton").addEventListener("click", () => {
  profilePage.hidden = true;
  homePage.hidden = false;
  document.getElementById("members").scrollIntoView({behavior: "smooth"});
});
