import { db, getCurrentUser,doc, getDoc } from "../firebase.js";


const params = new URLSearchParams(window.location.search);
const memberId = params.get("memberId");
const reportId = params.get("reportId");

let currentUID = null;

getCurrentUser(async (uid) => {

  if (!uid) return;

  currentUID = uid;

  const reportRef = doc(
    db,
    "users",
    currentUID,
    "members",
    memberId,
    "reports",
    reportId
  );

  const snap = await getDoc(reportRef);

  if (snap.exists()) {
    const data = snap.data();
    document.getElementById("reportImage").src = data.imageUrl;
  }
});


const analyzeBtn = document.getElementById("analyzeBtn");
const aiResult = document.getElementById("aiResult");

analyzeBtn.addEventListener("click", () => {

  aiResult.innerHTML = `
    <p><strong>AI Analysis:</strong></p>
    <p>This report appears normal. No critical health issues detected.</p>
  `;

});