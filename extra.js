// 불꽃 · 펫 돌보기 · 주간 보스 · 달력 · 갈림길 선택 · 자랑 카드
const FLAME=["....r.....","...rr.....","...rrr..r.","..rryrr.r.",".rryyrrrr.",".ryyddyrr.","rryddddyrr","ryyddwdyyr",".ryddddyr.","..rrrrrr.."];
const BOSS=[
{n:'미루기 슬라임',pal:{a:'#7ac96a',z:'#4e9a3a'},s:0},{n:'늦잠 골렘',pal:{a:'#a9a9a0',z:'#6b6b63'},s:1},
{n:'방전 유령',pal:{a:'#cdefff',z:'#7fb8d8'},s:2},{n:'걱정 먹구름',pal:{a:'#8a86b0',z:'#55517a'},s:2},{n:'핑계 문어',pal:{a:'#f08a8a',z:'#c0504d'},s:0}];
const BSPR=[["................",".....kkkkkk.....","...kkaaaaaakk...","..kaawaaaaaaak..",".kaaaaaaaaaaaak.",".kaawkaaaawkaak.","kaaakkaaaakkaaak","kaaaaakkkkaaaaak","kzaaaaaaaaaaaazk",".kkkkkkkkkkkkkk."],
["...kkkkkkkkkk...","...kaaaaaaaak...","...kawkaawkak...","...kaakkkkaak...","kkkkkaaaaaakkkkk","kaakaaazzaaakaak","kaakaazzzzaakaak","kkkkaaazzaaakkkk","...kaaakkaaak...","...kkkk..kkkk..."],
[".....kkkkkk.....","...kkaaaaaakk...","..kaaaaaaaaaak..","..kawkaaaawkak..","..kakkaaaakkak..","..kaaaakkaaaak..","..kaaaakkaaaak..","..kaaaaaaaaaak..","..kazkazzakzak..","..kk.kk..kk.kk.."]];
const BOSS_HP=15,MAXREST=5,EVO=[0,5,15];
const dstr=t=>new Date(t).toLocaleDateString('sv-SE');
const addDays=(d,n)=>{const x=new Date(d+'T12:00:00');x.setDate(x.getDate()+n);return dstr(x)};
const gapDays=()=>s.last?Math.max(0,Math.round((Date.parse(s.day)-Date.parse(s.last))/864e5)-1):0;
const WD='일월화수목금토';
const md=d=>+d.slice(5,7)+'/'+ +d.slice(8);
const due=q=>q.date?q.date<=s.day:!q.days||q.days.includes(new Date(s.day+'T12:00:00').getDay());
const todays=()=>s.quests.filter(due);
const repLabel=q=>q.days?' ↻ '+[1,2,3,4,5,6,0].filter(d=>q.days.includes(d)).map(d=>WD[d]).join('·'):q.rep?' ↻':'';
const doneToday=()=>todays().filter(q=>q.done).length;
const emberNeed=()=>Math.min(3,Math.max(1,todays().length));
const emberAlive=()=>s.ember&&s.day<=addDays(s.ember.date,2);

/* 불꽃 */
function streakUp(){
 const gap=gapDays();
 if(!s.last)s.streak=1;
 else if(gap<=s.rest){if(gap){s.rest-=gap;for(let i=1;i<=gap;i++)s.hist[addDays(s.last,i)]=-1;popup('crown','휴식권이 불꽃을 지켰어요',gap+'일 쉬었지만 연속 기록은 그대로예요. 남은 휴식권 '+s.rest+'장.')}s.streak++}
 else{const old=Math.max(s.streak,emberAlive()?s.ember.streak:0);s.ember=old>1?{streak:old,date:s.day}:null;s.streak=1;
  if(s.ember)popup('flame','불씨가 남아 있어요','돌아와서 반가워요. 오늘부터 3일 안에, 하루에 퀘스트 '+emberNeed()+'개를 끝내면 '+old+'일 불꽃이 되살아나요.');
  else popup('flame','다시 점화!','돌아온 것만으로 충분해요. 불꽃을 다시 켰어요.')}
 if(s.streak%7===0&&s.rest<MAXREST){s.rest++;popup('crown','휴식권 +1','7일 연속 달성! 휴식권 '+s.rest+'장.')}
}
function rekindle(){
 if(!emberAlive()||doneToday()<emberNeed())return;
 s.streak=s.ember.streak+s.streak;s.ember=null;logAdd('불꽃 살리기 성공','꺼졌던 불꽃을 다시 살렸다. 연속 '+s.streak+'일.');
 popup('flame','불꽃이 되살아났다!','연속 '+s.streak+'일. 멈췄던 시간까지 안고 다시 가요.',null,'      (\n     ) )\n    ( ( (\n   __)_)_)__\n> 불꽃 복구 완료')
}
function flameLine(){
 const lit=s.last===s.day,gap=gapDays();let msg;
 if(emberAlive())msg='불씨 살리기: 오늘 '+Math.min(doneToday(),emberNeed())+'/'+emberNeed()+' ('+s.ember.streak+'일 복구, '+addDays(s.ember.date,2).slice(5)+'까지)';
 else if(lit)msg='오늘의 불꽃이 켜졌어요';
 else if(!s.last)msg='첫 퀘스트로 불꽃을 켜세요';
 else if(gap===0)msg='퀘스트 1개면 불꽃 유지';
 else if(gap<=s.rest)msg=gap+'일 쉬었어요. 휴식권이 지켜줘요';
 else msg='불꽃이 잠들었어요. 퀘스트로 다시 깨워요';
 const t=el('div');t.append(el('b','','연속 '+s.streak+'일 · 휴식권 '+s.rest),el('div','sub',msg+' · 챌린지 '+Math.min(66,s.count||0)+'/66'));
 const fi=icon('flame',!lit);if(lit)fi.className='lit';$('chal').replaceChildren(fi,t)
}

/* 펫 */
const stage=id=>(s.fed[id]||0)>=EVO[2]?2:(s.fed[id]||0)>=EVO[1]?1:0;
function openPet(p){
 const n=s.fed[p.id]||0,st=stage(p.id),food=Math.max(0,s.food);
 const state=['아기','성장','진화'][st]+(st<2?' · 다음 단계까지 '+(EVO[st+1]-n):' · 최종 단계');
 queue.push({key:p.id,title:petName(p),text:p.d+(st<2?'\n진화하면 「'+EVOLVED[p.id][0]+'」':'')+'\n\n'+state+'\n친밀도 '+n+' · 남은 먹이 '+food,choices:[...(food?[['먹이 주기',()=>feed(p)]]:[]),['닫기',null]]});
 if($('modal').style.display!=='flex')next()
}
function feed(p){
 if(s.food<1)return;const before=stage(p.id);s.food--;s.fed[p.id]=(s.fed[p.id]||0)+1;
 if(stage(p.id)>before){const big=stage(p.id)===2,t=p.n+(big?' 진화!':' 성장!');logAdd(t,big?EVOLVED[p.id][0]+'(으)로 진화했다. 날개와 왕관이 생겼고 선물을 물고 왔다.':'조금 자랐다. 빨간 리본이 생겼다.');popup(p.id,t,big?'「'+EVOLVED[p.id][0]+'」가 됐어요! 색이 바뀌고 날개와 왕관이 생겼어요. 선물도 물고 왔네요.':'조금 자랐어요. 빨간 리본을 달았어요.');if(big)lootBox()}
 else{const r=['오물오물. 기분이 좋아 보인다.','한 입에 꿀꺽. 더 달라는 눈빛이다.','먹이를 아껴 두었다가 몰래 먹었다.','내 손끝에 살짝 기댔다.'];queue.unshift({key:p.id,title:'냠냠',text:r[s.fed[p.id]%r.length],choices:[...(s.food>0?[['한 번 더',()=>feed(p)]]:[]),['닫기',null]]})}
 save();render()
}

/* 주간 보스 */
const monday=()=>{const d=new Date(s.day+'T12:00:00');return addDays(s.day,-((d.getDay()+6)%7))};
const boss=()=>BOSS[Math.floor(Date.parse(monday())/6048e5)%BOSS.length];
function bossSync(){const w=monday();if(s.week!==w){s.week=w;s.dmg=0;s.won=false}}
function bossIcon(){const b=boss(),cv=el('canvas');cv.width=cv.height=16;draw(cv.getContext('2d'),BSPR[b.s],0,3,b.pal);return cv}
function hit(n){bossSync();if(s.won)return;s.dmg=Math.max(0,s.dmg+n);
 if(s.dmg>=BOSS_HP){s.won=true;s.kills++;s.rest=Math.min(MAXREST,s.rest+1);const name=boss().n;logAdd(name+' 퇴치','이번 주의 '+josa(name)+' 물리쳤다.');popup('crown',name+' 퇴치!','휴식권 1장(최대 '+MAXREST+'장)과 보상 상자를 받았어요.');lootBox()}}
function bossBox(){bossSync();const b=boss(),left=Math.max(0,BOSS_HP-s.dmg),t=el('div'),bar=el('div','bar'),f=el('i');
 f.style.width=(s.won?0:left/BOSS_HP*100)+'%';f.style.background='#c8463c';bar.append(f);
 t.style.flex=1;t.append(el('b','',s.won?b.n+' 퇴치 완료':'주간 보스 · '+b.n),bar,el('div','sub',s.won?'다음 월요일에 새 보스가 나타나요':'HP '+left+'/'+BOSS_HP+' · 퀘스트 1개 = 1 데미지'));
 const i=bossIcon();if(s.won)i.style.opacity=.3;else i.className='alive';$('boss').replaceChildren(i,t)}

/* 갈림길 선택 */
const CHOICES={
11:['66일을 시작하며, 내일의 나에게 뭐라고 할까?',[['"끝까지 해 볼게"','답이 왔다. "그 말, 기억하고 있었어요."'],['"솔직히 자신 없어"','답이 왔다. "저도 그랬어요. 그래서 여기까지 왔고요."']]],
22:['갈림길 앞이다. 동료들에게 뭐라고 할까?',[['"내가 앞장설게"','하린이 씩 웃었다. "좋아, 뒤는 내가 볼게."'],['"같이 정해 줘"','미자 할머니가 혀를 찼다. "진작 그럴 것이지."']]],
33:['일곱 번째 자리가 비어 있다. 어떻게 할까?',[['이름을 비워 둔다','도윤이 고개를 끄덕였다. "올 사람은 올 거야."'],['내 이름을 한 번 더 쓴다','세오가 말했다. "내일의 당신 자리였군요."']]],
55:['결전 전날 밤. 무엇을 할까?',[['다 같이 저녁을 먹는다','어묵 국물이 식을 때까지 아무도 일어나지 않았다.'],['혼자 시계탑을 올려다본다','잠시 뒤, 하나둘 옆에 와서 같이 올려다봤다.']]]};
function askPick(){Object.entries(CHOICES).forEach(([n,[q,opts]])=>{if(s.season.length>=n&&!s.picks[n]&&!queue.some(m=>m.title==='선택의 순간 '+n))popup('bang','선택의 순간 '+n,q,opts.map(([label,result])=>[label,()=>{s.picks[n]=label+' → '+result;queue.unshift({key:'book',title:label,text:result});save();render()}]))})}

/* 달력 · 자랑 카드 */
// 해낸 날마다 불꽃 한 칸. 한 줄 7칸이 한 주
function calendar(){
 const n=Math.min(66,s.count||0),days=Object.keys(s.hist).filter(d=>s.hist[d]>0).sort();
 $('cal').replaceChildren(...Array.from({length:66},(_,i)=>{
  const no=i+1,lit=no<=n,v=lit?s.hist[days[days.length-n+i]]||1:0,week=Math.ceil(no/7)*7,
   c=el('div','fc'+(lit?' lit'+(v>=3?'':' small')+(week<=n||n>=66?' week':'')+(no===n?' latest':''):no===n+1?' next':''));
  if(lit)c.append(icon('flame'));else c.textContent=no;
  c.setAttribute('aria-label',no+'일차 '+(lit?'해냄':'아직'));return c}));
 $('record').textContent='완료한 날 '+(s.count||0)+'일 · 보스 퇴치 '+s.kills+' · 펫 '+s.pets.length+'/10'+' · 올클리어 '+s.clears+'번 (3·10·20번에 새 옷)'
}
function shareCard(){
 rollDay();scene();const cv=el('canvas');cv.width=720;cv.height=Math.max(860,720+s.defs.length*36);const c=cv.getContext('2d');c.imageSmoothingEnabled=false;
 c.fillStyle='#f8f8f0';c.fillRect(0,0,720,cv.height);c.drawImage($('map'),0,0,720,512);c.strokeStyle='#20243a';c.lineWidth=12;c.strokeRect(6,6,708,cv.height-12);c.fillStyle='#20243a';c.fillRect(0,512,720,8);
 c.font='700 40px G,monospace';c.fillText($('title').textContent+'  '+$('lv').textContent,40,590);
 c.font='32px G,monospace';c.fillText('DAY '+dayNo()+' · 연속 '+s.streak+'일 · 펫 '+s.pets.length,40,646);
 s.defs.forEach(({id:k,n,t},i)=>{const y=690+i*36;c.fillStyle='#20243a';c.font='28px G,monospace';c.fillText(n+' '+s.stats[k],40,y+20);c.fillStyle='#d5d5c8';c.fillRect(200,y,470,22);c.fillStyle=COL[t];c.fillRect(200,y,Math.min(470,s.stats[k]*4.7),22)});
 const url=cv.toDataURL('image/png'),img=$('cardimg');img.src=url;$('cardbox').hidden=false;
 const bin=atob(url.split(',')[1]),buf=Uint8Array.from(bin,ch=>ch.charCodeAt(0));
 let file=null;try{file=new File([buf],'today-sync.png',{type:'image/png'})}catch(e){}
 const can=file&&navigator.canShare&&navigator.canShare({files:[file]});
 $('cardgo').hidden=!can;$('cardgo').onclick=()=>navigator.share({files:[file]}).catch(()=>{});
 img.scrollIntoView({block:'center'})
}

/* 운세 타이틀 · 추천 퀘스트 · 올클리어 */
const FORTUNE=['뜻밖의 간식운','비둘기를 조심할 것','게코가 기분 좋은 날','작은 정리가 큰 행운','물 한 잔의 기적','반가운 연락이 올지도','미루던 일이 의외로 쉬운 날','계단에서 영감이 오는 날','양말 짝이 맞는 날','바닷바람이 응원하는 날','버스가 딱 맞춰 오는 날','새우가 춤추는 날','천천히 가도 이기는 날','칭찬 한마디가 돌아오는 날','책상 밑에서 보물 발견','하늘을 보면 좋은 일','점심 메뉴 대성공','할머니 전동의자 주의보','잊었던 동전이 나오는 날','첫 시작이 반인 날','웃음이 전염되는 날','낮잠의 유혹 주의','산책길에 답이 있는 날','오늘은 내가 주인공','고양이가 모른 척 도와주는 날','앵무새가 비밀을 흘리는 날','정리한 만큼 비워지는 날','용기 낸 만큼 열리는 날','따뜻한 국물이 당기는 날','작게 해도 크게 쌓이는 날','우산보다 여유를 챙길 날'];
const fortune=()=>FORTUNE[Math.floor(Date.parse(s.day)/864e5)%FORTUNE.length];
const RECO={b:['10분 걷기','스트레칭 5분','계단으로 올라가기','스쿼트 20개','플랭크 30초'],m:['책 10쪽 읽기','영어 문장 3개 말하기','강의 한 편 듣기','뉴스 하나 요약하기','배운 것 한 줄 적기'],c:['선크림 바르기','꼼꼼히 세안하기','마스크팩 하기','물 6잔 마시기','영양제 챙기기'],h:['설거지 바로 하기','빨래 돌리기','책상 정리하기','화분 물 주기','쓰레기 버리기']};
let recoShift=0;
function recoBox(){
 const day=Math.floor(Date.parse(s.day)/864e5)+recoShift,have=new Set(s.quests.map(q=>q.n));
 const chips=s.defs.map(({id:k,n:sn,t})=>{const own=sn===S[t]||STAT_EX.some(x=>x[0]===sn)?RECO[t]:[...(s.made[k]||[]),sn+' 10분 하기',sn+' 하나 해내기'];const n=own.map((_,i)=>own[(day+i)%own.length]).find(x=>!have.has(x));if(!n)return;const b=tag('button','chip',k,n);b.onclick=()=>{rollDay();s.quests.push({id:Date.now(),n,k,rep:false,d:10});save();render()};return b}).filter(Boolean);
 const more=el('button','chip','↻ 다른 추천');more.onclick=()=>{recoShift++;recoBox()};
 $('reco').replaceChildren(el('b','','추천 퀘스트'),el('div','sub','누르면 오늘 목록에 바로 추가돼요'),...chips,more)
}
const allClear=()=>todays().length>=3&&todays().every(q=>q.done);
const OUTFIT=[[20,'황금 망토옷',{j:'#f2c230',b:'#8a5a3a'}],[10,'보라 탐험복',{j:'#9b6fd0',b:'#3b3b4a'}],[3,'빨간 모험복',{j:'#d9534f',b:'#333a52'}]];
const outfit=()=>OUTFIT.find(o=>s.clears>=o[0]);
function cheer(c){ /* 올클리어한 날의 후광과 불꽃놀이 */
 [[64,104],[68,96],[108,96],[113,106],[74,90],[102,90]].forEach(([x,y])=>{c.fillStyle='#fff27a';c.fillRect(x,y-2,1,5);c.fillRect(x-2,y,5,1)});
 c.fillStyle='rgba(255,240,120,.55)';c.fillRect(76,100,24,18);c.fillRect(80,95,16,5);
 [[70,30,'#ff6b6b'],[108,18,'#ffd27a'],[134,36,'#8ff0c0']].forEach(([x,y,f])=>{c.fillStyle=f;[[0,-6],[4,-4],[6,0],[4,4],[0,6],[-4,4],[-6,0],[-4,-4]].forEach(([a,b])=>{c.fillRect(x+a,y+b,2,2);c.fillRect(x+a/2,y+b/2,1,1)})})
}

function celebrate(){ /* 전체 화면 축하: 불꽃놀이 · 색종이 · 점프하는 캐릭터와 펫 */
 const box=el('button');box.id='party';box.setAttribute('aria-label','올클리어 축하 닫기');
 const cv=el('canvas');cv.width=180;cv.height=360;const c=cv.getContext('2d');
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 box.append(cv,el('div','','★ ALL CLEAR ★'),el('p','','오늘 퀘스트 완료! 화면을 누르면 닫혀요'));document.body.append(box);
 const col=['#ff6b6b','#ffd27a','#8ff0c0','#8fd6e8','#f4a7b9','#c9a0ff'],bits=Array.from({length:70},(_,i)=>({x:(i*53)%180,y:-(i*29)%360,v:1+i%3*.6,f:col[i%6]}));
 const pets=team();let t=0,timer;
 const close=()=>{clearInterval(timer);box.remove()};box.onclick=close;
 const frame=()=>{t++;c.clearRect(0,0,180,360);
  [[40,70,0],[140,100,14],[90,45,28],[35,250,21],[150,270,7]].forEach(([x,y,d],i)=>{const r=(t+d)%40;if(r>28)return;c.fillStyle=col[(i+Math.floor((t+d)/40))%6];for(let a=0;a<12;a++){const q=a*Math.PI/6,R=r*1.3;c.fillRect(Math.round(x+Math.cos(q)*R),Math.round(y+Math.sin(q)*R+r*r/90),3,3);c.fillRect(Math.round(x+Math.cos(q)*R*.6),Math.round(y+Math.sin(q)*R*.6),2,2)}});
  bits.forEach((b,i)=>{b.y+=b.v*2;if(b.y>360)b.y=-6;c.fillStyle=b.f;c.fillRect(b.x+Math.round(Math.sin((t+i)/5)*3),b.y,3,(t+i)%8<4?5:2)});
  const jump=still?0:Math.round(Math.abs(Math.sin(t/4))*14);
  c.save();c.translate(66,194-jump);c.scale(3,3);drawMe(c,0,0);c.restore();
  pets.forEach((id,i)=>drawPet(c,id,[40,124,16,148][i],244-(still?0:Math.round(Math.abs(Math.sin(t/4+i+1))*10))));
 };
 if(still){t=12;frame()}else{frame();timer=setInterval(frame,60)}
 setTimeout(close,7000)
}

/* 하루 게이지: 오늘 해낸 만큼 칸이 차오른다 */
let gaugeSeen=null;
function gaugeBox(){
 const list=todays(),done=list.filter(q=>q.done),box=$('gauge');box.hidden=!list.length;if(box.hidden)return;
 const cells=el('div','cells');
 list.forEach((_,i)=>{const q=done[i],c=el('i',q?'full'+(gaugeSeen!==null&&i>=gaugeSeen?' new':''):'');if(q)c.style.background=COL[typeOf(q.k)];cells.append(c)});
 gaugeSeen=done.length;
 const pct=Math.round(done.length/list.length*100),word=pct===100?'꽉 찼다!':pct>=50?'절반 넘었어요':pct?'차오르는 중':'첫 칸을 채워 볼까요?';
 box.replaceChildren(el('b','','오늘 게이지 '+pct+'%'),el('span','sub',' · '+word),cells)
}
/* 퀘스트 하나 끝낼 때마다: 나이트 조명 + 점프. 눌러도 아래 화면이 그대로 눌린다.
   조명 색은 1초에 3번 이하로만 바꾼다(눈부심·광과민 배려). */
const YELL=['나이스!','해냈다!','오예!','찢었다!','멋짐 폭발!','이게 바로 나!'];
function party(q){
 const old=$('flash');if(old)old.remove();
 const cv=el('canvas');cv.id='flash';const W=Math.max(146,Math.round(320*innerWidth/innerHeight)),M=W/2;cv.width=W;cv.height=320;cv.setAttribute('aria-hidden','true');document.body.append(cv);
 const c=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)').matches,
  BG=['rgba(120,40,190,.78)','rgba(20,110,200,.78)','rgba(200,40,120,.78)','rgba(20,140,120,.78)'],col=['#ff6b6b','#ffd27a','#8ff0c0','#8fd6e8','#f4a7b9','#c9a0ff'],
  list=todays(),done=list.filter(x=>x.done).length,yell=YELL[Math.floor(Math.random()*YELL.length)],pet=team()[0],start=Math.floor(Math.random()*4);
 let t=0,timer;
 const frame=()=>{const beat=Math.floor(t/6);c.clearRect(0,0,W,320);c.fillStyle=BG[(start+beat)%4];c.fillRect(0,0,W,320);
  // 천장에서 쏘는 조명
  [W*.1,M,W*.9].forEach((x,i)=>{c.fillStyle=col[(beat+i*2)%6];c.globalAlpha=.35;c.beginPath();c.moveTo(x,0);const sway=Math.sin(t/7+i*2)*55;c.lineTo(x+sway-26,320);c.lineTo(x+sway+26,320);c.fill();c.globalAlpha=1});
  for(let i=0;i<50;i++){c.fillStyle=col[i%6];c.fillRect((i*47+Math.round(Math.sin((t+i)/4)*4))%W,(i*61+t*(3+i%3))%320,3,(t+i)%6<3?5:2)}
  const jump=still?0:Math.round(Math.abs(Math.sin(t/2.6))*22);
  c.save();c.translate(M-32,150-jump);c.scale(4,4);drawMe(c,0,0);c.restore();
  if(pet)drawPet(c,pet,M+36,218-(still?0:Math.round(Math.abs(Math.sin(t/2.6+1.5))*14)),0);
  c.textAlign='center';c.lineWidth=4;c.strokeStyle='#10142a';
  const text=(s2,y,size,f)=>{c.font='700 '+size+'px G,monospace';c.strokeText(s2,M,y);c.fillStyle=f;c.fillText(s2,M,y)};
  text(yell,70,22,'#ffe27a');text(statName(q.k)+' +'+xp(q),98,16,'#fff');
  const w=Math.min(20,Math.floor(140/list.length)),x0=M-w*list.length/2;
  for(let i=0;i<list.length;i++){c.fillStyle='#10142a';c.fillRect(x0+i*w,254,w-2,16);const lit=i<done-1||(i===done-1&&(t>6||still));c.fillStyle=lit?col[(i+1)%6]:'#ffffff55';c.fillRect(x0+i*w+2,256,w-6,12)}
  text('오늘 '+done+' / '+list.length,290,14,'#fff');t++};
 if(still){t=12;frame()}else{frame();timer=setInterval(frame,60)}
 setTimeout(()=>{clearInterval(timer);cv.remove()},1600)
}

/* 내 스탯: 2~8개, 각 스탯은 4계열(b 힘·m 지능·c 민첩·h 매력) 중 하나 */
const statDef=id=>s.defs.find(d=>d.id===id)||s.defs[0];
const typeOf=id=>statDef(id).t;
const statName=id=>statDef(id).n;
const typeSum=t=>s.defs.filter(d=>d.t===t).reduce((a,d)=>a+(s.stats[d.id]||0),0);
const has=t=>s.defs.some(d=>d.t===t);
const score=t=>has(t)?typeSum(t):total(); /* 빈 계열은 전체 점수 */
const minScore=()=>Math.min(...Object.keys(S).map(score));
const typeLabel=t=>s.defs.filter(d=>d.t===t).map(d=>d.n).join('+')||'총점';
function fillStats(){$('stat').replaceChildren(...s.defs.map(d=>{const o=el('option','',d.n);o.value=d.id;return o}))}
let draft=null;
const STAT_EX=[['운동','b'],['공부','m'],['자기계발','m'],['재테크','m'],['피부관리','c'],['건강','c'],['집안일','h'],['취미','h']];
function statPanel(){
 const box=$('statset');box.hidden=!draft;if(!draft)return;
 const rows=draft.map((d,i)=>{const r=el('div','srow'),n=el('input'),t=el('select'),x=el('button','del','✕'),m=el('button','emo');
  m.setAttribute('aria-label','스탯 '+(i+1)+' 아이콘 바꾸기');m.append(pix(iconKey(d)));m.onclick=()=>{picking=picking===i?-1:i;statPanel()};
  n.value=d.n;n.maxLength=6;n.placeholder='이름';n.setAttribute('aria-label','스탯 '+(i+1)+' 이름');n.oninput=()=>d.n=n.value;
  t.setAttribute('aria-label','스탯 '+(i+1)+' 계열');Object.entries(S).forEach(([k,v])=>{const o=el('option','',v+' · '+PETS.filter(p=>p.k===k)[0].n.replace('크레스티드 ',''));o.value=k;t.append(o)});t.value=d.t;t.onchange=()=>d.t=t.value;
  x.setAttribute('aria-label','스탯 '+(i+1)+' 삭제');x.disabled=draft.length<=2;x.onclick=()=>{draft.splice(i,1);picking=-1;statPanel()};r.append(m,n,t,x);if(picking!==i)return r;
  const grid=el('div','icons');Object.keys(PIX).forEach(k=>{const b=el('button',k===iconKey(d)?'on':'');b.setAttribute('aria-label',k);b.append(pix(k));b.onclick=()=>{d.i=k;picking=-1;statPanel()};grid.append(b)});
  const wrap=el('div');wrap.append(r,grid);return wrap});
 const add=el('button','chip','+ 스탯 추가'),ok=el('button','pri','저장'),no=el('button','chip','취소');
 add.hidden=draft.length>=8;add.onclick=()=>{draft.push({id:'x'+Date.now(),n:'',t:'b'});statPanel()};
 no.onclick=()=>{draft=null;statPanel()};ok.onclick=saveStats;
 const ex=el('div');ex.append(el('div','sub','예시 · 누르면 추가돼요'),...STAT_EX.filter(([n])=>!draft.some(d=>d.n.trim()===n)).map(([n,t])=>{const b=el('button','chip','+ '+n+' ('+S[t]+')');b.onclick=()=>{if(draft.length>=8)return;draft.push({id:'x'+Date.now(),n,t});statPanel()};return b}));ex.hidden=draft.length>=8;
 const foot=el('div');foot.style.cssText='display:flex;gap:6px;flex-wrap:wrap;align-items:center';foot.append(add,no,ok);
 box.replaceChildren(el('b','','스탯 설정 (2~8개)'),el('div','sub','계열에 따라 펫과 스토리가 정해져요. 삭제한 스탯의 점수와 퀘스트는 같은 계열(없으면 첫 번째)로 옮겨져요.'),el('div','sub','힘: 운동 · 지능: 공부·자기계발 · 관리: 피부·건강 · 생활: 집안일'),...rows,ex,foot)
}
function saveStats(){
 if(draft.some(d=>!d.n.trim())){popup('bang','이름이 비었어요','스탯 이름을 모두 적어 주세요.');return}
 const keep=new Set(draft.map(d=>d.id)),gone=s.defs.filter(d=>!keep.has(d.id));
 const apply=()=>{gone.forEach(g=>{const to=(draft.find(d=>d.t===g.t)||draft[0]).id;s.stats[to]=(s.stats[to]||0)+(s.stats[g.id]||0);delete s.stats[g.id];s.quests.forEach(q=>{if(q.k===g.id)q.k=to})});
  draft.forEach(d=>{s.stats[d.id]=s.stats[d.id]||0});s.defs=draft.map(d=>({id:d.id,n:d.n.trim(),t:d.t,...(d.i?{i:d.i}:{})}));draft=null;showForm(false);statPanel();unlock();save();render()};
 if(gone.length)popup('bang','스탯 삭제',gone.map(d=>d.n).join(', ')+' 스탯을 삭제해요. 점수와 퀘스트는 남은 스탯으로 옮겨져요.',[['저장한다',apply],['취소',null]]);else apply()
}

/* 예전 기본 이름(민첩·매력)을 그대로 쓰던 기록은 새 기본 이름(관리·생활)으로 */
function migrate(x){
 if(x.v!==2){if(Array.isArray(x.defs))x.defs.forEach(d=>{if(d.id==='c'&&d.n==='민첩')d.n='관리';if(d.id==='h'&&d.n==='매력')d.n='생활'});x.v=2}
 return x
}
const HINTS=['가벼운 할 일부터 적어보세요','작은 한 걸음이면 충분해요','펫이 먹이를 기다려요','오늘의 나, 뭐 해볼까?','1분짜리 일도 퀘스트예요','하나만 해도 불꽃이 켜져요'];
let hintNo=0;

/* 스탯 픽셀 아이콘 (9x9) */
const PIX={
dumbbell:[".........",".........",".k.....k.","kxk...kxk","kxkkkkkxk","kxk...kxk",".k.....k.",".........","........."],
shoe:[".........",".........",".kk......",".krk.....",".krrkk...",".krrwrkk.",".krrrrrrk",".wwwwwwwk",".kkkkkkk."],
book:[".........","kkkk.kkkk","kbbbkbbbk","kbwwkwwbk","kbbbkbbbk","kbwwkwwbk","kbbbkbbbk","kkkkkkkkk","........."],
brain:[".........","..kk.kk..",".kPPkPPk.","kPPmkmPPk","kPmPkPmPk","kPPPkPPPk",".kPmkmPk.","..kk.kk..","........."],
sparkle:["...y.....","...y.....","..yyy....","yyyyyyy..","..yyy..y.","...y..yyy","...y...y.",".y.......","yyy......"],
bottle:["...kk....","...ee....","..kkkk...",".kcccck..",".kcwcck..",".kcwwck..",".kccccK..",".kcccck..","..kkkk..."],
pill:[".........",".....kkk.","....krrrk","...krwrrk","..kkrrrk.",".kwwkkk..","kwwwwk...","kwwwk....",".kkk....."],
house:["....k....","...krk...","..krrrk..",".krrrrrk.","krrrrrrrk",".kdddddk.",".kdbdnnk.",".kdddnnk.",".kkkkkkk."],
broom:[".......nk","......nk.",".....nk..","....nk...","..kkk....",".kddkk...","kdddddk..","kdydyk...",".k.k....."],
pan:[".........",".........",".kkkk....","kxxxxk...","kxyyxk...","kxyyxkkk.","kxxxxknnk",".kkkk....","........."],
palette:[".........","..kkkkk..",".knnnnnk.","knrnnbnnk","knnnnnnnk","kngnnkkk.","knnnnk...",".knnnk...","..kkk...."],
note:["....kkkk.","....kvvk.","....k..k.","....k..k.","....k..k.",".kkkk.kkk","kvvvk.kvk","kvvvk.kkk",".kkk....."],
coin:["..kkkkk..",".kdddddk.","kddyyyddk","kdyddddyk","kdyddddyk","kdyddddyk","kddyyyddk",".kdddddk.","..kkkkk.."],
heart:[".........",".kk...kk.","krrk.krrk","krwrkrrrk","krrrrrrrk",".krrrrrk.","..krrrk..","...krk...","....k...."],
sprout:[".........",".gg...gg.","gggg.gggg",".gggGggg.","....G....","....G....","..nnnnn..","..nnnnn..","...nnn..."],
star:["....k....","...kdk...","...kdk...","kkkdddkkk",".kdddddk.","..kdddk..",".kddkddk.",".kdk.kdk.",".kk...kk."]};
const PIX_DEF={b:'dumbbell',m:'book',c:'sparkle',h:'house'};
const PIX_NAME={'자기계발':'sprout','재테크':'coin','피부관리':'bottle','건강':'pill','집안일':'broom','취미':'palette'};
const iconKey=d=>d.i||PIX_NAME[d.n]||PIX_DEF[d.t];
function pix(key){const cv=el('canvas','pix');cv.width=cv.height=9;cv.setAttribute('aria-hidden','true');draw(cv.getContext('2d'),PIX[key].map(r=>r.replace(/K/g,'k')),0,0);return cv}
let picking=-1;
function tag(node,cls,id,text){const n=el(node,cls);n.append(pix(iconKey(statDef(id))),' '+text);return n}
