// Firebase 연결. 빌드: esbuild cloud.src.js --bundle --minify --format=iife --outfile=cloud.js
import {initializeApp} from 'firebase/app';
import {initializeAuth,indexedDBLocalPersistence,browserLocalPersistence,onAuthStateChanged,createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut,sendPasswordResetEmail} from 'firebase/auth';
import {getFirestore,doc,getDoc,getDocs,setDoc,deleteDoc,collection,query,limit,runTransaction} from 'firebase/firestore/lite';
if(!window.CLOUD){
const app=initializeApp({apiKey:"AIzaSyCLuxsKh-_TE1E79CRtuPWb7iU05X_7gqU",authDomain:"today-sync.firebaseapp.com",projectId:"today-sync",storageBucket:"today-sync.firebasestorage.app",messagingSenderId:"388445679026",appId:"1:388445679026:web:440048d7caa747ce6ac8ab"});
const auth=initializeAuth(app,{persistence:[indexedDBLocalPersistence,browserLocalPersistence]}),db=getFirestore(app),ref=uid=>doc(db,'users',uid);
auth.languageCode='ko';
window.CLOUD={
 onUser:fn=>onAuthStateChanged(auth,u=>fn(u?{uid:u.uid,email:u.email}:null)),
 signUp:(e,p)=>createUserWithEmailAndPassword(auth,e,p),
 signIn:(e,p)=>signInWithEmailAndPassword(auth,e,p),
 signOut:()=>signOut(auth),
 reset:e=>sendPasswordResetEmail(auth,e),
 get:async uid=>{const d=await getDoc(ref(uid));return d.exists()?d.data():null},
 put:(uid,data,expected)=>runTransaction(db,async t=>{const d=await t.get(ref(uid)),rev=d.exists()?d.data().rev:0;if(rev!==expected)throw{code:'conflict'};t.set(ref(uid),{data,rev:rev+1,at:Date.now()});return rev+1}),
 // 마을
 village:async uid=>{const d=await getDoc(doc(db,'villages',uid));return d.exists()?d.data():null},
 publish:(uid,data)=>setDoc(doc(db,'villages',uid),{data,at:Date.now()}),
 findCode:async code=>{const d=await getDoc(doc(db,'codes',code));return d.exists()?d.data().uid:null},
 claim:(code,uid)=>setDoc(doc(db,'codes',code),{uid}),
 // 같은 사람은 종류별로 하루 한 통만 (문서 이름이 겹치면 규칙이 거절)
 mail:(to,m)=>setDoc(doc(db,'mail',to,'inbox',m.from+'_'+m.type+'_'+m.day),m),
 inbox:async uid=>(await getDocs(query(collection(db,'mail',uid,'inbox'),limit(20)))).docs.map(d=>({id:d.id,...d.data()})),
 drop:(uid,id)=>deleteDoc(doc(db,'mail',uid,'inbox',id))
};
}
