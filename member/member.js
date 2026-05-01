import { uploadToCloudinary } from "../cloudinary.js";
import { getCurrentUser, db, doc, getDoc, collection, addDoc, getDocs, getallusers } from "../firebase.js";


// URL mese id nikaaali hai

const params = new URLSearchParams(window.location.search);
const memberId = params.get("id");


document.querySelector('#backbtn').addEventListener('click',()=>{
    window.history.back()
})

console.log(memberId);

let currentUID = "";


getCurrentUser((uid) => {

  if (!uid) {
    window.location.href = "../auth/login.html";
    return;
  }

  currentUID = uid;
  loadMember(currentUID)
  loadReports(currentUID)

  console.log("Current UID:", currentUID);

});


async function loadMember(currentUID) {

    const memberRef = doc(db, "users", currentUID, "members", memberId);
    const snap = await getDoc(memberRef);
    console.log(memberRef);
    console.log(snap.data());
    

    

    if (snap.exists()) {
        document.getElementById("memberName").innerText = snap.data().name;
    }
}


// MODAL opennn

const modal = document.getElementById("reportModal");
const addBtn = document.getElementById("addReportBtn");
const close = document.getElementById("close");





close.addEventListener('click',()=>{
     modal.style.display = "none";
})

addBtn.addEventListener("click", () => {
    modal.style.display = "flex";
});

// upload cloudinary & save firbase

document.getElementById("saveReport").addEventListener("click", async () => {

    const title = document.getElementById("reportTitle").value;
    const file = document.getElementById("reportFile").files[0];


    //cloudnary code.....
    const formData = new FormData();

    formData.append('file', file);
    formData.append('upload_preset', 'hassanpactice');

    const secure_url = await uploadToCloudinary(formData)

    const imageUrl = secure_url

    await addDoc(
        collection(db, "users", currentUID, "members", memberId, "reports"),
        {
            title,
            imageUrl,
            createdAt: new Date()
        }
    );

    alert("Report Uploaded!");
    modal.style.display = "none";
    loadReports();
});

//  show reports card......

async function loadReports(currentUID) {

    

    const reportsContainer = document.getElementById("reportsContainer");

    const snapshot = await getDocs(
        collection(db, "users", currentUID, "members", memberId, "reports")
    );

    reportsContainer.innerHTML = "";

    snapshot.forEach((docSnap) => {

        const data = docSnap.data();

        const card = document.createElement("div");
        card.classList.add("report-card");

        card.innerHTML = `
      <img src="${data.imageUrl}" alt="Report Image">
      <div class="report-title">${data.title}</div>
      <div class="report-date">
        ${new Date(data.createdAt.seconds * 1000).toLocaleDateString()}
      </div>
    `;
 

    card.addEventListener("click", () => {
          window.location.href = `../report/report.html?memberId=${memberId}&reportId=${docSnap.id}`;
//   window.open(data.imageUrl, "_blank");
});


        reportsContainer.appendChild(card);

    });

}

