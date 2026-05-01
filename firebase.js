
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-analytics.js";
  import { getAuth,onAuthStateChanged,signOut, createUserWithEmailAndPassword,signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-auth.js";
  import { getFirestore, doc, setDoc,  collection, 
  addDoc, 
  getDoc,
   query, where,
  getDocs   } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";



  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyAHNfMo3-p-J-8ZdPwnYklakdjpC6jEWc0",
    authDomain: "healthmate-650aa.firebaseapp.com",
    projectId: "healthmate-650aa",
    storageBucket: "healthmate-650aa.firebasestorage.app",
    messagingSenderId: "1011385996981",
    appId: "1:1011385996981:web:b50f9e85d1e442452e50fc",
    measurementId: "G-3BCYNBL8K5"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);

  // Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);


// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);


// ==================================================

function signupfunction(fullName, email, password) {

createUserWithEmailAndPassword(auth, email, password)
  .then(async(userCredential) => {
    // Signed up 
    const user = userCredential.user;
     let uid = user.uid

    let userObj = {
     fullName : fullName,
     email : email,
     uid : uid
    }

  await  addUserDetails(uid,userObj)

    console.log(user);
    
    
   window.location.pathname = '/auth/login.html' 
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    // ..
  });
}

function loginFunction( email, password){

signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
      

     setTimeout(() => {
      window.location.pathname = "/dashboard/dashboard.html";
    }, 1500);
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
  });
}

async function getCurrentUser(callback) {

 await onAuthStateChanged(auth,(user) => {

    if (user) {
      console.log(user);
      
      console.log("Logged in user:", user.uid);
      callback(user.uid);

      
    } else {
      callback(null);  
    }

  });

}




function logOut() {

signOut(auth).then(() => {
  // Sign-out successful.
}).catch((error) => {
  // An error happened.
});
}

async function getallusers(currUserid) {
  console.log(currUserid);
  
  let allUserArr = []
 
 
const querySnapshot = await getDocs(collection(db, "users",currUserid , "members"));


querySnapshot.forEach((doc) => {
  // console.log(doc);
  allUserArr.push(doc.data())
  console.log(allUserArr);

  
  
  // doc.data() is never undefined for query doc snapshots
  console.log( doc.data());
})
memberLength(allUserArr)
}


function memberLength(allmemArr){  
  return allmemArr
}


async function addUserDetails(uid,userObj) {

// Add a new document in collection "cities"
await setDoc(doc(db, "users", uid),userObj);

}

const membersDetails = async (uid, memberObj) => {

  const memberRef = doc(collection(db, "users", uid, "members"));

  await setDoc(memberRef, {
    ...memberObj,
    memberId: memberRef.id   // 👈 fresh ID every time
  });

};



export { 
  memberLength,
  signupfunction,
  loginFunction,
  getCurrentUser,
  logOut,
  addDoc,
  getDoc,
  doc,
getallusers,
  membersDetails,
  addUserDetails,
  getDocs,
  collection,
  db
}
