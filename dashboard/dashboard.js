import { uploadToCloudinary } from "../cloudinary.js";
import { collection, db, getallusers, getCurrentUser, getDocs, logOut, memberLength, membersDetails} from "../firebase.js";

const welcomeText = document.getElementById("welcomeText");
const logoutBtn = document.getElementById("logoutbtn");
let currentUID = null;
let memberId;


// 🔐 Protect Dashboard
getCurrentUser((uid) => {

  if (!uid) {
    window.location.href = "../auth/login.html";
    return;
  }

  currentUID = uid;

  getallusers(currentUID)
  console.log("Current UID:", currentUID);

  loadMembers();
});

document.querySelector('#totalmembers').innerHTML = memberLength.length || 0



// 🚪 Logout

if(logoutBtn) {
   logoutBtn.addEventListener("click", () => {
       console.log("Clicked");
   });
}


const addMemberBtn = document.getElementById("addMemberBtn");
const modal = document.getElementById("memberModal");
const closeModal = document.getElementById("closeModal");
const saveMemberBtn = document.getElementById("saveMemberBtn");
const membersContainer = document.getElementById("membersContainer");

// 🔹 Modal Open/Close
if(addMemberBtn){
  addMemberBtn.onclick = () => modal.style.display = "flex";
}
if(closeModal){
 closeModal.onclick = () => modal.style.display = "none";
}



// =================== 

if(saveMemberBtn){

saveMemberBtn.onclick = async () => {

  const name = document.getElementById("memberName").value;
  const relation = document.getElementById("relation").value;
  const age = document.getElementById("age").value;

  // const file = document.getElementById("reportImage").files[0];

  if (!name || !relation || !age) {
    alert("Fill all fields");
    return;
  }

  let memberObj = {
      name: name,
      relation: relation,
      age : age,
      createdAt: new Date()
    }
    
    console.log(memberObj);
    console.log(currentUID);

  await membersDetails(currentUID, memberObj);


  modal.style.display = "none";
  window.location.reload()
  loadMembers();
};

}

async function loadMembers() {


  const snapshot = await getDocs(
    collection(db, "users", currentUID, "members")
  );

  membersContainer.innerHTML = "";

  snapshot.forEach((docSnap) => {

    const data = docSnap.data();
    memberId = docSnap.id;      // 🔥 Important
    
    


    const card = document.createElement("div");
    card.classList.add("member-card");

    card.innerHTML = `
      <h3 class="member-name">${data.name}</h3>
      <span class="relation-badge">${data.relation}</span>
      <p class="member-age">${data.age} Years</p>
    `;

    // ✅ Make Card Clickable
    card.addEventListener("click", () => {
      window.location.href = `../member/member.html?id=${data.memberId}`;
    });

    membersContainer.appendChild(card);
  });

}




