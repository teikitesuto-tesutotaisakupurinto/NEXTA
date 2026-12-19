import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const firebaseConfig={apiKey:"AIzaSyBw0ya2a3ORWwOVhy0u63p7xbAQFOlpP44",authDomain:"virtual-campus-34a41.firebaseapp.com",projectId:"virtual-campus-34a41",storageBucket:"virtual-campus-34a41.firebasestorage.app",messagingSenderId:"16594414522",appId:"1:16594414522:web:591c2c6ce733131b51cb83"};
const app=initializeApp(firebaseConfig);
const auth=getAuth(app);
const db=getFirestore(app);
const el=id=>document.getElementById(id);
const screens=["loading","login","denied","home"];
function show(name){for(const id of screens)el(id).hidden=id!==name;}
function identifier(value){const id=value.trim().toLowerCase();if(!/^[a-z0-9][a-z0-9._-]{2,63}$/.test(id))throw new Error("先生IDは半角英数字と . _ - の3〜64文字で入力してください。");return id+"@nexta-id.firebaseapp.com";}
async function verifyTeacher(user){const snap=await getDoc(doc(db,"users",user.uid));return snap.exists()&&snap.data().role==="teacher"&&snap.data().enabled===true;}
el("form").addEventListener("submit",async event=>{event.preventDefault();const button=el("submit");const error=el("error");error.hidden=true;button.disabled=true;button.textContent="ログイン中…";try{await signInWithEmailAndPassword(auth,identifier(el("id").value),el("password").value);}catch(e){error.textContent=e.message?.startsWith("先生ID")?e.message:"先生IDまたはパスワードを確認してください。";error.hidden=false;}finally{button.disabled=false;button.textContent="ログイン";}});
async function logout(){await signOut(auth);}
el("logout").addEventListener("click",logout);
el("denied-logout").addEventListener("click",logout);
onAuthStateChanged(auth,async user=>{if(!user){show("login");return;}show("loading");try{const allowed=await verifyTeacher(user);if(!allowed){show("denied");return;}el("account").textContent="先生アカウント";show("home");}catch(error){show("denied");}});
