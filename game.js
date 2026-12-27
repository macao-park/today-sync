const S={b:'힘',m:'지능',c:'관리',h:'생활'};
const COL={b:'#d9534f',m:'#4b6fb0',c:'#d99a2b',h:'#b5649a'};
const C={k:'#20243a',h:'#7a4a32',H:'#b9774c',s:'#ffd9bb',w:'#ffffff',p:'#f59a94',m:'#c0504d',j:'#2f3a66',b:'#4b6fb0',o:'#e8e8f0',y:'#f2a541',Y:'#ffd27a',x:'#8d8d86',g:'#5cb85c',G:'#2f7d3f',r:'#d9534f',c:'#6fd6e8',n:'#8a5a3a',e:'#c9c9d6',d:'#f2d36b',v:'#9b6fd0',P:'#f4a7b9'};
const ME=["....kkkkkkkk....","..kkhhhhhhhhkk..",".khhhhHHHhhhhhk.",".khhHHhhhhhhhhk.","khhhhhhhhhhhhhhk","khhhsssshhsshhhk","khhsssssssssshhk","khhsswkssswkshhk","khhsskkssskkshhk","khhspsssssspshhk","khhhsssmmssshhhk","khhkkssssssskhhk","khhk.kjwwjk.khhk",".kk.kjjwwjjk.kk.","...ksjjwwjjsk...","...ksjjjjjjsk...","....kbbbbbbk....","....kbbkkbbk....","....kbbk.kbbk...","....kooo.kooo..."];
const SPR={
gecko:["..y.y.............",".yyyyy............","yYwkYyy...........","yYkkYYyy..........","yYYYYYyyy.........",".kkyYYYYyyyy......","....yYYYYYYyyy....","....y.yYYy.yyyy...","...yy.yy.yy..yyy..","..y..........yy.y.","...........y.yy...","............yy...."],
parrot:["......rrr.....",".....ggggg....","....ggwkggg...","..dddgkkggg...",".dd.dgggggg...","....ggggGGGg..","....gggGGGGg..","....ggGGGGG...",".....gggGGG...",".nnnnndnndnnn.","........bbb...",".........bb..."],
turtle:["................","......GGGGG.....","....GGgGGGgG....","...GgGGGgGGGG...","ggGGGGgGGGgGGG..","gwkGGgGGGgGGGG..","ggkGdddddddddd..",".gg.dddddddddd..","....gg....gg...."],
cat:["..n.......n...","..nn.....nn...","..nPnnnnnPn...","..nnnnnnnnn...","..nwknnnwkn...","..nkknnnkkn...","..nnnwPwnnn...","...nnwwwnn..n.","....nnnnn...n.","...nnwwwnn..n.","...nnwwwnnnn..","...ww...ww...."],
shrimp:["......k.......","....kk.kkk....","..ccccccccc...",".ccccPPPccc...",".cccPwkPPPcc..",".ccPPkkcccPc..",".ccPPccccccc..",".cccPPPcwccc..",".ccccPcPPccc..","..ccccccccc..."],
dog:["..............",".kk.....c.....","keek....k.....","keeeekkkk.....",".ecwec........",".eeeeek.....k.","..eeeeeeeeeek.","...eeecceeee..","...eeeeeeeee..","...ee.ee.ee...","...kk.kk.kk..."],
axolotl:["..r.......r...",".r.r.....r.r..","..rPPPPPPPr...",".rPPPPPPPPPr..","..PwkPPPwkP...","..PkkPPPkkP...","..PPPmmmPPP...","...PPPPPPPPPP.","....PPPPPPPPPP","....P.P..P.PP."],
hamster:["..yy....yy...",".yPyyyyyyPy..",".yyyyyyyyyy..",".ywkyyyywky..",".ykkyyyykky..","ywwwymmywwwy.","yywwwwwwwwyy.",".yywwwwwwyy..",".yyywwwwyyyy.","..ww....ww..."],
rabbit:["..ee...ee....","..ePe..ePe...","..ePe..ePe...","..eee..eee...","..eeeeeeee...",".eewkeewkee..",".eekkeekkee..",".eeeePPeeee..","..eeeeeeee...","..eewwwwee.ww",".eeewwwweeeww","..ww....ww..."],
hedgehog:["................","......n.n.n.....","....nnnnnnnnn...","...nnnhnnhnnnn..","..ssnnnnhnnnhnn.",".swksnnhnnnnnnnn","kskksnnnnhnnhnn.",".sssssnnnnnnnn..","...ss.....ss...."],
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
{id:'shrimp',n:'애완 새우',k:null,hint:'7일 연속',d:'빛나는 수조에서 오염된 데이터를 정화한다.'},
{id:'dog',n:'로봇 강아지',k:'b',need:80,hint:'힘 80',d:'산책 로그를 꼬리 흔들기로 저장한다.'},
{id:'axolotl',n:'우파루파',k:'m',need:80,hint:'지능 80',d:'물속에서 안테나 아가미로 전파를 듣는다. 늘 웃는 얼굴이다.'},
{id:'hamster',n:'햄스터',k:'c',need:80,hint:'민첩 80',d:'쳇바퀴로 비상 전력을 만든다. 볼주머니에 나사를 숨긴다.'},
{id:'rabbit',n:'토끼',k:'h',need:80,hint:'매력 80',d:'귀를 세우면 멀리서 우는 소리를 듣는다.'},
{id:'hedgehog',n:'고슴도치',k:null,all:50,hint:'모든 계열 50',d:'가시마다 잊힌 하루를 하나씩 꽂아 둔다.'}];
const TREAS=[
{id:'g_b',n:'중력 부츠',hint:'힘 50',t:'b',ok:s=>score('b')>=50},{id:'g_m',n:'해독 안경',hint:'지능 50',t:'m',ok:s=>score('m')>=50},
{id:'g_c',n:'만능 렌치',hint:'민첩 50',t:'c',ok:s=>score('c')>=50},{id:'g_h',n:'마음 수신기',hint:'매력 50',t:'h',ok:s=>score('h')>=50},
{id:'map',n:'히든 지도',hint:'모든 계열 30',ok:s=>minScore()>=30},
{id:'crown',n:'리셋의 왕관',hint:'66일 달성',ok:s=>s.count>=66},{id:'egg',n:'전설 펫 알',hint:'30일 연속',ok:s=>s.streak>=30}];
const ITEMS=['반중력 새우 간식','한 짝뿐인 미래 양말','게코용 초소형 모자','살짝 휜 전설의 숟가락','2041년산 삼각김밥','거북이용 미러볼','절대 안 닳는 척하는 배터리','말 없는 로봇 붕어빵','공중버스 1회 탑승권','밤에만 인사하는 화분'];
const EVENTS=[
{t:'전동의자를 탄 미자 할머니가 지나간다. "버스정류장까지 가나? 뒤에 잡아라!"',c:[['냉큼 매달린다','의자가 부스터를 켰다. 정류장을 세 개 지나쳤지만 할머니는 아주 즐거워 보인다.'],['옆에서 같이 뛴다','할머니가 속도를 올렸다. 졌다. 완벽하게 졌다.']]},
{t:'어묵 노점의 로봇이 국물 맛을 봐 달라고 한다. 자기는 혀가 없다고.',c:[['진지하게 평가한다','"0.3% 더 시원하게"라고 했더니 로봇 눈에 김이 서렸다.'],['무조건 맛있다고 한다','"거짓말 탐지기는 있습니다." 그래도 한 꼬치 줬다.']]},
{t:'비둘기 한 마리가 와이파이 안테나를 달고 따라온다.',c:[['비밀번호를 묻는다','비둘기가 "구구구구" 여덟 자리를 알려줬다.'],['모른 척한다','비둘기도 모른 척했다. 그런데 같은 버스를 탔다.']]},
{t:'엘리베이터 AI가 노래 한 소절을 해야 문을 열겠다고 한다.',c:[['열창한다','AI가 앙코르를 요청했다. 문은 더 늦게 열렸다.'],['계단으로 간다','등 뒤에서 AI의 서운한 한숨 소리가 들렸다.']]},
{t:'스케이트보드를 탄 강아지가 택배 상자를 흘리고 간다.',c:[['쫓아가서 돌려준다','강아지가 명함을 줬다. 직함은 "배송 이사".'],['문 앞에 잘 둔다','5분 뒤 강아지가 별점 다섯 개를 남기고 갔다.']]}];
const NPC={b:['하린','폐쇄 구역을 훤히 아는 배달 라이더 하린이 말했다. "그 단말기, 지하 선로에서도 신호가 잡히던데. 태워 줄까?"'],m:['도윤','도서관 구석의 남자 도윤은 단말기를 보자 얼굴이 굳었다. "그거, 내가 폐기했던 건데."'],c:['미자 할머니','수리점의 미자 할머니가 단말기를 두 번 두드리자 꺼진 화면이 살아났다. "기계는 말로 안 하면 손으로 하는 기라."'],h:['세오','비 오는 정류장에서 만난 안드로이드 세오가 물었다. "내가 누구를 기다렸는지 같이 기억해 줄래?"']};
const ROUTE={b:['레인저'],m:['아크 해커'],c:['기계공학사'],h:['소환사']};
const josa=w=>w+((w.charCodeAt(w.length-1)-0xAC00)%28?'을':'를');
const KEY='sync-game-v1';
const today=()=>new Date().toLocaleDateString('sv-SE');
const fresh=()=>({updated:0,day:today(),start:today(),stats:{b:0,m:0,c:0,h:0},quests:[{id:1,n:'10분 걷기',k:'b',rep:true},{id:2,n:'책 10쪽 읽기',k:'m',rep:true},{id:3,n:'세수하고 보습하기',k:'c',rep:true},{id:4,n:'설거지 바로 하기',k:'h',rep:false}],streak:0,last:'',count:0,pets:[],treas:[],items:{},npc:[],seen:[],route:'',end:'',log:[],v:2,name:'',defs:Object.entries(S).map(([id,n])=>({id,n,t:id})),made:{},clears:0,season:[],epDay:'',rest:3,ember:null,fed:{},food:0,week:'',dmg:0,won:false,kills:0,hist:{},picks:{}});
let s=fresh(),queue=[];
try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&x.stats)s=Object.assign(fresh(),migrate(x),{start:x.start||x.day})}catch(e){}
const $=id=>document.getElementById(id);
let editing=null;
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
const xp=q=>q.d||10;
const total=()=>Object.values(s.stats).reduce((a,b)=>a+b,0);
const level=()=>1+Math.floor(total()/40);
const rank=L=>L>=20?'S':L>=15?'A':L>=10?'B':L>=5?'C':L>=3?'D':'E';
const top1=()=>Object.keys(S).sort((a,b)=>typeSum(b)-typeSum(a))[0];
const dayNo=()=>Math.max(1,Math.round((Date.parse(today())-Date.parse(s.start))/864e5)+1);
function save(){s.updated=Date.now();try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
function draw(c,rows,x,y,pal,flat){rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch!=='.'){c.fillStyle=flat||(pal&&pal[ch])||C[ch];c.fillRect(x+i,y+j,1,1)}}))}
function icon(key,locked){const cv=el('canvas');let rows,pal;if(key==='flame'){rows=FLAME;pal={r:'#e8573f',y:'#f2a541',d:'#ffe27a'}}else if(key.startsWith('npc_')){rows=ME;pal=NPCPAL[key.slice(4)]}else rows=SPR[key];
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
function episode(k){const i=s.season.length;if(i>=DAYS.length||s.epDay===s.day)return;s.epDay=s.day;
 if(i===22)s.route=top1();
 const d=DAYS[i],route=(i>=22&&i<33)||i>=55,key=route?(s.route||typeOf(k)):typeOf(k),v=Object.keys(S).filter(has).map(typeSum);
 let text=d[1]+'\n'+d[2+'bmch'.indexOf(key)];
 if(i===65&&Math.min(...v)>=Math.max(...v)*.7)text=d[1]+'\n'+HIDDEN;
 s.season.push({day:dayNo(),k:key,title:d[0],text});
 popup('book',(i+1)+'/66 · '+d[0],text);askPick()}
function unlock(){
 PETS.forEach(p=>{const ok=p.k?score(p.k)>=(p.need||30):p.all?minScore()>=p.all:s.streak>=7;if(ok&&!s.pets.includes(p.id)){s.pets.push(p.id);logAdd(p.n+'와의 첫 만남',p.d);popup(p.id,'새 가족: '+p.n,p.d,null,'> NEW SIGNAL_\n  *  .  *  .  *\n .  (  ?  )  .\n  *  .  *  .  *\n> 생명체 감지!')}});
 Object.keys(NPC).forEach(k=>{if(score(k)>=20&&!s.npc.includes(k)){s.npc.push(k);logAdd(josa(NPC[k][0])+' 만났다',NPC[k][1]);popup('npc_'+k,NPC[k][0]+' 등장!',NPC[k][1])}});
 TREAS.forEach(t=>{if(t.ok(s)&&!s.treas.includes(t.id)){s.treas.push(t.id);popup(t.id,'보물 발견!',josa(t.n)+' 손에 넣었다.')}});

}
function lootBox(){popup('chest','랜덤 상자 도착!','무엇이 들어 있을까?',[['열어본다',()=>{const i=Math.floor(Math.random()*ITEMS.length);s.items[i]=(s.items[i]||0)+1;queue.unshift({key:'i'+i,title:s.items[i]>1?'또 나왔다!':'새 수집품!',text:ITEMS[i]});save();render()}]],'    ______\n   /_____/|\n  |  ??  | |\n  |______|/\n> 상자를 감지했다')}
function randomEvent(){const ev=EVENTS[Math.floor(Math.random()*EVENTS.length)];popup('bang','돌발 상황!',ev.t,ev.c.map(([label,result])=>[label,()=>{queue.unshift({key:'bang',title:label,text:result});if(!s.log.some(e=>e.text.endsWith(result)))logAdd('돌발: '+label,ev.t+' → '+result);save();render()}]))}
function rollDay(){const d=today();if(s.day===d)return false;s.quests=s.quests.filter(q=>q.rep||!q.done);s.quests.forEach(q=>{q.done=false;q.rolled=false});s.day=d;popup('bang','DAY '+dayNo(),'새로운 하루가 동기화되었습니다.\n오늘의 운세: '+fortune());return true}
function toggle(q){
 if(rollDay()){save();render();return}
 q.done=!q.done;s.stats[q.k]=Math.max(0,s.stats[q.k]+(q.done?xp(q):-xp(q)));
 const food=xp(q)>=20?2:1;s.food+=q.done?food:-food;s.hist[s.day]=Math.max(0,(s.hist[s.day]||0)+(q.done?1:-1));hit(q.done?1:-1);
 if(q.done){
  s.made[q.k]=[q.n,...(s.made[q.k]||[]).filter(n=>n!==q.n)].slice(0,10);
  if(s.last!==s.day){streakUp();s.last=s.day;s.count=(s.count||0)+1;episode(q.k)}
  rekindle();
  unlock();
  if(!q.rolled){q.rolled=true;const r=Math.random();if(r<.25)lootBox();else if(r<.45)randomEvent()}
  if(allClear()&&s.allDone!==s.day){s.allDone=s.day;s.clears++;celebrate();const got=OUTFIT.find(o=>o[0]===s.clears);popup('crown','일일 퀘스트 올 클리어!','오늘의 나는 빛나고 있어요. 누적 '+s.clears+'번째.'+(got?'\n새 옷 획득: '+got[1]:'')+'\n보너스 상자를 드려요.',null,'   *    .  *\n .  \\ | /   .\n  -- CLEAR --\n .  / | \\   .\n   *    .  *');lootBox()}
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
 if(allClear())cheer(m);
 draw(m,ME,80,98,outfit()&&outfit()[2]);
 if(L>=5){R(83,99,10,2,'#6fd6e8');R(82,100,2,3,'#6fd6e8')}
 if(L>=20){R(83,93,10,1,'#ffd27a');R(81,94,2,2,'#ffd27a');R(93,94,2,2,'#ffd27a');R(83,96,10,1,'#ffd27a')}
 const pos={gecko:[102,108],cat:[60,101],parrot:[104,78],turtle:[126,112],shrimp:[2,113],dog:[40,109],axolotl:[140,56],hamster:[60,82],rabbit:[128,76],hedgehog:[22,113]};
 s.pets.forEach(id=>{draw(m,SPR[id],...pos[id]);decorate(m,id,...pos[id])});
 R(3,3,50,15,'#20243a');R(4,4,48,13,'#f8f8f0');m.fillStyle='#20243a';m.font='9px G,monospace';m.fillText('DAY '+dayNo(),8,14);
}
const setDay=(b,on)=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)};
function showForm(q){
 editing=q?q.id:null;const open=q!==false;$('form').hidden=!open;$('open').textContent=open?'닫기':'+ 추가';
 $('name').value=q?q.n:'';fillStats();$('stat').value=q?q.k:s.defs[0].id;$('diff').value=q?xp(q):10;
 $('rep').value=q?(q.days?'week':q.rep?'daily':'none'):'none';$('days').hidden=$('rep').value!=='week';
 $('days').querySelectorAll('.day').forEach(b=>setDay(b,!!(q&&q.days&&q.days.includes(+b.dataset.d))));
 $('save').textContent=q?'저장':'등록';$('name').placeholder=HINTS[hintNo++%HINTS.length];$('reco').hidden=!!q;$('formtitle').hidden=!q
}
function qName(q){const t=el('span','t',q.n+(q.rep&&!q.days?' ↻':''));if(q.days)t.append(el('span','days',repLabel(q).trim()));return t}
function editBtn(q){const b=el('button','del','✎');b.setAttribute('aria-label',q.n+' 수정');b.onclick=()=>{showForm(q);$('form').scrollIntoView({block:'center'})};return b}
function tile(key,name,desc,locked,onclick){const t=el(onclick?'button':'div','tile'+(locked?' lock':''));if(key)t.append(icon(key,locked));t.append(el('div','',name),el('div','sub',desc));if(onclick)t.onclick=onclick;return t}
function render(){
 const L=level();
 $('title').textContent=(s.name?s.name+' · ':'')+(s.route&&s.season.length>=23?ROUTE[s.route][0]:L>=5?'각성자':'초보 모험가');
 $('lv').textContent='Lv.'+L+' '+rank(L)+'랭크';
 $('xp').style.width=(total()%40)/40*100+'%';$('xpt').textContent='NEXT '+(40-total()%40)+' XP';
 $('stats').replaceChildren(...s.defs.map(({id:k,n,t})=>{const d=tag('div','st',k,n),b=el('div','bar'),f=el('i');f.style.width=Math.min(100,s.stats[k])+'%';f.style.background=COL[t];b.append(f);d.append(el('b','',s.stats[k]),b);return d}));
 flameLine();bossBox();recoBox();$('fortune').textContent='DAY '+dayNo()+' · '+fortune()+(allClear()?' ★올클리어':'');calendar();
 const rows=todays().map(q=>{const r=el('div','q'+(q.done?' done':'')),p=el('button','pick'),x=el('button','del','✕');p.setAttribute('aria-pressed',!!q.done);x.setAttribute('aria-label',q.n+' 삭제');p.append(el('span','cur',q.done?'★':'▶'),qName(q),tag('span','sub',q.k,statName(q.k)+'+'+xp(q)));p.onclick=()=>toggle(q);x.onclick=()=>popup('bang','퀘스트 삭제',q.n,[['삭제한다',()=>{s.quests=s.quests.filter(a=>a.id!==q.id);save();render()}],['취소',null]]);r.append(p,editBtn(q),x);return r});
 $('quests').replaceChildren(...(rows.length?rows:[el('div','sub','퀘스트를 추가해 보세요.')]));
 const later=s.quests.filter(q=>!due(q));
 if(later.length){const d=el('details','later');d.append(el('summary','sub','다른 요일 퀘스트 '+later.length+'개'),...later.map(q=>{const r=el('div','q'),x=el('button','del','✕');x.setAttribute('aria-label',q.n+' 삭제');x.onclick=()=>popup('bang','퀘스트 삭제',q.n,[['삭제한다',()=>{s.quests=s.quests.filter(a=>a.id!==q.id);save();render()}],['취소',null]]);r.append(qName(q),editBtn(q),x);return r}));$('quests').append(d)}
 const asleep=s.last&&(Date.parse(today())-Date.parse(s.last))/864e5>=2;
 $('pets').replaceChildren(...PETS.map((p,i)=>{const no='No.'+String(i+1).padStart(3,'0')+' ';if(!s.pets.includes(p.id))return tile(p.id,no+'???',p.k?typeLabel(p.k)+' '+(p.need||30):p.hint,true);const t=tile(p.id,no+p.n,asleep?'Zz 자는 중':['아기','성장','★ 진화'][stage(p.id)],false,()=>openPet(p));t.querySelector('canvas').replaceWith(petIcon(p.id));return t}));
 $('food').textContent='먹이 '+Math.max(0,s.food)+'개 · 펫을 눌러 먹여 주세요. 퀘스트를 끝내면 생겨요.';
 $('treas').replaceChildren(...TREAS.map(t=>s.treas.includes(t.id)?tile(t.id,t.n,'획득'):tile(t.id,'???',t.t?typeLabel(t.t)+' 50':t.hint,true)));
 $('items').replaceChildren(...ITEMS.map((n,i)=>s.items[i]?tile('i'+i,n,'×'+s.items[i]):tile('i'+i,'???','랜덤 상자',true)));

 const open=new Set([...$('story').querySelectorAll('details[open]')].map(d=>d.dataset.k));
 const entry=(k,title,text)=>{const d=el('details');d.dataset.k=k;d.open=open.has(k);const p=el('p','',text);p.style.whiteSpace='pre-line';d.append(el('summary','',title),p);const n=k[0]==='s'&&s.picks[k.slice(1)];if(n)d.append(el('p','sub','나의 선택: '+n));return d};
 const main=el('div','term');main.append(el('div','','> SEASON 1 · '+s.season.length+'/66_'),el('div','sub','하루 첫 퀘스트를 끝내면 한 편씩 열려요.'));
 CHAPTERS.forEach(([name,a,b])=>{const done=s.season.slice(a-1,b);main.append(el('div','',(done.length?'■ ':'□ ')+(done.length?name:'???')+'  '+done.length+'/'+(b-a+1)));done.forEach((e,i)=>main.append(entry('s'+(a+i),(a+i)+'. '+e.title,e.text)))});
 const logs=el('div','term');logs.append(el('div','','> 만남과 돌발 기록 '+s.log.length+'편_'),...s.log.map((e,i)=>entry('l'+i,'DAY '+e.day+' · '+e.title,e.text)).reverse());
 $('story').replaceChildren(main,logs);
 scene();
}
const showBk=(msg,text,restoring)=>{$('bkbox').hidden=false;$('bkmsg').textContent=msg;$('bktext').value=text;$('bktext').readOnly=!restoring;$('bkgo').hidden=!restoring;$('bkbox').scrollIntoView({block:'center'})};
$('backup').onclick=()=>{const code=JSON.stringify(s);showBk('아래 글을 전부 선택해 복사한 뒤 메모 앱에 보관하세요.',code,false);
 if(navigator.clipboard)navigator.clipboard.writeText(code).then(()=>{$('bkmsg').textContent='복사했어요. 메모 앱에 붙여넣어 보관하세요.'},()=>{})};
$('restore').onclick=()=>showBk('보관한 백업 코드를 붙여넣으세요.','',true);
$('bkgo').onclick=()=>{let x;try{x=JSON.parse($('bktext').value.trim())}catch(e){}
 if(!x||!x.stats||!Object.values(x.stats).every(Number.isFinite)||!Array.isArray(x.quests)){$('bkmsg').textContent='백업 코드가 아니거나 일부가 빠졌어요. 전체를 다시 붙여넣어 주세요.';return}
 popup('bang','기록을 복원할까요?','지금 기록은 백업한 기록으로 바뀝니다.',[['복원한다',()=>{s=Object.assign(fresh(),migrate(x));draft=null;statPanel();showForm(false);save();$('bkbox').hidden=true;rollDay();save();render()}],['취소',null]])};
$('open').onclick=()=>{const opening=$('form').hidden;showForm(opening?null:false);if(opening)$('name').focus()};
$('add').onsubmit=e=>{e.preventDefault();const n=$('name').value.trim();if(!n)return;rollDay();const mode=$('rep').value,days=[...$('days').querySelectorAll('.on')].map(b=>+b.dataset.d);
 if(mode==='week'&&!days.length){popup('bang','요일을 골라 주세요','반복할 요일을 하나 이상 눌러 주세요.');return}
 const data={n,k:$('stat').value,rep:mode!=='none',d:+$('diff').value,days:mode==='week'?days:undefined},q=s.quests.find(x=>x.id===editing);
 if(editing&&!q){showForm(false);return}
 if(q){if(q.done){const food=v=>v>=20?2:1;s.stats[q.k]=Math.max(0,s.stats[q.k]-xp(q));s.stats[data.k]+=data.d;s.food+=food(data.d)-food(xp(q))}Object.assign(q,data);unlock();showForm(false)}
 else{s.quests.push({id:Date.now(),...data});showForm(null)}
 save();render()};
$('nav').onclick=e=>{const b=e.target.closest('button');if(!b)return;[...$('nav').children].forEach(x=>x.classList.toggle('on',x===b));['today','pet','bag','story','rec'].forEach(p=>$('p-'+p).hidden=p!==b.dataset.p);scrollTo(0,0)};
document.addEventListener('visibilitychange',()=>{if(!document.hidden){rollDay();save();render()}});
$('share').onclick=shareCard;
$('statbtn').onclick=()=>{draft=draft?null:s.defs.map(d=>({...d}));picking=-1;statPanel()};
fillStats();
$('reload').onclick=()=>{save();location.replace(location.pathname+'?t='+Date.now())};
[1,2,3,4,5,6,0].forEach(d=>{const b=el('button','day',WD[d]);b.type='button';b.dataset.d=d;b.setAttribute('aria-pressed','false');b.onclick=()=>b.setAttribute('aria-pressed',b.classList.toggle('on'));$('days').append(b)});
$('rep').onchange=()=>{$('days').hidden=$('rep').value!=='week'};
$('rename').onclick=()=>{const n=prompt('캐릭터 이름 (8자까지)',s.name);if(n===null)return;s.name=[...n.trim()].slice(0,8).join('');save();render()};
if(s.hist[s.day]==null&&doneToday())s.hist[s.day]=doneToday();
if(s.last&&s.hist[s.last]==null)s.hist[s.last]=1;
rollDay();render();
if(document.fonts)document.fonts.ready.then(scene);
if(!s.seen.length){s.seen=['intro'];popup(null,'DAY 1','낡은 단말기가 도착했다. 퀘스트를 완료해 스탯을 올려 보자.',null,'> BOOT ...\n> SIGNAL FOUND_\n> 발신자: 내일의 나');save()}
askPick();
