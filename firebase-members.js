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

const app = initializeApp(firebaseConfig, "mainSite");
const db = getFirestore(app);

const membersQuery = query(
  collection(db, "members"),
  orderBy("order")
);

const memberData = {};

function updateMemberCard(id, data) {
  const button = document.querySelector(
    `.profile-button[data-profile="${id}"]`
  );

  if (!button) return;

  const card = button.closest(".member-card");
  if (!card) return;

  const heading = card.querySelector("h3");
  const role = card.querySelector(".member-role");
  const avatar = card.querySelector(".avatar img");

  if (heading && data.name) {
    heading.textContent = data.name;
  }

  if (role && data.role) {
    role.textContent = data.role;
  }

  const photo = data.photo || data.Photo;

  if (avatar && photo) {
    avatar.src = photo;
  }
}

function updateProfile(id) {
  const data = memberData[id];
  if (!data) return;

  const fullName = data.fullName || data.name || "";
  const nickname = data.name || fullName;
  const photo = data.photo || data.Photo;

  const nameElement = document.getElementById("profileName");
  const roleElement = document.getElementById("profileRole");
  const bioElement = document.getElementById("profileBio");
  const avatarElement = document.getElementById("profileAvatar");

  if (nameElement) nameElement.textContent = nickname;
  if (roleElement) roleElement.textContent = data.role || "";
  if (bioElement) bioElement.textContent = data.bio || "";

  if (avatarElement && photo) {
    avatarElement.innerHTML = "";

    const img = document.createElement("img");
    img.src = photo;
    img.alt = nickname;

    avatarElement.appendChild(img);
  }

  const info = document.getElementById("profileInfo");

  if (info) {
    const rows = info.children;

    if (rows[0]) {
      rows[0].textContent = "Full Name: " + fullName;
    }

    if (rows[3] && data.tagline) {
      rows[3].textContent = "Position: " + data.tagline;
    }

    if (rows[4] && Array.isArray(data.skills)) {
      rows[4].textContent =
        "Achievements: " + data.skills.join(" • ");
    }
  }
}

// Profile button-এর আগের handler-এর পরে Firebase তথ্য দেখাবে
document.querySelectorAll(".profile-button").forEach(button => {
  button.addEventListener("click", () => {
    updateProfile(button.dataset.profile);
  });
});

// Firebase-এর লাইভ পরিবর্তন শোনা
onSnapshot(
  membersQuery,
  snapshot => {
    snapshot.forEach(memberDoc => {
      const id = memberDoc.id;
      const data = memberDoc.data();

      if (data.active === false) {
        delete memberData[id];
        return;
      }

      memberData[id] = data;

      updateMemberCard(id, data);
    });

    console.log("Firebase live synchronization active.");
  },
  error => {
    console.error("Firebase live sync error:", error);
  }
);
