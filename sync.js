// 폰·PC 연동: 기기 기록(localStorage)을 기본으로 두고 계정 저장소와 맞춘다.
(()=>{
const C_=window.CLOUD,MKEY='sync-cloud',q=id=>document.getElementById(id);
if(!C_){q('cloudmsg').textContent='연동 기능을 불러오지 못했어요. ↻를 눌러 주세요.';return}
let user=null,busy=false,again=false,asking=false,timer=0,act=0;
let meta={uid:null,rev:0,dirty:false,seq:0};
try{meta=Object.assign(meta,JSON.parse(localStorage.getItem(MKEY)))}catch(e){}
const keep=()=>{try{localStorage.setItem(MKEY,JSON.stringify(meta))}catch(e){}};
const say=t=>q('cloudmsg').textContent=t;
// 사용자가 직접 바꾼 저장만 '올릴 변경'으로 본다 (날짜 넘김 같은 자동 저장은 제외)
const mark=e=>{if(!e.target.closest||!e.target.closest('#cloud,#cloudbtn,#reload,#nav,#open,#statbtn'))act=Date.now()};
['click','submit','change'].forEach(t=>addEventListener(t,mark,true));
['prompt','confirm'].forEach(k=>{const f=window[k].bind(window);window[k]=(...a)=>{const r=f(...a);act=Date.now();return r}});
window.touch=()=>{act=Date.now()};
window.onSave=()=>{if(Date.now()-act>2000)return;meta.dirty=true;meta.seq++;keep();clearTimeout(timer);timer=setTimeout(sync,1500)};
const pristine=()=>!total()&&!s.count&&!s.name&&s.quests.length<=4;
const brief=x=>{const n=Object.values(x.stats).reduce((a,b)=>a+b,0);return 'Lv.'+(1+Math.floor(n/40))+' · 경험치 '+n+' · 퀘스트 '+x.quests.length+'개'};
function apply(r){const x=JSON.parse(r.data);if(!x||!x.stats||!Array.isArray(x.quests))throw{code:'bad-data'};
 window.frozen=true;localStorage.setItem(KEY,r.data);meta={uid:user.uid,rev:r.rev,dirty:false,seq:0};keep();
 location.replace(location.pathname+'?t='+Date.now())}
async function push(expected){const seq=meta.seq,uid=user.uid,rev=await C_.put(uid,JSON.stringify(s),expected);
 meta={uid,rev,dirty:meta.seq!==seq,seq:meta.seq};keep()}
const done=()=>{dispatchEvent(new Event('synced'));say('동기화 완료 · '+new Date().toLocaleTimeString('ko-KR',{hour:'numeric',minute:'2-digit'}))};
function fail(e){const c=(e&&e.code)||'';
 if(c==='conflict'){again=true;return}
 say(c.includes('permission-denied')?'저장소 보안 규칙을 확인해 주세요.':c.includes('not-found')?'저장소(Firestore)가 아직 없어요.':'지금은 연결이 안 돼요. 기록은 이 기기에 남아 있어요.')}
const run=async fn=>{try{await fn();done()}catch(e){fail(e)}};
function choose(title,text,choices){asking=true;say('어느 기록을 쓸지 골라 주세요.');
 popup('bang',title,text,choices.map(([label,fn])=>[label,()=>{asking=false;if(fn)run(fn);else say('동기화를 미뤘어요.')}]))}
async function sync(){
 if(!user||asking||window.frozen)return;
 if(busy){again=true;return}
 busy=true;again=false;say('동기화 중…');
 try{
  const uid=user.uid,r=await C_.get(uid),mine=meta.uid===uid;
  if(!user||user.uid!==uid)return;
  if(!r){
   if(meta.uid&&!mine&&!pristine())choose('새 계정이에요','이 기기에는 다른 계정에서 쓰던 기록('+brief(s)+')이 있어요.',[['이 기록을 새 계정에 올린다',()=>push(0)],['나중에',null]]);
   else{await push(0);done()}
  }else if(mine&&r.rev===meta.rev){if(meta.dirty)await push(r.rev);done()}
  else if(pristine()||(mine&&!meta.dirty))apply(r);
  else choose('기록이 두 가지예요','이 기기: '+brief(s)+'\n계정: '+brief(JSON.parse(r.data))+'\n\n고르지 않은 쪽은 덮어써져요.',[['계정 기록을 가져온다',async()=>apply(r)],['이 기기 기록을 올린다',()=>push(r.rev)],['나중에 고른다',null]]);
 }catch(e){fail(e)}
 finally{busy=false;if(again){again=false;clearTimeout(timer);timer=setTimeout(sync,500)}}
}
const why=c=>({'auth/invalid-credential':'이메일이나 비밀번호가 맞지 않아요.','auth/email-already-in-use':'이미 가입한 이메일이에요. 로그인해 주세요.','auth/weak-password':'비밀번호는 6자 이상이어야 해요.','auth/invalid-email':'이메일 주소를 확인해 주세요.','auth/missing-password':'비밀번호를 입력해 주세요.','auth/too-many-requests':'시도가 많았어요. 잠시 뒤에 해 주세요.','auth/network-request-failed':'인터넷 연결을 확인해 주세요.'}[c]||'처리하지 못했어요. ('+c+')');
const auth=async fn=>{say('확인 중…');try{await fn(q('email').value.trim(),q('pw').value);q('pw').value=''}catch(e){say(why(e.code))}};
q('cloudbtn').onclick=()=>{q('cloud').hidden=!q('cloud').hidden;if(!q('cloud').hidden)q('cloud').scrollIntoView({block:'nearest'})};
const joining=on=>{q('pw2').hidden=!on;q('pw2').value='';q('pw').autocomplete=on?'new-password':'current-password'};
q('login').onsubmit=e=>{e.preventDefault();joining(false);auth(C_.signIn)};
q('signup').onclick=()=>{if(!q('login').reportValidity())return;
 if(q('pw2').hidden){joining(true);q('pw2').focus();say('비밀번호를 한 번 더 입력하고 가입하기를 눌러 주세요.');return}
 if(q('pw').value!==q('pw2').value){say('비밀번호가 서로 달라요. 다시 확인해 주세요.');return}
 auth(C_.signUp)};
q('forgot').onclick=async()=>{const e=q('email').value.trim();if(!e){say('이메일을 먼저 적어 주세요.');return}
 try{await C_.reset(e);say('재설정 메일을 보냈어요. 스팸함도 확인해 주세요.')}catch(x){say(why(x.code))}};
q('syncnow').onclick=sync;
q('logout').onclick=async()=>{await C_.signOut()};
C_.onUser(u=>{user=u;window.cloudUser=u;dispatchEvent(new Event('cloud-user'));asking=false;joining(false);q('login').hidden=!!u;q('logged').hidden=!u;q('who').textContent=u?u.email:'';
 q('cloudbtn').textContent=u?'폰·PC 연동 중':'폰·PC 연동';
 if(u)sync();else say('')});
document.addEventListener('visibilitychange',()=>sync());
addEventListener('focus',sync);addEventListener('online',sync);
// 같은 브라우저의 다른 탭에서 저장하면 이 탭도 최신으로
addEventListener('storage',e=>{if(e.key===KEY){window.frozen=true;location.reload()}});
})();
