// Battle for Campus WU: connection to the Firebase project "wu-live".
// These values are not secret. The database rules (database.rules.json) protect the data.

const firebaseConfig = {
  apiKey: "AIzaSyBj1EZscQHlRwa_36WZKtN09qsD1PlfpF8",
  authDomain: "wu-live.firebaseapp.com",
  databaseURL: "https://wu-live-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "wu-live",
  storageBucket: "wu-live.firebasestorage.app",
  messagingSenderId: "697363692793",
  appId: "1:697363692793:web:bdc9b701e3787cebc1f628"
};

window.LIVE_CONFIG = { firebase: firebaseConfig };
