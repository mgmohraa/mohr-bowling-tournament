// FIREBASE IMPORTS
import { initializeApp } from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
    getFirestore,
    doc,
    setDoc,
    getDoc,
    onSnapshot
} from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// YOUR FIREBASE CONFIG
const firebaseConfig = {

  apiKey: "AIzaSyABL4Hh8VyvxFduFEjGm4JuSwlN9ai98nU",
  authDomain: "mohr-bowling-tournament.firebaseapp.com",
  projectId: "mohr-bowling-tournament",
  storageBucket: "mohr-bowling-tournament.firebasestorage.app",
  messagingSenderId: "193012974295",
  appId: "1:193012974295:web:fca5b6373f35a45a30a692"

};

// INITIALIZE
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

// ALL INPUTS
const fields = document.querySelectorAll(
    "input, textarea"
);

// DOCUMENT REFERENCE
const tournamentRef = doc(
    db,
    "tournaments",
    "mainBracket"
);

// LOAD LIVE DATA
onSnapshot(tournamentRef, (docSnap) => {

    if(docSnap.exists()){

        const data = docSnap.data();

        fields.forEach((field, index) => {

            if(data[index]){
                field.value = data[index];
            }

        });

    }

});

// SAVE LIVE DATA
fields.forEach((field, index) => {

    field.addEventListener("input", async () => {

        let allData = {};

        fields.forEach((f, i) => {
            allData[i] = f.value;
        });

        await setDoc(
            tournamentRef,
            allData
        );

    });

});