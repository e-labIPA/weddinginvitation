// Firebase setup: isi firebaseConfig di firebase-config.js setelah membuat project Firebase.
import { firebaseConfig, adminEmails } from "./firebase-config.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy, serverTimestamp, limit } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const $ = (id)=>document.getElementById(id);
const params=new URLSearchParams(location.search);
const invitee=params.get("to");
if(invitee && $("guestGreeting")) $("guestGreeting").textContent="Kepada Yth. "+invitee;
$("openInvitation")?.addEventListener("click",()=>{$("couple").scrollIntoView({behavior:"smooth"});});
$("menuBtn")?.addEventListener("click",()=>$("nav").classList.toggle("show"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>$("nav").classList.remove("show")));
const wedding=new Date("2027-08-27T09:00:00+07:00");
function tick(){const ms=wedding-Date.now();const vals=ms>0?[Math.floor(ms/86400000),Math.floor(ms/3600000)%24,Math.floor(ms/60000)%60,Math.floor(ms/1000)%60]:[0,0,0,0];const labels=["Hari","Jam","Menit","Detik"];if($("countdown"))$("countdown").innerHTML=vals.map((v,i)=>`<div><b>${String(v).padStart(2,"0")}</b><span>${labels[i]}</span></div>`).join("");}
tick();setInterval(tick,1000);
$("copyAccount")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText("0123457836366");$("copyStatus").textContent="Nomor rekening berhasil disalin.";}catch{$("copyStatus").textContent="Salin manual: 0123457836366";}});
let db=null;
try{if(firebaseConfig.apiKey && firebaseConfig.projectId){const app=initializeApp(firebaseConfig);db=getFirestore(app);}}catch(e){console.warn("Firebase belum siap",e);}
const demoKey="fina-ananta-demo";
function status(id,msg){if($(id))$(id).textContent=msg;}
function safeText(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
$("rsvpForm")?.addEventListener("submit",async e=>{e.preventDefault();const item={name:$("rsvpName").value.trim(),attendance:$("attendance").value,guests:Number($("guestCount").value),createdAt:new Date().toISOString()};if(!item.name)return;try{if(db)await addDoc(collection(db,"rsvps"),{...item,createdAt:serverTimestamp()});else{const a=JSON.parse(localStorage.getItem(demoKey+"-rsvp")||"[]");a.unshift(item);localStorage.setItem(demoKey+"-rsvp",JSON.stringify(a));}status("rsvpStatus","Terima kasih! Konfirmasi kehadiran Anda telah tersimpan.");e.target.reset();}catch(err){status("rsvpStatus","Belum berhasil dikirim. Periksa koneksi dan konfigurasi Firebase.");console.error(err);}});
function renderWishes(items){const root=$("wishList");if(!root)return;if(!items.length){root.innerHTML='<p class="muted">Belum ada ucapan. Jadilah yang pertama!</p>';return;}root.innerHTML=items.map(x=>`<article class="wish-item"><strong>${safeText(x.name)}</strong><p>${safeText(x.message)}</p><time>${x.createdAt?.toDate?x.createdAt.toDate().toLocaleString("id-ID"):new Date(x.createdAt||Date.now()).toLocaleString("id-ID")}</time></article>`).join("");}
$("wishForm")?.addEventListener("submit",async e=>{e.preventDefault();const item={name:$("wishName").value.trim(),message:$("wishMessage").value.trim(),createdAt:new Date().toISOString()};try{if(db)await addDoc(collection(db,"wishes"),{...item,createdAt:serverTimestamp()});else{const a=JSON.parse(localStorage.getItem(demoKey+"-wishes")||"[]");a.unshift(item);localStorage.setItem(demoKey+"-wishes",JSON.stringify(a));renderWishes(a);}status("wishStatus","Ucapan terkirim. Terima kasih atas doa baiknya!");e.target.reset();}catch(err){status("wishStatus","Ucapan belum terkirim. Silakan coba kembali.");console.error(err);}});
if(db){onSnapshot(query(collection(db,"wishes"),orderBy("createdAt","desc"),limit(50)),snap=>renderWishes(snap.docs.map(d=>d.data())),err=>console.error(err));}else renderWishes(JSON.parse(localStorage.getItem(demoKey+"-wishes")||"[]"));
