import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import { getFirestore, collection, doc, getDoc, getDocs, query, where, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const firebaseConfig={apiKey:"AIzaSyBw0ya2a3ORWwOVhy0u63p7xbAQFOlpP44",authDomain:"virtual-campus-34a41.firebaseapp.com",projectId:"virtual-campus-34a41",storageBucket:"virtual-campus-34a41.firebasestorage.app",messagingSenderId:"16594414522",appId:"1:16594414522:web:591c2c6ce733131b51cb83"};
const app=initializeApp(firebaseConfig),auth=getAuth(app),db=getFirestore(app);
const $=s=>document.querySelector(s);
const loading=$("#loading-screen"),login=$("#login-screen"),dashboard=$("#dashboard-screen"),denied=$("#access-denied-screen");
const form=$("#login-form"),loginButton=$("#login-button"),loginError=$("#login-error"),idInput=$("#nexta-id"),passwordInput=$("#password");
const logoutDialog=$("#logout-dialog"),logoutButton=$("#logout-button"),cancelLogout=$("#cancel-logout-button"),confirmLogout=$("#confirm-logout-button"),logoutError=$("#logout-error");
const helpDialog=$("#password-help-dialog"),forgot=$("#forgot-password-button");
function screen(name){loading.hidden=name!=="loading";login.hidden=name!=="login";dashboard.hidden=name!=="dashboard";denied.hidden=name!=="denied";}
function authId(value){const id=value.trim().toLowerCase();if(!/^[a-z0-9][a-z0-9._-]{2,63}$/.test(id))throw new Error("NEXTA IDは半角英数字と . _ - を使った3〜64文字で入力してください。");return id+"@nexta-id.firebaseapp.com";}
function showLoginError(message){loginError.textContent=message;loginError.hidden=false;}
form.addEventListener("submit",async e=>{e.preventDefault();loginError.hidden=true;loginButton.disabled=true;loginButton.querySelector("span").textContent="ログイン中…";try{await signInWithEmailAndPassword(auth,authId(idInput.value),passwordInput.value);}catch(error){showLoginError(error.message?.startsWith("NEXTA ID")?error.message:"NEXTA IDまたはパスワードを確認してください。");}finally{loginButton.disabled=false;loginButton.querySelector("span").textContent="ログイン";}});
async function loadLearning(user){
 const message=$("#materials-message"),list=$("#materials-list"),count=$("#learning-count"),summary=$("#progress-summary");
 message.textContent="教材を読み込んでいます。";list.replaceChildren();count.textContent="読み込み中";
 try{
  const profile=await getDoc(doc(db,"users",user.uid));
  if(!profile.exists()||profile.data().role!=="student"||profile.data().enabled!==true)return false;
  const snap=await getDocs(query(collection(db,"materials"),where("published","==",true)));
  const progressSnap=await getDocs(query(collection(db,"studentProgress"),where("studentId","==",user.uid)));
  const done=new Set(progressSnap.docs.map(d=>d.data().materialId));
  const items=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0));
  count.textContent=items.length+"件";
  message.textContent=items.length?"教材を選んで学習してください。":"公開中の教材はありません。先生が教材を公開すると、ここに表示されます。";
  for(const item of items){
   const card=document.createElement("article");card.className="material-card";
   const top=document.createElement("div");top.className="material-meta";
   const subject=document.createElement("span");subject.textContent=item.subject||"教材";
   const grade=document.createElement("span");grade.textContent=item.grade||"";
   top.append(subject,grade);
   const title=document.createElement("h3");title.textContent=item.title||"名称未設定";
   const desc=document.createElement("p");desc.textContent=item.description||"";
   const body=document.createElement("div");body.className="material-body";body.textContent=item.content||"";
   const action=document.createElement("button");action.className=done.has(item.id)?"completed-button":"material-action";action.textContent=done.has(item.id)?"学習済み":"学習完了にする";action.disabled=done.has(item.id);
   action.addEventListener("click",async()=>{action.disabled=true;action.textContent="保存中…";try{await setDoc(doc(db,"studentProgress",user.uid+"_"+item.id),{studentId:user.uid,materialId:item.id,status:"completed",completedAt:serverTimestamp()});action.textContent="学習済み";action.className="completed-button";done.add(item.id);summary.textContent=done.size+" / "+items.length+" 件完了";}catch(e){action.disabled=false;action.textContent="再試行";message.textContent="学習状況を保存できませんでした。通信状態を確認してください。";}});
   card.append(top,title,desc,body,action);list.append(card);
  }
  summary.textContent=done.size+" / "+items.length+" 件完了";
  return true;
 }catch(error){message.textContent="教材を取得できませんでした。Firestoreの設定と接続を確認してください。";count.textContent="";summary.textContent="";return true;}
}
onAuthStateChanged(auth,async user=>{if(!user){screen("login");return;}screen("loading");const allowed=await loadLearning(user);if(!allowed){screen("denied");return;}$("#user-id-label").textContent="ログイン中";screen("dashboard");});
$("#access-denied-logout").addEventListener("click",()=>signOut(auth));
logoutButton.addEventListener("click",()=>{logoutError.hidden=true;logoutDialog.hidden=false;});
function closeLogout(){if(!confirmLogout.disabled)logoutDialog.hidden=true;}
cancelLogout.addEventListener("click",closeLogout);logoutDialog.addEventListener("click",e=>{if(e.target===logoutDialog)closeLogout();});
confirmLogout.addEventListener("click",async()=>{confirmLogout.disabled=true;confirmLogout.textContent="ログアウト中…";try{await signOut(auth);logoutDialog.hidden=true;}catch(e){logoutError.textContent="ログアウトできませんでした。通信状態を確認してください。";logoutError.hidden=false;}finally{confirmLogout.disabled=false;confirmLogout.textContent="ログアウトする";}});
forgot.addEventListener("click",()=>helpDialog.hidden=false);
$("#close-password-help").addEventListener("click",()=>helpDialog.hidden=true);
$("#confirm-password-help").addEventListener("click",()=>helpDialog.hidden=true);
helpDialog.addEventListener("click",e=>{if(e.target===helpDialog)helpDialog.hidden=true;});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(!helpDialog.hidden)helpDialog.hidden=true;if(!logoutDialog.hidden)closeLogout();}});
