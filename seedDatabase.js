
import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc, serverTimestamp } from "firebase/firestore";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD6GLFhNDWfbf1Uo6ps34YByUYTW6P22ZU",
  authDomain: "skillswap-a42f9.firebaseapp.com",
  projectId: "skillswap-a42f9",
  storageBucket: "skillswap-a42f9.firebasestorage.app",
  messagingSenderId: "625034384208",
  appId: "1:27561614283:web:880c5fd6d214f66b13f44e",
  measurementId: "G-DGB29K248P"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const dataset = [
  {
    id: "mentor_1",
    name: "Dr. Aris Thorne",
    bio: "Senior Software Architect with 10 years of experience in Cloud Computing.",
    organization: "Google",
    location: "Mountain View, CA",
    skillsOffered: ["System Design", "Go", "Kubernetes"],
    skillsWanted: ["Oil Painting", "French"]
  },
  {
    id: "mentor_2",
    name: "Sarah Jenkins",
    bio: "Professional Chef and Restaurant Consultant.",
    organization: "Culinary Institute",
    location: "New York, NY",
    skillsOffered: ["Italian Cuisine", "Kitchen Management", "Pastry"],
    skillsWanted: ["Python", "Web Design"]
  },
  {
    id: "mentor_3",
    name: "James Chen",
    bio: "Graduate student specializing in Machine Learning and Data Ethics.",
    organization: "Stanford University",
    location: "Palo Alto, CA",
    skillsOffered: ["Machine Learning", "Statistics", "Data Viz"],
    skillsWanted: ["Public Speaking", "Guitar"]
  },
  {
    id: "mentor_4",
    name: "Elena Rodriguez",
    bio: "Digital Marketer focused on SEO and Brand Growth.",
    organization: "Meta",
    location: "Austin, TX",
    skillsOffered: ["SEO", "Content Strategy", "FB Ads"],
    skillsWanted: ["Yoga", "Photography"]
  },
  {
    id: "mentor_5",
    name: "Marcus Vane",
    bio: "Freelance UI/UX Designer and Motion Artist.",
    organization: "Design Studio X",
    location: "London, UK",
    skillsOffered: ["Figma", "After Effects", "Branding"],
    skillsWanted: ["React", "JavaScript"]
  }
];

async function seed() {
  console.log("Starting to seed dataset...");
  
  for (const user of dataset) {
    try {
      const userDocRef = doc(db, 'users', user.id);
      await setDoc(userDocRef, {
        ...user,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      console.log(`✅ Added: ${user.name}`);
    } catch (e) {
      console.error(`❌ Error adding ${user.name}: `, e);
    }
  }
  
  console.log("Seeding complete! Refresh your app to see the new mentors.");
}

seed();
