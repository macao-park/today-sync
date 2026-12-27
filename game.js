const S={b:'힘',m:'지능',c:'민첩',h:'매력'};
const COL={b:'#d9534f',m:'#4b6fb0',c:'#d99a2b',h:'#b5649a'};
const C={k:'#20243a',h:'#7a4a32',H:'#b9774c',s:'#ffd9bb',w:'#ffffff',p:'#f59a94',m:'#c0504d',j:'#2f3a66',b:'#4b6fb0',o:'#e8e8f0',y:'#f2a541',Y:'#ffd27a',x:'#8d8d86',g:'#5cb85c',G:'#2f7d3f',r:'#d9534f',c:'#6fd6e8',n:'#8a5a3a',e:'#c9c9d6',d:'#f2d36b',v:'#9b6fd0',P:'#f4a7b9'};
const ME=["....kkkkkkkk....","..kkhhhhhhhhkk..",".khhhhHHHhhhhhk.",".khhHHhhhhhhhhk.","khhhhhhhhhhhhhhk","khhhsssshhsshhhk","khhsssssssssshhk","khhsswkssswkshhk","khhsskkssskkshhk","khhspsssssspshhk","khhhsssmmssshhhk","khhkkssssssskhhk","khhk.kjwwjk.khhk",".kk.kjjwwjjk.kk.","...ksjjwwjjsk...","...ksjjjjjjsk...","....kbbbbbbk....","....kbbkkbbk....","....kbbk.kbbk...","....kooo.kooo..."];
const SPR={
gecko:["..y.y.............",".yyyyy............","yYwkYyy...........","yYkkYYyy..........","yYYYYYyyy.........",".kkyYYYYyyyy......","....yYYYYYYyyy....","....y.yYYy.yyyy...","...yy.yy.yy..yyy..","..y..........yy.y.","...........y.yy...","............yy...."],
parrot:["......rrr.....",".....ggggg....","....ggwkggg...","..dddgkkggg...",".dd.dgggggg...","....ggggGGGg..","....gggGGGGg..","....ggGGGGG...",".....gggGGG...",".nnnnndnndnnn.","........bbb...",".........bb..."],
turtle:["................","......GGGGG.....","....GGgGGGgG....","...GgGGGgGGGG...","ggGGGGgGGGgGGG..","gwkGGgGGGgGGGG..","ggkGdddddddddd..",".gg.dddddddddd..","....gg....gg...."],
cat:["..n.......n...","..nn.....nn...","..nPnnnnnPn...","..nnnnnnnnn...","..nwknnnwkn...","..nkknnnkkn...","..nnnwPwnnn...","...nnwwwnn..n.","....nnnnn...n.","...nnwwwnn..n.","...nnwwwnnnn..","...ww...ww...."],
shrimp:["......k.......","....kk.kkk....","..ccccccccc...",".ccccPPPccc...",".cccPwkPPPcc..",".ccPPkkcccPc..",".ccPPccccccc..",".cccPPPcwccc..",".ccccPcPPccc..","..ccccccccc..."],
g_b:["...nnn......","...nnn......","...ndn......","...nnn......","...nnnnn....","...nnnnnnnn.","...kkkkkkkk.","..c..c..c..."],
g_m:["............",".kkkk..kkkk.","kcwckkkkcwck","kccck..kccck",".kkk....kkk."],
g_c:["........ee..",".......ee..e",".......eeeee","......eee...",".....eee....","....eee.....","eeeeee......","e..ee.......","..ee........"],
g_h:["........k...",".......k....",".rrrrrrrrrr.",".rkkkrrwwwr.",".rkekrrrrrr.",".rkkkrrwwwr.",".rrrrrrrrrr."],
map:["nnnnnnnnnnnn","ndddddddddgn","ndgdddkdddgn","nddkddddrdrn","ndddkdkddrdn","ndddddddrdrn","ncccdddddddn","nnnnnnnnnnnn"],
crown:["............",".d...dd...d.",".dd.dddd.dd.",".dddddddddd.",".ddrddcddrd.",".dddddddddd."],
egg:["....dddd....","...dwddddd..","..dwddvdddd.","..ddddddddd.",".dvddddddvdd",".dddddvddddd","..ddddddddd.","...ddddddd.."],
i0:["......rr....","....PPPPP...","...PPwkPP...","..PPP..k....","..PP........","..PPP...P...","...PPPPP...."],
i1:["...rrrr.....","...wwww.....","...rrrr.....","...wwww.....","...wwwwww...","...rrrrrrr..","....rrrrr..."],
i2:["....kkkk....","....kkkk....","....kkkk....","....rrrr....","..kkkkkkkk.."],
i3:["..eeee......",".eewwee.....",".eeeeee.....","..eeee......","....ee......",".....ee.....","......ee....",".......ee..."],
i4:[".....ww.....","....wwww....","...wwwwww...","..wwwrrwww..",".wwwwwwwwww.",".wwkkkkkkww.",".wwkkkkkkww."],
i5:[".....k......",".....k......","...ecwec....","..cewecew...","..ecwecec...","..wecewce...","...ecwec...."],
i6:["....ee......","..gggggg....","..gwggdg....","..gggddg....","..ggddgg....","..gggdgg....","..gggggg...."],
i7:["............","..nnnnn...n.",".nnYnnnn.nn.","nkYYnnnnnnn.",".nnnnnnn.nn.","..nnnnn...n."],
i8:["............","dddddddddddd","dwwwwdkddddd","d.kkk.kddddd","dwwwwdkddddd","dddddddddddd"],
i9:["....gg......","..g.gg.g....","..gggggg....","....gg......","..nnnnnn....","..nkwnkn....","...nnnn....."],
chest:["..kkkkkkkk..",".knnnnnnnnk.","knnnnnnnnnnk","kddddddddddk","knnnnkkknnnk","knnnnkdknnnk","knnnnkkknnnk","kkkkkkkkkkkk"],
bang:["....kkkk....","...kddddk...","...kdkkdk...","...kdkkdk...","...kddddk...","...kdkkdk...","...kddddk...","....kkkk...."],
book:["..kkkkkkkk..",".krrrrrrrrk.",".krdddddrrk.",".krrrrrrrrk.",".krdddrrrrk.",".krrrrrrrrk.",".kwwwwwwwwk.","..kkkkkkkk.."]};
const NPCPAL={b:{h:'#20243a',H:'#4a4f6a',j:'#f2a541',b:'#333a52'},m:{h:'#5a5a66',H:'#8a8a96',j:'#e8e8f0',b:'#3b3b4a'},c:{h:'#cfcfd8',H:'#ffffff',j:'#9b6fd0',b:'#6a5a78'},h:{h:'#8fd6e8',H:'#d8f6ff',s:'#eef1f5',p:'#a9d8e8',j:'#f8f8f0',b:'#6a7bb5'}};
const PETS=[
{id:'gecko',n:'크레스티드 게코',k:'b',hint:'힘 30',d:'벽을 타고 숨은 통로를 찾는다. 눈은 혀로 닦는다.'},
{id:'parrot',n:'앵무새',k:'m',hint:'지능 30',d:'사라진 통신 음성을 흉내 낸다. 가끔 내 혼잣말도.'},
{id:'turtle',n:'거북이',k:'c',hint:'민첩 30',d:'등껍질에 부품을 보관한다. 꺼내는 데 오래 걸린다.'},
{id:'cat',n:'고양이',k:'h',hint:'매력 30',d:'사람의 감정을 감지한다. 모른 척도 잘한다.'},
{id:'shrimp',n:'애완 새우',k:null,hint:'7일 연속',d:'빛나는 수조에서 오염된 데이터를 정화한다.'}];
const TREAS=[
{id:'g_b',n:'중력 부츠',hint:'힘 50',ok:s=>s.stats.b>=50},{id:'g_m',n:'해독 안경',hint:'지능 50',ok:s=>s.stats.m>=50},
{id:'g_c',n:'만능 렌치',hint:'민첩 50',ok:s=>s.stats.c>=50},{id:'g_h',n:'마음 수신기',hint:'매력 50',ok:s=>s.stats.h>=50},
{id:'map',n:'히든 지도',hint:'모든 스탯 30',ok:s=>Math.min(...Object.values(s.stats))>=30},
{id:'crown',n:'리셋의 왕관',hint:'66일 달성',ok:s=>s.count>=66},{id:'egg',n:'전설 펫 알',hint:'30일 연속',ok:s=>s.streak>=30}];
const ITEMS=['반중력 새우 간식','한 짝뿐인 미래 양말','게코용 초소형 모자','살짝 휜 전설의 숟가락','2041년산 삼각김밥','거북이용 미러볼','절대 안 닳는 척하는 배터리','말 없는 로봇 붕어빵','공중버스 1회 탑승권','밤에만 인사하는 화분'];
const EVENTS=[
{t:'전동의자를 탄 미자 할머니가 지나간다. "버스정류장까지 가나? 뒤에 잡아라!"',c:[['냉큼 매달린다','의자가 부스터를 켰다. 정류장을 세 개 지나쳤지만 할머니는 아주 즐거워 보인다.'],['옆에서 같이 뛴다','할머니가 속도를 올렸다. 졌다. 완벽하게 졌다.']]},
{t:'어묵 노점의 로봇이 국물 맛을 봐 달라고 한다. 자기는 혀가 없다고.',c:[['진지하게 평가한다','"0.3% 더 시원하게"라고 했더니 로봇 눈에 김이 서렸다.'],['무조건 맛있다고 한다','"거짓말 탐지기는 있습니다." 그래도 한 꼬치 줬다.']]},
{t:'비둘기 한 마리가 와이파이 안테나를 달고 따라온다.',c:[['비밀번호를 묻는다','비둘기가 "구구구구" 여덟 자리를 알려줬다.'],['모른 척한다','비둘기도 모른 척했다. 그런데 같은 버스를 탔다.']]},
{t:'엘리베이터 AI가 노래 한 소절을 해야 문을 열겠다고 한다.',c:[['열창한다','AI가 앙코르를 요청했다. 문은 더 늦게 열렸다.'],['계단으로 간다','등 뒤에서 AI의 서운한 한숨 소리가 들렸다.']]},
{t:'스케이트보드를 탄 강아지가 택배 상자를 흘리고 간다.',c:[['쫓아가서 돌려준다','강아지가 명함을 줬다. 직함은 "배송 이사".'],['문 앞에 잘 둔다','5분 뒤 강아지가 별점 다섯 개를 남기고 갔다.']]}];
const NPC={b:['하린','폐쇄 구역을 훤히 아는 배달 라이더 하린이 말했다. "그 단말기, 지하 선로에서도 신호가 잡히던데. 태워 줄까?"'],m:['도윤','도서관 구석의 남자 도윤은 단말기를 보자 얼굴이 굳었다. "그거, 내가 폐기했던 건데."'],c:['미자 할머니','수리점의 미자 할머니가 단말기를 두 번 두드리자 꺼진 화면이 살아났다. "기계는 말로 안 하면 손으로 하는 기라."'],h:['세오','비 오는 정류장에서 만난 안드로이드 세오가 물었다. "내가 누구를 기다렸는지 같이 기억해 줄래?"']};
const ROUTE={b:['레인저','폐쇄된 해저터널 입구가 열렸다. 게코가 먼저 벽을 타고 내려간다. 도시가 숨긴 첫 번째 층이다.','터널 끝에는 잠든 해상도시가 있었다. 첫 발을 딛자 40년 만에 불이 켜졌다.'],m:['아크 해커','단말기 로그의 마지막 작성자는 미래의 나였다. 날짜는 내일이다.','암호가 풀렸다. 단말기는 지치지 말라고 내가 나에게 보낸 것이었다.'],c:['기계공학사','멈춘 도시 시계탑의 도면이 단말기에 떴다. 빠진 부품은 정확히 일곱 개.','시계탑이 다시 울렸다. 사람들이 처음으로 같은 시간에 고개를 들었다.'],h:['소환사','도시 관리 AI가 파업을 선언했다. 이유는 "아무도 고맙다고 안 해서".','광장 스크린에 인사가 가득 찼다. AI는 조금 울먹이며 복귀했다.']};
const EPI={
b:[['계단의 기록','22층까지 걸어 올라갔다. 옥상 문틈에 누가 남긴 쪽지. "여기까지 온 사람, 바다를 봐."'],['새벽 배달','하린의 뒷자리에서 잠든 도시를 가로질렀다. 가로등이 우리를 따라 하나씩 켜졌다.'],['게코의 지름길','벽을 타는 길은 나에게 지름길이 아니었다. 게코는 이해하지 못하는 눈치였다.'],['낡은 운동화','단말기가 내 걸음 수를 세다가 말했다. "어제의 당신보다 멀리 왔습니다."'],['방파제','파도 소리에 섞여 신호음이 들렸다. 세 번 짧게, 한 번 길게.'],['붕어빵 추격전','로봇 붕어빵이 굴러갔다. 전력 질주한 끝에 잡았는데 고맙다는 말은 없었다.']],
m:[['지워진 페이지','도서관의 책 한 권이 37쪽만 비어 있었다. 단말기를 대자 글자가 떠올랐다.'],['앵무새의 증언','앵무새가 낯선 목소리로 말했다. "3번 부두, 자정." 그러고는 간식을 요구했다.'],['주석의 주석','누군가 책 여백에 내 글씨체로 메모를 남겼다. 나는 이 책을 처음 편다.'],['폐기된 논문','도윤의 서랍에서 제목 없는 원고가 나왔다. 첫 문장은 "내일은 설계할 수 있다".'],['밤의 열람실','불이 꺼진 뒤에도 책 넘기는 소리가 났다. 안내 로봇이 몰래 읽고 있었다.'],['암호 한 글자','하루 종일 붙든 암호에서 한 글자가 풀렸다. 그 글자는 "나"였다.']],
c:[['고장 난 자판기','두드리는 순서를 바꾸자 자판기가 동전 대신 지도 조각을 뱉었다.'],['거북이의 서랍','거북이가 등껍질에서 나사 하나를 꺼냈다. 정확히 필요했던 크기였다. 사십 분 걸렸다.'],['정리의 마법','책상을 치우자 잃어버린 줄 알았던 내일의 계획이 나왔다.'],['수리점의 오후','할머니는 납땜하며 말했다. "급한 것부터 말고, 손에 잡히는 것부터."'],['신호등 조율','어긋난 신호등 타이밍을 맞췄다. 버스 기사님이 모자를 살짝 들어 보였다.'],['밀린 편지함','배달 로봇 속에 3년 묵은 편지가 끼어 있었다. 오늘 제자리를 찾았다.']],
h:[['모르는 안부','"잘 지내?" 한 줄을 보냈다. 도시 어딘가의 가로등 하나가 분홍색으로 바뀌었다.'],['세오의 질문','"웃는 건 언제 배워?" 세오가 물었다. 대답 대신 같이 웃어 보았다.'],['고양이의 판정','고양이가 내 무릎에 올라왔다. 단말기에 "합격"이 떴다.'],['우산 하나','비를 맞던 안내 로봇에게 우산을 씌웠다. 다음 날 내 앞에만 길 안내가 떴다.'],['거울 앞','머리를 빗고 나왔더니 자동문이 평소보다 빨리 열렸다. 기분 탓일 것이다.'],['늦은 저녁','어묵 국물을 사이에 두고 긴 이야기를 들었다. 로봇도 외로운 날이 있다고 했다.']]};
const josa=w=>w+((w.charCodeAt(w.length-1)-0xAC00)%28?'을':'를');
const KEY='sync-game-v1';
const today=()=>new Date().toLocaleDateString('sv-SE');
const fresh=()=>({updated:0,day:today(),start:today(),stats:{b:0,m:0,c:0,h:0},quests:[{id:1,n:'물 한 잔 마시기',k:'b',rep:true},{id:2,n:'책 10쪽 읽기',k:'m',rep:true},{id:3,n:'책상 정리하기',k:'c',rep:false},{id:4,n:'고마운 사람에게 연락하기',k:'h',rep:false}],streak:0,last:'',count:0,pets:[],treas:[],items:{},npc:[],seen:[],route:'',end:'',log:[]});
let s=fresh(),queue=[];
try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&x.stats)s=Object.assign(fresh(),x,{start:x.start||x.day})}catch(e){}
const $=id=>document.getElementById(id);
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
const xp=q=>q.d||10;
const total=()=>Object.values(s.stats).reduce((a,b)=>a+b,0);
const level=()=>1+Math.floor(total()/40);
const rank=L=>L>=20?'S':L>=15?'A':L>=10?'B':L>=5?'C':L>=3?'D':'E';
const top1=()=>Object.keys(S).sort((a,b)=>s.stats[b]-s.stats[a])[0];
const dayNo=()=>Math.max(1,Math.round((Date.parse(today())-Date.parse(s.start))/864e5)+1);
function save(){s.updated=Date.now();try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
function draw(c,rows,x,y,pal,flat){rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch!=='.'){c.fillStyle=flat||(pal&&pal[ch])||C[ch];c.fillRect(x+i,y+j,1,1)}}))}
function icon(key,locked){const cv=el('canvas');let rows,pal;if(key.startsWith('npc_')){rows=ME;pal=NPCPAL[key.slice(4)]}else rows=SPR[key];
 const w=Math.max(...rows.map(r=>r.length)),size=key.startsWith('npc_')?20:Math.max(w,rows.length);cv.width=cv.height=size;
 draw(cv.getContext('2d'),rows,Math.floor((size-w)/2),Math.floor((size-rows.length)/2),pal,locked?'#8d8d86':null);return cv}
function popup(key,title,text,choices,art){queue.push({key,title,text,choices,art});if($('modal').style.display!=='flex')next()}
function next(){const m=queue.shift();if(!m){$('modal').style.display='none';return}
 const b=$('dlg');b.className=m.art?'term':'box';b.replaceChildren();
 if(m.art){const p=el('pre','art');b.append(p);const lines=m.art.split('\n');let i=0;const step=()=>{if(i<lines.length&&p.isConnected!==false){p.textContent+=lines[i++]+'\n';setTimeout(step,110)}};step()}
 if(m.key)b.append(icon(m.key));
 b.append(el('h3','',m.title),el('p','',m.text));
 (m.choices||[['확인',null]]).forEach(([label,fn])=>{const x=el('button','',label);x.onclick=()=>{if(fn)fn();next()};b.append(x)});
 $('modal').style.display='flex'}
function logAdd(title,text){s.log.push({day:dayNo(),title,text})}
function episode(k){const used=s.log.map(e=>e.title);let pool=EPI[k].filter(e=>!used.includes(e[0]));if(!pool.length)pool=Object.values(EPI).flat().filter(e=>!used.includes(e[0]));if(!pool.length)return;const [t,x]=pool[Math.floor(Math.random()*pool.length)];logAdd(t,x);popup('book','DAY '+dayNo()+' · '+t,x)}
function unlock(){
 PETS.forEach(p=>{const ok=p.k?s.stats[p.k]>=30:s.streak>=7;if(ok&&!s.pets.includes(p.id)){s.pets.push(p.id);logAdd(p.n+'와의 첫 만남',p.d);popup(p.id,'새 가족: '+p.n,p.d,null,'> NEW SIGNAL_\n  *  .  *  .  *\n .  (  ?  )  .\n  *  .  *  .  *\n> 생명체 감지!')}});
 Object.keys(NPC).forEach(k=>{if(s.stats[k]>=20&&!s.npc.includes(k)){s.npc.push(k);logAdd(josa(NPC[k][0])+' 만났다',NPC[k][1]);popup('npc_'+k,NPC[k][0]+' 등장!',NPC[k][1])}});
 TREAS.forEach(t=>{if(t.ok(s)&&!s.treas.includes(t.id)){s.treas.push(t.id);popup(t.id,'보물 발견!',josa(t.n)+' 손에 넣었다.')}});
 if(level()>=10&&!s.route){s.route=top1();popup('bang','루트 분기: '+ROUTE[s.route][0],ROUTE[s.route][1])}
 if(level()>=20&&!s.end){const v=Object.values(s.stats);s.end=Math.min(...v)>=Math.max(...v)*.7?'x':s.route;popup('book','결말에 도달했다','스토리집에서 확인하세요.')}
}
function lootBox(){popup('chest','랜덤 상자 도착!','무엇이 들어 있을까?',[['열어본다',()=>{const i=Math.floor(Math.random()*ITEMS.length);s.items[i]=(s.items[i]||0)+1;queue.unshift({key:'i'+i,title:s.items[i]>1?'또 나왔다!':'새 수집품!',text:ITEMS[i]});save();render()}]],'    ______\n   /_____/|\n  |  ??  | |\n  |______|/\n> 상자를 감지했다')}
function randomEvent(){const ev=EVENTS[Math.floor(Math.random()*EVENTS.length)];popup('bang','돌발 상황!',ev.t,ev.c.map(([label,result])=>[label,()=>{queue.unshift({key:'bang',title:label,text:result});if(!s.log.some(e=>e.text.endsWith(result)))logAdd('돌발: '+label,ev.t+' → '+result);save();render()}]))}
function rollDay(){const d=today();if(s.day===d)return false;s.quests=s.quests.filter(q=>q.rep||!q.done);s.quests.forEach(q=>{q.done=false;q.rolled=false});s.day=d;popup('bang','DAY '+dayNo(),'새로운 하루가 동기화되었습니다.');return true}
function toggle(q){
 if(rollDay()){save();render();return}
 q.done=!q.done;s.stats[q.k]=Math.max(0,s.stats[q.k]+(q.done?xp(q):-xp(q)));
 if(q.done){
  if(s.last!==s.day){const y=new Date();y.setDate(y.getDate()-1);s.streak=s.last===y.toLocaleDateString('sv-SE')?s.streak+1:1;s.last=s.day;s.count=(s.count||0)+1;episode(q.k)}
  unlock();
  if(!q.rolled){q.rolled=true;const r=Math.random();if(r<.25)lootBox();else if(r<.45)randomEvent()}
  if(s.quests.length>=3&&s.quests.every(x=>x.done)&&s.allDone!==s.day){s.allDone=s.day;popup('crown','일일 퀘스트 올 클리어!','보너스 상자를 드려요.');lootBox()}
 }
 save();render()
}
function scene(){
 const m=$('map').getContext('2d'),R=(x,y,w,h,f)=>{m.fillStyle=f;m.fillRect(x,y,w,h)},hr=new Date().getHours(),night=hr<6||hr>=18,L=level();
 R(0,0,180,46,night?'#2b2d5c':'#9fd8f5');R(0,46,180,22,night?'#2a4a80':'#4a90d0');
 if(night){R(150,8,10,10,'#ffe7b0');for(let i=0;i<22;i++)R((i*41)%176,(i*17)%34,1,1,'#fff')}else[[14,12,30],[116,22,38],[70,8,22]].forEach(([x,y,w])=>{R(x,y,w,6,'#fff');R(x+6,y-3,w-14,3,'#fff')});
 [34,142].forEach(x=>R(x,20,4,32,'#5b6488'));R(0,42,180,2,'#5b6488');
 for(let x=0;x<180;x+=2){const d=Math.min(Math.abs(x-35),Math.abs(x-143));const t=x>35&&x<143?20+19*Math.sin((x-35)/108*Math.PI):20+Math.min(20,d*.6);R(x,Math.round(t),2,1,'#5b6488')}
 for(let i=0;i<20;i++)R((i*47)%176,52+(i*11)%14,6,1,'#bfe3ff');
 R(0,68,180,4,'#f2dfa0');R(0,72,180,56,'#78c850');for(let i=0;i<50;i++){const x=(i*37)%178,y=75+(i*53)%50;R(x,y,1,3,'#4e9a3a');R(x+2,y+1,1,2,'#4e9a3a')}
 R(56,72,68,56,'#e6c98a');for(let i=0;i<18;i++)R(58+(i*29)%64,76+(i*17)%48,2,1,'#c9a564');
 R(6,80,34,24,'#fff4dc');R(3,70,40,12,'#d9534f');R(9,66,28,4,'#d9534f');R(19,90,9,14,'#7a4a32');R(9,86,7,7,'#6fb7e8');R(30,86,7,7,'#6fb7e8');
 R(160,94,5,8,'#7a4a32');R(153,82,19,14,'#2f7d3f');R(157,77,11,6,'#2f7d3f');R(157,82,6,4,'#5cb85c');
 R(78,116,20,3,'rgba(0,0,0,.22)');
 if(L>=10){const c=COL[s.route]||'#d9534f';R(82,110,12,4,c);R(80,113,16,4,c);R(79,116,18,2,c)}
 draw(m,ME,80,98);
 if(L>=5){R(83,99,10,2,'#6fd6e8');R(82,100,2,3,'#6fd6e8')}
 if(L>=20){R(83,93,10,1,'#ffd27a');R(81,94,2,2,'#ffd27a');R(93,94,2,2,'#ffd27a');R(83,96,10,1,'#ffd27a')}
 const pos={gecko:[104,108],cat:[44,107],parrot:[104,78],turtle:[126,112],shrimp:[20,111]};
 s.pets.forEach(id=>draw(m,SPR[id],...pos[id]));
 R(3,3,50,15,'#20243a');R(4,4,48,13,'#f8f8f0');m.fillStyle='#20243a';m.font='9px G,monospace';m.fillText('DAY '+dayNo(),8,14);
}
function tile(key,name,desc,locked,onclick){const t=el(onclick?'button':'div','tile'+(locked?' lock':''));if(key)t.append(icon(key,locked));t.append(el('div','',name),el('div','sub',desc));if(onclick)t.onclick=onclick;return t}
function render(){
 const L=level();
 $('title').textContent=s.route&&L>=10?ROUTE[s.route][0]:L>=5?'각성자':'초보 모험가';
 $('lv').textContent='Lv.'+L+' '+rank(L)+'랭크';
 $('xp').style.width=(total()%40)/40*100+'%';$('xpt').textContent='NEXT '+(40-total()%40)+' XP';
 $('stats').replaceChildren(...Object.entries(S).map(([k,n])=>{const d=el('div','st',n),b=el('div','bar'),f=el('i');f.style.width=Math.min(100,s.stats[k])+'%';f.style.background=COL[k];b.append(f);d.append(el('b','',s.stats[k]),b);return d}));
 $('chal').textContent='66일 챌린지 '+Math.min(66,s.count||0)+'/66 · 연속 '+s.streak+'일';
 const rows=s.quests.map(q=>{const r=el('div','q'+(q.done?' done':'')),p=el('button','pick'),x=el('button','del','✕');p.setAttribute('aria-pressed',!!q.done);x.setAttribute('aria-label',q.n+' 삭제');p.append(el('span','cur',q.done?'★':'▶'),el('span','t',q.n+(q.rep?' ↻':'')),el('span','sub',S[q.k]+'+'+xp(q)));p.onclick=()=>toggle(q);x.onclick=()=>popup('bang','퀘스트 삭제',q.n,[['삭제한다',()=>{s.quests=s.quests.filter(a=>a.id!==q.id);save();render()}],['취소',null]]);r.append(p,x);return r});
 $('quests').replaceChildren(...(rows.length?rows:[el('div','sub','퀘스트를 추가해 보세요.')]));
 const asleep=s.last&&(Date.parse(today())-Date.parse(s.last))/864e5>=2;
 $('pets').replaceChildren(...PETS.map((p,i)=>{const no='No.00'+(i+1)+' ';if(!s.pets.includes(p.id))return tile(p.id,no+'???',p.hint,true);const evo=p.k?s.stats[p.k]>=100:s.streak>=21;return tile(p.id,no+p.n,asleep?'Zz 자는 중':evo?'★ 진화':'동행 중',false,()=>popup(p.id,p.n,asleep?'쿨쿨… 퀘스트로 깨워 주세요.':p.d))}));
 $('treas').replaceChildren(...TREAS.map(t=>s.treas.includes(t.id)?tile(t.id,t.n,'획득'):tile(t.id,'???',t.hint,true)));
 $('items').replaceChildren(...ITEMS.map((n,i)=>s.items[i]?tile('i'+i,n,'×'+s.items[i]):tile('i'+i,'???','랜덤 상자',true)));
 const ch=[['프롤로그: 낡은 단말기',1,'2041년 부산. 택배함에 보낸 사람 없는 단말기가 들어 있었다. 화면에는 한 줄. "오늘을 해내면, 내일이 열립니다."'],['1장: 첫 신호',3,'단말기가 바다 쪽을 가리키며 깜빡인다. 수평선에 지도에 없는 불빛이 하나 떠 있다.'],['2장: 동기화',5,'거울 속 화면에 내 능력치가 떠올랐다. 이 도시에서 나만 보이는 글씨가 늘어난다.'],['3장: 갈림길',10,s.route?ROUTE[s.route][1]:''],['결말',20,s.end==='x'?'[히든] 네 개의 빛이 동시에 켜졌다. "어느 하나가 아니라 당신의 하루 전체가 열쇠였어요."':s.end?ROUTE[s.end][2]:'']];
 const open=new Set([...$('story').querySelectorAll('details[open]')].map(d=>d.dataset.k));
 const entry=(k,title,text)=>{const d=el('details');d.dataset.k=k;d.open=open.has(k);d.append(el('summary','',title),el('p','',text));return d};
 const main=el('div','term');main.append(el('div','','> MAIN STORY_'),...ch.map(([t,need,x],i)=>L>=need?entry('m'+i,t,x):el('div','sub','[잠김] Lv.'+need)));
 const logs=el('div','term');logs.append(el('div','','> 나의 기록 '+s.log.length+'편_'),...(s.log.length?s.log.map((e,i)=>entry('l'+i,'DAY '+e.day+' · '+e.title,e.text)).reverse():[el('div','sub','퀘스트를 완료하면 이야기가 쌓입니다.')]));
 $('story').replaceChildren(main,logs);
 scene();
}
$('open').onclick=()=>{const f=$('form');f.hidden=!f.hidden;$('open').textContent=f.hidden?'+ 추가':'닫기';if(!f.hidden)$('name').focus()};
$('add').onsubmit=e=>{e.preventDefault();const n=$('name').value.trim();if(!n)return;rollDay();s.quests.push({id:Date.now(),n,k:$('stat').value,rep:$('rep').checked,d:+$('diff').value});$('name').value='';save();render()};
$('nav').onclick=e=>{const b=e.target.closest('button');if(!b)return;[...$('nav').children].forEach(x=>x.classList.toggle('on',x===b));['today','pet','bag','story'].forEach(p=>$('p-'+p).hidden=p!==b.dataset.p);scrollTo(0,0)};
document.addEventListener('visibilitychange',()=>{if(!document.hidden){rollDay();save();render()}});
rollDay();render();
if(document.fonts)document.fonts.ready.then(scene);
if(!s.seen.length){s.seen=['intro'];popup(null,'DAY 1','낡은 단말기가 도착했다. 퀘스트를 완료해 스탯을 올려 보자.',null,'> BOOT ...\n> SIGNAL FOUND_\n> 발신자: 내일의 나');save()}
