import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import {
  getFirestore,
  collection,
  query,
  orderBy,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBICLwttybLcEeBAWJ49p2MD1i5s9NXhzo",
  authDomain: "three-idiots-hometown.firebaseapp.com",
  projectId: "three-idiots-hometown",
  storageBucket: "three-idiots-hometown.firebasestorage.app",
  messagingSenderId: "678117325890",
  appId: "1:678117325890:web:6695397640c930399bc1db",
  measurementId: "G-RCM2GF9K8C"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const homePage = document.getElementById("homePage");
const profilePage = document.getElementById("profilePage");

const people = {};

function updateAvatar(element, photo, initial) {
  if (!element) return;

  element.replaceChildren();

  if (photo) {
    const img = document.createElement("img");
    img.src = photo;
    img.alt = "Member photo";
    element.appendChild(img);
  } else {
    element.textContent = initial || "?";
  }
}

function showProfile(id) {
  const person = people[id];
  if (!person) return;

  homePage.hidden = true;
  profilePage.hidden = false;

  document.getElementById("profileBox")
    .classList.toggle("vip-profile", person.admin === true);

  updateAvatar(
    document.getElementById("profileAvatar"),
    person.photo,
    person.initial
  );

  document.getElementById("profileVipLabel").innerHTML =
    person.admin
      ? '<span class="vip-label">★ VIP • FOUNDER • CREATOR ★</span>'
      : "";

  document.getElementById("profileName").textContent = person.name || "";
  document.getElementById("profileRole").textContent = person.role || "";
  document.getElementById("profileTags").textContent = person.tagline || "";
  document.getElementById("profileBio").textContent = person.bio || "";

  document.getElementById("vipPanel").hidden = !person.admin;

  const info = document.getElementById("profileInfo");
  info.replaceChildren();

  const details = [
    ["Full Name", person.fullName || person.name],
    ["Known As", person.name],
    ["Position", person.tagline],
    ["Skills & Roles", person.skills]
  ];

  details.forEach(([label, value]) => {
    const div = document.createElement("div");
    const strong = document.createElement("strong");
    strong.textContent = label + ": ";
    div.append(strong, document.createTextNode(value || ""));
    info.appendChild(div);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".profile-button").forEach(button => {
  button.addEventListener("click", () => {
    showProfile(button.dataset.profile);
  });
});

document.getElementById("backButton").addEventListener("click", () => {
  profilePage.hidden = true;
  homePage.hidden = false;
  document.getElementById("members").scrollIntoView({
    behavior: "smooth"
  });
});

const membersQuery = query(
  collection(db, "members"),
  orderBy("order")
);

onSnapshot(membersQuery, snapshot => {
  snapshot.forEach(memberDoc => {
    const id = memberDoc.id;
    const data = memberDoc.data();

    people[id] = data;

    const button = document.querySelector(
      `.profile-button[data-profile="${id}"]`
    );

    if (!button) return;

    const card = button.closest(".member-card");
    if (!card) return;

    card.hidden = data.active === false;

    const name = card.querySelector("h3");
    const role = card.querySelector(".member-role");
    const avatar = card.querySelector(".avatar");

    if (name) name.textContent = data.name || "";
    if (role) role.textContent = data.role || "";

    updateAvatar(avatar, data.photo, data.initial);
  });

}, error => {
  console.error("Firebase error:", error);
  alert("Member information could not be loaded. Please try again.");
});
