// 마을: 내 집 꾸미기, 친구 코드, 놀러가기, 응원 도장, 서리, 우리 마을
// 다른 사람에게 보이는 것은 닉네임·캐릭터·펫·레벨·집·오늘 게이지뿐. 할 일 내용은 보내지 않는다.

/* ---------- 집 ---------- */
// [이름, 필요한 '해낸 날'] — 순서를 바꾸면 저장된 선택이 어긋난다
const HOUSE=[
 ['wall','벽지',[['크림',0],['하늘',0],['민트',3],['분홍',5],['밤하늘',10]]],
 ['floor','바닥',[['나무',0],['타일',2],['잔디',6],['카펫',8]]],
 ['bed','침대',[['파랑 침대',0],['치우기',0],['캐노피 침대',7]]],
 ['left','왼쪽 가구',[['없음',0],['화분',1],['책장',5],['어항',10]]],
 ['right','오른쪽 가구',[['없음',0],['스탠드',2],['TV',7],['피아노',15]]],
 ['deco','벽 장식',[['없음',0],['액자',3],['시계',5],['트로피',12]]]];
const pick=(h,key)=>{const items=HOUSE.find(x=>x[0]===key)[2],i=h&&h[key];return Number.isInteger(i)&&items[i]?i:0};
function drawHouse(c,h){
 const R=(col,x,y,w,ht)=>{c.fillStyle=col;c.fillRect(x,y,w,ht)},wall=pick(h,'wall'),floor=pick(h,'floor'),bed=pick(h,'bed'),left=pick(h,'left'),right=pick(h,'right'),deco=pick(h,'deco');
 R(['#f7edd6','#cfe8f7','#cdeedd','#f9d7e3','#2c3166'][wall],0,0,144,62);
 if(wall===4)for(let i=0;i<24;i++)R('#ffe7b0',(i*37)%140,(i*23)%56,1,1);
 R(['#c99b6c','#d8d8d0','#8fd068','#b5555a'][floor],0,62,144,34);R('#20243a',0,61,144,1);
 if(floor===0)for(let y=70;y<96;y+=9)R('#b0845a',0,y,144,1);
 if(floor===1)for(let x=0;x<144;x+=16)for(let y=62;y<96;y+=16)R('#bdbdb4',x+((y-62)%32?8:0),y,8,8);
 if(floor===2)for(let i=0;i<30;i++)R('#5fae46',(i*29)%140,66+(i*13)%28,2,3);
 if(floor===3){R('#d9a441',8,66,128,2);R('#d9a441',8,90,128,2)}
 R('#20243a',56,8,32,26);R('#9fd4f5',58,10,28,22);R('#fff',62,15,10,3);R('#20243a',71,10,2,22);
 if(deco===1){R('#7a5a44',20,14,18,16);R('#fff',23,17,12,10);R('#4caf50',23,23,12,4);R('#ffd27a',30,19,3,3)}
 if(deco===2){R('#20243a',104,12,16,16);R('#fff',106,14,12,12);R('#20243a',111,16,2,6);R('#20243a',113,20,4,2)}
 if(deco===3){R('#e0a53a',22,14,12,9);R('#e0a53a',18,15,4,4);R('#e0a53a',34,15,4,4);R('#e0a53a',26,23,4,5);R('#7a5a44',22,28,12,3)}
 if(bed!==1){R('#7a5a44',108,58,36,20);R(bed===2?'#f4a7b9':'#8fb4ee',108,55,36,13);R('#fff',128,51,13,7);
  if(bed===2){R('#7a5a44',108,34,2,24);R('#7a5a44',142,34,2,24);R('#f08fb0',106,30,38,6)}}
 if(left===1){R('#2f7d46',10,46,8,14);R('#4caf50',6,50,16,8);R('#b5653a',9,60,11,11)}
 if(left===2){R('#7a5a44',2,34,26,38);[38,50,62].forEach(y=>['#c8463c','#3f6fb5','#e0a53a','#4caf50','#7d5a9a','#c8463c'].forEach((k,i)=>R(k,4+i*4,y,3,8)))}
 if(left===3){R('#20243a',3,46,28,18);R('#8fd6e8',5,48,24,14);R('#f2a541',10,52,5,3);R('#e8573f',20,57,4,3);R('#4caf50',24,54,2,8);R('#7a5a44',5,64,24,10)}
 c.save();c.translate(-8,0); // 침대와 겹치지 않게
 if(right===1){R('#20243a',99,36,2,38);R('#ffe27a',93,30,14,8);R('rgba(255,226,122,.25)',88,38,24,22)}
 if(right===2){R('#20243a',91,42,20,15);R('#6fb7e8',93,44,16,11);R('#fff',95,46,5,3);R('#7a5a44',89,57,24,12)}
 if(right===3){R('#20243a',86,46,24,28);R('#fff',88,58,20,4);for(let x=90;x<108;x+=4)R('#20243a',x,58,1,3);R('#ffd27a',94,42,6,4)}
 c.restore();
}
// 친구가 보낸 값은 믿지 않고 아는 값만 남긴다
function cleanLook(l){l=l||{};const styles=[...STYLES,...STYLES_M].map(x=>x[0]);return{
 sex:l.sex==='m'?'m':'f',style:styles.includes(l.style)?l.style:'bob',hair:HAIRS[l.hair]?l.hair:0,
 cloth:CLOTHS.some(v=>v[0]===l.cloth)?l.cloth:'auto',acc:ACCS.some(v=>v[0]===l.acc)?l.acc:'none'}}
const str=(v,n)=>[...String(v||'')].slice(0,n).join('');
function cleanProfile(p){p=p||{};const num=v=>Number.isFinite(v)?Math.max(0,Math.min(9999,Math.floor(v))):0;
 const pets=Array.isArray(p.pets)?p.pets.filter(id=>PETS.some(x=>x.id===id)).slice(0,4):[];
 return{name:str(p.name,8)||'친구',look:cleanLook(p.look),pets,lv:num(p.lv),house:p.house&&typeof p.house==='object'?p.house:{},done:num(p.done),total:num(p.total),day:str(p.day,10)}}
// 방 안: 캐릭터가 걸어 다니고 펫이 폴짝, 말풍선은 누르면 다음 말
const GUEST_TALK=['우리 집에 놀러 왔어?','간식엔 손대지 마…','차 한 잔 할래?','방 좀 치울 걸 그랬나','오늘 퀘스트 했어?','펫 구경하고 가','또 놀러 와!'];
let roomF=0,roomShift=0;
function roomCanvas(p,mine){
 const wrap=el('div','room'),cv=el('canvas','house'),say=el('button','say');cv.width=144;cv.height=96;say.type='button';
 cv.setAttribute('role','img');cv.setAttribute('aria-label',p.name+'의 집');say.setAttribute('aria-label','캐릭터의 말');
 wrap.draw=()=>{const c=cv.getContext('2d'),f=roomF,quiet=still(),dx=quiet?0:WALK[f%WALK.length]*2,x=52+dx;c.imageSmoothingEnabled=false;
  drawHouse(c,p.house);c.fillStyle='rgba(0,0,0,.22)';c.fillRect(x-1,82,18,3);
  drawMe(c,x,64-(dx&&!quiet&&f%2?1:0),f%11===10,p.look);
  p.pets.forEach((id,i)=>{const hop=quiet?0:((f+i*2)%6===0?3:(f+i)%2);drawPet(c,id,[24,80,4,106][i]+Math.round(dx/2),94-sprOf(id).length-hop,f+i)});
  say.textContent=mine?words():GUEST_TALK[(Math.floor(f/14)+roomShift)%GUEST_TALK.length];
  say.style.left=Math.max(32,Math.min(68,(x+8)/144*100))+'%'};
 cv.onclick=say.onclick=()=>{if(mine)talkShift++;else roomShift++;wrap.draw()};
 wrap.append(cv,say);wrap.draw();return wrap}
setInterval(()=>{if(document.hidden||$('p-town').hidden)return;roomF++;document.querySelectorAll('#town .room').forEach(r=>r.draw())},450);

/* ---------- 내 정보 ---------- */
const myProfile=()=>{const list=todays();return{name:s.name||'',look:look(),pets:team(),lv:level(),house:s.house||{},done:list.filter(q=>q.done).length,total:list.length,day:s.day}};

/* ---------- 마을 화면 ---------- */
const CHEERS=['오늘도 잘하고 있어!','천천히 가도 괜찮아','너 진짜 멋지다'];
let visiting=null,dressHouse=false,townMsg='',published='';
let guests={};try{guests=JSON.parse(localStorage.getItem('village-cache'))||{}}catch(e){}
const keepGuests=()=>{try{localStorage.setItem('village-cache',JSON.stringify(guests))}catch(e){}};
const me=()=>window.cloudUser;
const friends=()=>s.friends||[];
const btn=(label,fn,cls)=>{const b=el('button',cls||'chip',label);b.type='button';b.onclick=fn;return b};
const change=()=>{if(window.touch)touch();save();townBox();publish()};
const townError=e=>{const c=String((e&&e.code)||e);townMsg=c.includes('permission-denied')?'마을 규칙이 아직 게시되지 않았거나 허용되지 않는 요청이에요.':'지금은 마을에 연결할 수 없어요.';townBox()};

let cheerDraft='';
function townBox(){
 const box=$('town');if(!box||$('p-town').hidden)return;
 const typing=document.activeElement&&['fcode','cmsg'].includes(document.activeElement.id);if(typing)return;
 box.replaceChildren(visiting?visitView():homeView());
}
function homeView(){
 const d=el('div'),house=el('div','box'),p=cleanProfile(myProfile());p.name=s.name||'나';
 house.append(el('b','',p.name+'의 집'),roomCanvas(p,true),btn(dressHouse?'꾸미기 닫기':'집 꾸미기',()=>{dressHouse=!dressHouse;townBox()}));
 if(dressHouse)HOUSE.forEach(([key,title,items])=>{house.append(el('div','sub',title));
  items.forEach(([name,need],i)=>{const locked=(s.count||0)<need,on=pick(s.house,key)===i,b=btn(locked?'*** ('+need+'일 해내면)':name,()=>{s.house=Object.assign({},s.house,{[key]:i});change()},'chip'+(on?' on':''));b.disabled=locked;b.setAttribute('aria-pressed',on);house.append(b)})});
 d.append(house);
 const f=el('div','box');d.append(f);f.append(el('b','','친구 '+friends().length+'명'));
 if(!me()){f.append(el('div','sub','로그인하면 친구를 추가할 수 있어요.'),btn('폰·PC 연동에서 로그인',()=>{$('nav').querySelector('[data-p=today]').click();$('cloud').hidden=false;$('cloud').scrollIntoView({block:'center'})}));return d}
 if(s.code&&s.codeUid===me().uid){const row=el('div','code');row.append(el('span','','내 친구 코드 '),el('b','',s.code),btn('복사',()=>{if(navigator.clipboard)navigator.clipboard.writeText(s.code).then(()=>{townMsg='코드를 복사했어요. 친구에게 보내 주세요.';townBox()},()=>{})}));f.append(row)}
 else f.append(el('div','sub','친구 코드를 만드는 중…'));
 const form=el('form'),input=el('input');form.id='addfriend';input.id='fcode';input.placeholder='친구 코드 6자리';input.maxLength=6;input.autocomplete='off';input.setAttribute('aria-label','친구 코드');
 form.append(input,el('button','pri','추가'));form.onsubmit=e=>{e.preventDefault();addFriend(input.value.trim().toUpperCase());input.blur()};f.append(form);
 friends().forEach(fr=>{const g=guests[fr.uid],row=el('div','q'),t=el('span','t',g?g.name:fr.name);
  if(g)t.append(el('span','days','Lv.'+g.lv+(g.day===today()?' · 오늘 '+g.done+'/'+g.total:' · 오늘은 아직')));
  row.append(t,btn('놀러가기',()=>visit(fr.uid)));f.append(row)});
 if(townMsg)f.append(el('div','sub',townMsg));
 return d}
function visitView(){
 const uid=visiting,fr=friends().find(x=>x.uid===uid),g=guests[uid],d=el('div','box');
 if(!fr||!g){visiting=null;return homeView()}
 d.append(el('b','',g.name+'의 집'),roomCanvas(g),el('div','sub','Lv.'+g.lv+(g.day===today()?' · 오늘 게이지 '+g.done+'/'+g.total:' · 오늘은 아직 안 왔어요')),el('div','sub','응원 도장 (하루 한 번)'));
 const sent=t=>(s.sent||{})[uid+t]===today();
 CHEERS.forEach((text,i)=>{const b=btn(text,()=>send(uid,'cheer',i));b.disabled=sent('cheer');d.append(b)});
 // 직접 쓴 메시지도 하루 한 번의 응원 도장
 const cform=el('form'),cin=el('input'),cbtn=el('button','pri','보내기');cform.id='cheerform';cin.id='cmsg';cin.maxLength=40;cin.placeholder='직접 쓰기 (40자까지)';cin.autocomplete='off';cin.setAttribute('aria-label','응원 메시지 직접 쓰기');
 cin.value=cheerDraft;cin.oninput=()=>cheerDraft=cin.value;
 cform.append(cin,cbtn);cform.onsubmit=e=>{e.preventDefault();const text=cin.value.trim();if(!text)return;cin.blur();send(uid,'cheer',0,text)};
 // 이미 보낸 날은 눌리지 않는 칸 대신 이유를 알려 준다
 d.append(sent('cheer')?el('div','sub','오늘 도장은 이미 보냈어요. 내일 다시 쓸 수 있어요.'):cform);
 if(seasonOn()){d.append(el('div','sub','새해 카드 (친구마다 시즌에 한 번) · 위 칸에 쓴 글이 있으면 그 글로 보내요'));
  if((s.sent||{})[uid+'card'])d.append(el('div','sub','새해 카드를 이미 보냈어요.'));
  else CARDS.forEach((text,i)=>d.append(btn('💌 '+text,()=>send(uid,'card',i,cheerDraft.trim()||undefined))))}
 const steal=btn(sent('steal')?'오늘은 이미 서리했어요':'간식 1개 서리하기',()=>send(uid,'steal',0));steal.disabled=sent('steal');
 d.append(el('div','sub','장난'),steal,el('div'),btn('← 우리 집으로',()=>{visiting=null;townMsg='';townBox()}),btn('친구 삭제',()=>{if(!confirm(g.name+'님을 친구에서 삭제할까요?'))return;s.friends=friends().filter(x=>x.uid!==uid);delete guests[uid];keepGuests();visiting=null;change()}));
 if(townMsg)d.append(el('div','sub',townMsg));
 return d}

/* ---------- 연결 ---------- */
async function loadFriend(uid){const p=await CLOUD.village(uid);if(!p)return null;let x={};try{x=JSON.parse(p.data)}catch(e){}return guests[uid]=cleanProfile(x)}
async function refreshFriends(){if(!me())return;try{await Promise.all(friends().map(f=>loadFriend(f.uid)));keepGuests();townBox();scene()}catch(e){townError(e)}}
async function visit(uid){townMsg='';try{if(!await loadFriend(uid)){townMsg='친구의 집을 아직 찾을 수 없어요.';townBox();return}keepGuests();visiting=uid;townBox();scrollTo(0,0)}catch(e){townError(e)}}
async function addFriend(code){
 if(!me()||!/^[A-Z2-9]{6}$/.test(code)){townMsg='코드 6자리를 확인해 주세요.';townBox();return}
 try{const uid=await CLOUD.findCode(code);
  if(!uid){townMsg='그런 코드가 없어요.';townBox();return}
  if(uid===me().uid){townMsg='내 코드예요.';townBox();return}
  if(friends().some(f=>f.uid===uid)){townMsg='이미 친구예요.';townBox();return}
  if(friends().length>=20){townMsg='친구는 20명까지예요.';townBox();return}
  const g=await loadFriend(uid);if(!g){townMsg='친구가 앱을 한 번 열면 추가할 수 있어요.';townBox();return}
  s.friends=[...friends(),{uid,name:g.name}];keepGuests();townMsg=g.name+'님과 친구가 됐어요!';change();scene();
  send(uid,'friend',0)}catch(e){townError(e)}}
async function send(uid,type,msg,text){
 if(!me())return;const key=uid+type,day=today();
 try{await CLOUD.mail(uid,{from:me().uid,name:str(s.name,8)||'친구',type,msg,day,...(text?{text:text.slice(0,40)}:{})});
  if(type==='steal'){s.food=Math.max(0,s.food)+1;townMsg='살금살금… 간식 1개 획득! 친구에게 흔적이 남았어요.'}
  else if(type==='cheer'){townMsg='응원 도장을 보냈어요.';cheerDraft=''}
  else if(type==='card'){townMsg='새해 카드를 보냈어요.';cheerDraft=''}
  else return;
 }catch(e){if(!String(e&&e.code).includes('permission-denied')){townError(e);return}
  if(text||type==='card'){townMsg='보내지 못했어요. 오늘 이미 보냈거나, 저장 규칙이 아직 바뀌지 않았어요.';townBox();return}
  townMsg='오늘은 이미 보냈어요.'}
 s.sent=Object.assign({},s.sent,{[key]:day});change();render()}
let reading=false;
async function readMail(){
 if(!me()||reading)return;reading=true;
 try{for(const m of await CLOUD.inbox(me().uid)){
   await CLOUD.drop(me().uid,m.id);
   const name=str(m.name,8)||'친구';
   if(m.type==='cheer')popup('bang',name+'의 응원 도장','"'+(str(m.text,40)||CHEERS[m.msg]||CHEERS[0])+'"');
   else if(m.type==='card'){const text=str(m.text,40)||CARDS[m.msg]||CARDS[0];W().cards=[{name,text},...W().cards].slice(0,20);popup('bang',name+'의 새해 카드','"'+text+'"\n보관함에 넣어 뒀어요.');if(window.touch)touch();save();render()}
   else if(m.type==='steal'){const had=s.food>0;if(had)s.food--;popup('bang','서리 발생!',name+(had?'님이 펫 간식 1개를 슬쩍해 갔어요. 놀러 가서 되찾아 올까요?':'님이 서리하러 왔다가 빈 바구니를 보고 돌아갔어요.'));if(window.touch)touch();save();render()}
   else if(m.type==='friend'&&typeof m.from==='string'&&!friends().some(f=>f.uid===m.from)){
    popup('bang',name+'님이 친구로 추가했어요','나도 친구로 추가할까요?',[['추가한다',async()=>{try{const g=await loadFriend(m.from);if(g&&!friends().some(f=>f.uid===m.from)){s.friends=[...friends(),{uid:m.from,name:g.name}];keepGuests();change();scene()}}catch(e){townError(e)}}],['나중에',null]])}
  }}catch(e){townError(e)}finally{reading=false}
}
const ABC='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
async function publish(){
 if(!me())return;const data=JSON.stringify(myProfile()),key=me().uid+data;if(key===published)return;
 try{await CLOUD.publish(me().uid,data);published=key}catch(e){townError(e)}}
async function ensureCode(){
 if(s.codeUid===me().uid&&s.code)return;
 for(let i=0;i<4;i++){const code=Array.from(crypto.getRandomValues(new Uint8Array(6)),n=>ABC[n%32]).join('');
  try{await CLOUD.claim(code,me().uid);s.code=code;s.codeUid=me().uid;change();return}catch(e){if(i===3)townError(e)}}
}
let joinedAt=0;
addEventListener('synced',async()=>{if(!me()||!window.CLOUD.publish)return;
 await publish();await ensureCode();
 if(Date.now()-joinedAt>30000){joinedAt=Date.now();await readMail();await refreshFriends()}
 townBox()});
addEventListener('cloud-user',()=>{published='';joinedAt=0;visiting=null;townMsg='';townBox();scene()});

/* ---------- 우리 마을: 친구가 놀러 와 있다 ---------- */
// 이름표는 캔버스 대신 화면 글자로: 다른 버튼과 같은 크기·테두리
window.drawGuests=(m,f)=>{
 const list=me()?friends().filter(x=>(s.bye||{})[x.uid]!==s.day&&guests[x.uid]).map(x=>Object.assign({uid:x.uid},guests[x.uid])).slice(0,2):[],stage=$('stage');
 const tags=stage.querySelectorAll('.tagname');for(let i=list.length;i<tags.length;i++)tags[i].remove();
 list.forEach((g,i)=>{
  const x=[8,154][i]+(still()?0:[0,1,2,3,3,2,1,0][(f+i*3)%8]),y=80;
  m.fillStyle='rgba(0,0,0,.22)';m.fillRect(x-1,y+18,18,3);drawMe(m,x,y,(f+i*4)%13===12,g.look);
  const tag=tags[i]||stage.appendChild(el('button','tagname'));tag.textContent=g.name+' ✕';tag.type='button';tag.setAttribute('aria-label',g.name+' 집에 보내기');
  // 이름표를 누르면 오늘은 집에 간다
  tag.onclick=()=>{s.bye=Object.assign({},s.bye,{[g.uid]:s.day});save();scene()};
  tag.style.left=Math.max(11,Math.min(89,(x+8)/180*100))+'%';tag.style.top=(y-16)/114*100+'%'})};
$('nav').addEventListener('click',e=>{if(e.target.closest('[data-p=town]')){visiting=null;townMsg='';townBox();refreshFriends()}});
setInterval(()=>{if(!document.hidden&&me()&&!$('p-town').hidden)refreshFriends()},60000);
