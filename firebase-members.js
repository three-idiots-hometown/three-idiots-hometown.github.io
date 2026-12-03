import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  query,
  orderBy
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

async function loadFirebaseMembers() {
  try {
    const membersQuery = query(
      collection(db, "members"),
      orderBy("order")
    );

    const snapshot = await getDocs(membersQuery);

    snapshot.forEach((memberDoc) => {
      const id = memberDoc.id;
      const data = memberDoc.data();

      // পুরোনো Profile-এ নেই এমন ID বাদ
      if (typeof people === "undefined" || !people[id]) return;

      // নিষ্ক্রিয় সদস্য বাদ
      if (data.active === false) return;

      const person = people[id];

      person.name = data.fullName || data.name || person.name;
      person.nickname = data.name || person.nickname;
      person.role = data.role || person.role;
      person.bio = data.bio || person.bio;
      person.image = data.photo || data.Photo || person.image;
      person.position = data.tagline || person.position;

      if (Array.isArray(data.skills)) {
        person.achievements = data.skills.join(" • ");
      }

      person.status = data.active === false ? "Inactive" : "Active";
    });

    console.log("Firebase member profiles loaded successfully.");

  } catch (error) {
    console.error("Firebase member loading error:", error);
  }
}

loadFirebaseMembers();
