// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDNHqBuyQlhfXmdzyChLsDFoc71x-jWjdA",
  authDomain: "adminpanel-108bb.firebaseapp.com",
  databaseURL: "https://adminpanel-108bb-default-rtdb.firebaseio.com",
  projectId: "adminpanel-108bb",
  storageBucket: "adminpanel-108bb.firebasestorage.app",
  messagingSenderId: "1065447888125",
  appId: "1:1065447888125:web:071664289ec998099c1a94",
  measurementId: "G-08T81M4PEW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };