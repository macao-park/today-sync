// Firebase 연결. 빌드: esbuild cloud.src.js --bundle --minify --format=iife --outfile=cloud.js
import {initializeApp} from 'firebase/app';
import {initializeAuth,indexedDBLocalPersistence,browserLocalPersistence,onAuthStateChanged,createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut,sendPasswordResetEmail} from 'firebase/auth';
import {getFirestore,doc,getDoc,runTransaction} from 'firebase/firestore/lite';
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
 put:(uid,data,expected)=>runTransaction(db,async t=>{const d=await t.get(ref(uid)),rev=d.exists()?d.data().rev:0;if(rev!==expected)throw{code:'conflict'};t.set(ref(uid),{data,rev:rev+1,at:Date.now()});return rev+1})
};
}
