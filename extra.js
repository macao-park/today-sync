// 불꽃 · 펫 돌보기 · 주간 보스 · 달력 · 집중 타이머 · 갈림길 선택 · 자랑 카드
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
const doneToday=()=>s.quests.filter(q=>q.done).length;
const emberNeed=()=>Math.min(3,Math.max(1,s.quests.length));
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
 $('chal').replaceChildren(icon('flame',!lit),t)
}

/* 펫 */
const stage=id=>(s.fed[id]||0)>=EVO[2]?2:(s.fed[id]||0)>=EVO[1]?1:0;
function decorate(c,id,x,y){const st=stage(id);if(!st)return;
 if(st===1)draw(c,["r.r","rrr","r.r"],x+1,y-2);
 else{draw(c,["d.d.d","ddddd"],x+3,y-3);draw(c,[".d.","ddd",".d."],x+13,y-2)}}
function petIcon(id){const cv=icon(id);decorate(cv.getContext('2d'),id,Math.floor((cv.width-Math.max(...SPR[id].map(r=>r.length)))/2),Math.max(3,Math.floor((cv.height-SPR[id].length)/2)));return cv}
function openPet(p){
 const n=s.fed[p.id]||0,st=stage(p.id),food=Math.max(0,s.food);
 const state=['아기','성장','진화'][st]+(st<2?' · 다음 단계까지 '+(EVO[st+1]-n):' · 최종 단계');
 queue.push({key:p.id,title:p.n,text:p.d+'\n\n'+state+'\n친밀도 '+n+' · 남은 먹이 '+food,choices:[...(food?[['먹이 주기',()=>feed(p)]]:[]),['닫기',null]]});
 if($('modal').style.display!=='flex')next()
}
function feed(p){
 if(s.food<1)return;const before=stage(p.id);s.food--;s.fed[p.id]=(s.fed[p.id]||0)+1;
 if(stage(p.id)>before){const big=stage(p.id)===2,t=p.n+(big?' 진화!':' 성장!');logAdd(t,big?'머리에 작은 왕관이 생겼다. 선물을 물고 왔다.':'조금 자랐다. 빨간 리본이 생겼다.');popup(p.id,t,big?'머리에 작은 왕관이 생겼어요. 선물도 물고 왔네요.':'조금 자랐어요. 빨간 리본을 달았어요.');if(big)lootBox()}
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
 const i=bossIcon();if(s.won)i.style.opacity=.3;$('boss').replaceChildren(i,t)}

/* 집중 타이머 */
let ticking=0;
function focusBox(){
 const box=$('focus');
 if(!s.focus){const sel=el('select');sel.id='fstat';sel.setAttribute('aria-label','집중 스탯');Object.entries(S).forEach(([k,n])=>{const o=el('option','',n);o.value=k;sel.append(o)});
  const b=el('button','pri','시작');b.onclick=()=>{rollDay();if(s.focusDay!==s.day){s.focusDay=s.day;s.focusN=0}if(s.focusN>=4){popup('bang','오늘은 충분해요','집중 보상은 하루 4번까지예요. 좀 쉬어요.');return}s.focus={end:Date.now()+25*6e4,k:sel.value};save();render()};
  const row=el('div');row.style.cssText='display:flex;gap:6px';row.append(sel,b);box.replaceChildren(el('b','','25분 집중'),el('div','sub','끝까지 버티면 +10 XP, 먹이 1, 보스 1 데미지'),row);return}
 const t=el('b');t.id='ftime';const c=el('button','del','그만두기');c.onclick=()=>{s.focus=null;save();render()};
 box.replaceChildren(el('div','sub',S[s.focus.k]+' 집중 중 · 화면을 꺼도 시간은 흘러요'),t,c);tick()
}
function tick(){
 clearTimeout(ticking);if(!s.focus)return;const left=Math.ceil((s.focus.end-Date.now())/1000);
 if(left<=0){rollDay();const k=s.focus.k;s.focus=null;if(s.focusDay!==s.day){s.focusDay=s.day;s.focusN=0}s.focusN++;s.stats[k]+=10;s.food++;popup('book','집중 성공!',S[k]+' +10 · 먹이 +1');hit(1);unlock();save();render();return}
 const n=$('ftime');if(n)n.textContent='남은 시간 '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0');ticking=setTimeout(tick,1000)
}

/* 갈림길 선택 */
const CHOICES={
11:['66일을 시작하며, 내일의 나에게 뭐라고 할까?',[['"끝까지 해 볼게"','답이 왔다. "그 말, 기억하고 있었어요."'],['"솔직히 자신 없어"','답이 왔다. "저도 그랬어요. 그래서 여기까지 왔고요."']]],
22:['갈림길 앞이다. 동료들에게 뭐라고 할까?',[['"내가 앞장설게"','하린이 씩 웃었다. "좋아, 뒤는 내가 볼게."'],['"같이 정해 줘"','미자 할머니가 혀를 찼다. "진작 그럴 것이지."']]],
33:['일곱 번째 자리가 비어 있다. 어떻게 할까?',[['이름을 비워 둔다','도윤이 고개를 끄덕였다. "올 사람은 올 거야."'],['내 이름을 한 번 더 쓴다','세오가 말했다. "내일의 당신 자리였군요."']]],
55:['결전 전날 밤. 무엇을 할까?',[['다 같이 저녁을 먹는다','어묵 국물이 식을 때까지 아무도 일어나지 않았다.'],['혼자 시계탑을 올려다본다','잠시 뒤, 하나둘 옆에 와서 같이 올려다봤다.']]]};
function askPick(){Object.entries(CHOICES).forEach(([n,[q,opts]])=>{if(s.season.length>=n&&!s.picks[n]&&!queue.some(m=>m.title==='선택의 순간 '+n))popup('bang','선택의 순간 '+n,q,opts.map(([label,result])=>[label,()=>{s.picks[n]=label+' → '+result;queue.unshift({key:'book',title:label,text:result});save();render()}]))})}

/* 달력 · 자랑 카드 */
function calendar(){
 const first=Math.max(1,dayNo()-65),cells=[];
 for(let n=first;n<first+66;n++){const d=addDays(s.start,n-1),v=s.hist[d]||0,c=el('div','cell'+(v<0?' rest':v>=3?' hi':v>0?' lo':'')+(d===s.day?' now':''),n);c.setAttribute('aria-label','DAY '+n+(v<0?' 휴식':' 퀘스트 '+v+'개'));cells.push(c)}
 $('cal').replaceChildren(...cells);
 $('record').textContent='완료한 날 '+(s.count||0)+'일 · 보스 퇴치 '+s.kills+' · 펫 '+s.pets.length+'/10'
}
function shareCard(){
 rollDay();scene();const cv=el('canvas');cv.width=720;cv.height=860;const c=cv.getContext('2d');c.imageSmoothingEnabled=false;
 c.fillStyle='#f8f8f0';c.fillRect(0,0,720,860);c.drawImage($('map'),0,0,720,512);c.strokeStyle='#20243a';c.lineWidth=12;c.strokeRect(6,6,708,848);c.fillStyle='#20243a';c.fillRect(0,512,720,8);
 c.font='700 40px G,monospace';c.fillText($('title').textContent+'  '+$('lv').textContent,40,590);
 c.font='32px G,monospace';c.fillText('DAY '+dayNo()+' · 연속 '+s.streak+'일 · 펫 '+s.pets.length,40,646);
 Object.entries(S).forEach(([k,n],i)=>{const y=690+i*36;c.fillStyle='#20243a';c.font='28px G,monospace';c.fillText(n+' '+s.stats[k],40,y+20);c.fillStyle='#d5d5c8';c.fillRect(200,y,470,22);c.fillStyle=COL[k];c.fillRect(200,y,Math.min(470,s.stats[k]*4.7),22)});
 const url=cv.toDataURL('image/png'),img=$('cardimg');img.src=url;$('cardbox').hidden=false;
 const bin=atob(url.split(',')[1]),buf=Uint8Array.from(bin,ch=>ch.charCodeAt(0));
 let file=null;try{file=new File([buf],'today-sync.png',{type:'image/png'})}catch(e){}
 const can=file&&navigator.canShare&&navigator.canShare({files:[file]});
 $('cardgo').hidden=!can;$('cardgo').onclick=()=>navigator.share({files:[file]}).catch(()=>{});
 img.scrollIntoView({block:'center'})
}
