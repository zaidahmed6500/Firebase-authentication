import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
import { auth } from "./config.js";


onAuthStateChanged(auth, (user) => {
    if (user) {
        // User is signed in, see docs for a list of available properties
        // https://firebase.google.com/docs/reference/js/auth.user
        const uid = user.uid;
        console.log(uid)
    } else {
        window.location = 'index.html'
    }
});

const logout = document.querySelector("#logout-btn");

logout.addEventListener('click', () => {
    signOut(auth).then(() => {
        console.log("Signout Successful")
        window.location = 'index.html'
    }).catch((error) => {
        console.log(error)
    });
})