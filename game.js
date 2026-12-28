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
const TREAS_INFO={g_b:'신으면 발걸음이 반 뼘 가벼워지는 부츠. 운동 가기 싫은 날에 특히 탐나요.',g_m:'암호처럼 보이던 글자가 술술 읽히는 안경. 도수는 없어요.',g_c:'풀린 나사도, 풀린 마음도 살짝 조여 주는 렌치.',g_h:'말하지 않은 "괜찮아?"까지 잡아내는 수신기.',map:'지도에 X 표시가 있는데, 자세히 보면 우리 집 책상이에요.',crown:'66일을 해낸 사람만 쓰는 왕관. 오늘의 나를 다시 시작하게 한 증거예요.',egg:'30일 동안 따뜻하게 품은 알. 안에서 가끔 하품 소리가 나요.'};
const ITEM_INFO=['먹으면 새우가 1cm 떠올라요. 새우는 아직 모른 척하는 중.','2041년에서 온 양말. 나머지 한 짝은 아직 세탁기 안에 있대요.','게코 머리에 딱 맞는 모자. 쓰면 근엄해 보여요. 3초 정도.','휘어서 국은 못 떠요. 그래도 전설이에요.','유통기한이 아직 14년 남았어요. 먹을지는 선택.','거북이가 켜면 아주 천천히 파티가 시작돼요.','잔량은 늘 100%로 표시돼요. 속마음은 12%.','속에 팥 대신 톱니가 들었어요. 말을 걸면 눈만 깜빡여요.','딱 한 번 하늘을 나는 버스표. 아까워서 못 쓰는 중.','낮에는 그냥 화분. 밤 10시가 되면 "수고했어" 해요.'];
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
const fresh=()=>({updated:0,day:today(),start:today(),stats:{b:0,m:0,c:0,h:0},quests:[{id:1,n:'10분 걷기',k:'b',rep:true},{id:2,n:'책 10쪽 읽기',k:'m',rep:true},{id:3,n:'세수하고 보습하기',k:'c',rep:true},{id:4,n:'설거지 바로 하기',k:'h',rep:false}],streak:0,last:'',count:0,pets:[],treas:[],items:{},npc:[],seen:[],route:'',end:'',log:[],v:2,name:'',defs:Object.entries(S).map(([id,n])=>({id,n,t:id})),made:{},clears:0,gag:0,gagDay:'',gagN:0,lv:null,look:null,team:null,bg:null,season:[],epDay:'',rest:3,ember:null,fed:{},food:0,week:'',dmg:0,won:false,kills:0,hist:{},picks:{}});
let s=fresh(),queue=[];
try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&x.stats)s=Object.assign(fresh(),migrate(x),{start:x.start||x.day})}catch(e){}
const $=id=>document.getElementById(id);
let editing=null;
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
const xp=q=>q.d||10;
const total=()=>Object.values(s.stats).reduce((a,b)=>a+b,0);
// 레벨 상한: 첫 7일은 하루 1레벨, 그 뒤로는 이틀에 1레벨. 넘친 경험치는 쌓여 있다가 반영된다
const levelCap=()=>{const n=s.count||0;return n<=7?n+2:9+Math.ceil((n-7)/2)};
const capped=()=>1+Math.floor(total()/40)>levelCap();
const level=()=>Math.min(1+Math.floor(total()/40),levelCap());
const rank=L=>L>=20?'S':L>=15?'A':L>=10?'B':L>=5?'C':L>=3?'D':'E';
const top1=()=>Object.keys(S).sort((a,b)=>typeSum(b)-typeSum(a))[0];
const dayNo=()=>Math.max(1,Math.round((Date.parse(today())-Date.parse(s.start))/864e5)+1);
function save(){if(window.frozen)return;s.updated=Date.now();try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}if(window.onSave)onSave()}
function draw(c,rows,x,y,pal,flat){rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch!=='.'){c.fillStyle=flat||(pal&&pal[ch])||C[ch];c.fillRect(x+i,y+j,1,1)}}))}
function icon(key,locked){if(key==='sexpick')return sexIcon();if(key==='chest')return chestCanvas();const cv=el('canvas');let rows,pal;if(key==='flame'){rows=FLAME;pal={r:'#e8573f',y:'#f2a541',d:'#ffe27a'}}else if(key.startsWith('npc_')){rows=ME;pal=NPCPAL[key.slice(4)]}else rows=SPR[key];
 const w=Math.max(...rows.map(r=>r.length)),size=key.startsWith('npc_')?20:Math.max(w,rows.length);cv.width=cv.height=size;
 draw(cv.getContext('2d'),rows,Math.floor((size-w)/2),Math.floor((size-rows.length)/2),pal,locked?'#8d8d86':null);return cv}
function popup(key,title,text,choices,art){queue.push({key,title,text,choices,art});if($('modal').style.display!=='flex')next()}
function next(){const m=queue.shift();if(!m){$('modal').style.display='none';return}
 const b=$('dlg');b.className=m.art?'term':'box';b.replaceChildren();
 if(m.art){const p=el('pre','art');b.append(p);const lines=m.art.split('\n');let i=0;const step=()=>{if(i<lines.length&&p.isConnected!==false){p.textContent+=lines[i++]+'\n';setTimeout(step,110)}};step()}
 if(m.x){const x=el('button','xbtn','✕');x.setAttribute('aria-label','닫기');x.onclick=()=>next();b.append(x)}
 if(m.key)b.append(icon(m.key));
 b.append(el('h3','',m.title),el('p','',m.text));
 (m.choices||[['확인',null]]).forEach(([label,fn])=>{const x=el('button','',label);x.onclick=()=>{if(fn)fn();next()};b.append(x)});
 $('modal').style.display='flex'}
function logAdd(title,text){s.log.push({day:dayNo(),title,text})}
function episode(k){const i=s.season.length;if(i>=DAYS.length||s.epDay===s.day)return;s.epDay=s.day;
 if(i===22)s.route=top1();
 const d=DAYS[i],route=(i>=22&&i<33)||i>=55,key=route?(s.route||typeOf(k)):typeOf(k),v=Object.keys(S).filter(has).map(typeSum);
 const text=storyText(i,key,i===65&&Math.min(...v)>=Math.max(...v)*.7);
 s.season.push({day:dayNo(),k:key,title:d[0],text});
 popup('book',(i+1)+'/66 · '+d[0],text);askPick()}
// 마구 눌러서 다 열리지 않게: 보상은 하루 8개까지, 펫은 초반엔 빨리, 뒤로 갈수록 천천히
const DAY_CAP=8,PET_DAYS=[1,1,3,5,9,14,21,30,42,56],petDay=()=>PET_DAYS[Math.min(s.pets.length,9)];
const paidToday=()=>s.paid&&s.paid.day===s.day?s.paid.n:s.quests.filter(q=>q.done).length;
function unlock(){
 levelGift();
 PETS.forEach(p=>{const ok=p.k?score(p.k)>=(p.need||30):p.all?minScore()>=p.all:s.streak>=7;if(ok&&!s.pets.includes(p.id)&&(s.count||0)>=petDay()){s.pets.push(p.id);logAdd(p.n+'와의 첫 만남',p.d);popup(p.id,'새 가족: '+p.n,p.d,null,'> NEW SIGNAL_\n  *  .  *  .  *\n .  (  ?  )  .\n  *  .  *  .  *\n> 생명체 감지!')}});
 Object.keys(NPC).forEach(k=>{if(score(k)>=20&&!s.npc.includes(k)){s.npc.push(k);logAdd(josa(NPC[k][0])+' 만났다',NPC[k][1]);popup('npc_'+k,NPC[k][0]+' 등장!',NPC[k][1])}});
 TREAS.forEach(t=>{if(t.ok(s)&&!s.treas.includes(t.id)){s.treas.push(t.id);popup(t.id,'보물 발견!',josa(t.n)+' 손에 넣었다.')}});

}
function lootBox(){popup('chest','랜덤 상자 도착!','무엇이 들어 있을까?',[['열어본다',()=>{const i=Math.floor(Math.random()*ITEMS.length);s.items[i]=(s.items[i]||0)+1;queue.unshift({key:'i'+i,title:s.items[i]>1?'또 나왔다!':'새 수집품!',text:ITEMS[i]});save();render()}]],'    ______\n   /_____/|\n  |  ??  | |\n  |______|/\n> 상자를 감지했다')}
function randomEvent(){const ev=EVENTS[Math.floor(Math.random()*EVENTS.length)];popup('bang','돌발 상황!',ev.t,ev.c.map(([label,result])=>[label,()=>{queue.unshift({key:'bang',title:label,text:result});if(!s.log.some(e=>e.text.endsWith(result)))logAdd('돌발: '+label,ev.t+' → '+result);save();render()}]))}
function rollDay(){const d=today();if(s.day===d)return false;s.quests=s.quests.filter(q=>q.rep||!q.done);s.quests.forEach(q=>{q.done=false;q.rolled=false});s.day=d;popup('bang','새 하루 시작','새로운 하루가 동기화되었습니다.\n오늘의 운세: '+fortune());return true}
function toggle(q){
 if(rollDay()){save();render();return}
 let n=paidToday();const paid=!q.done?n<DAY_CAP:q.paid!==false;if(!q.done)q.paid=paid;
 q.done=!q.done;logQuest(q,q.done);if(paid){n=Math.max(0,n+(q.done?1:-1));s.stats[q.k]=Math.max(0,s.stats[q.k]+(q.done?xp(q):-xp(q)))}s.paid={day:s.day,n};
 const food=xp(q)>=20?2:1;if(paid)s.food+=q.done?food:-food;s.hist[s.day]=Math.max(0,(s.hist[s.day]||0)+(q.done?1:-1));
 if(q.done){
  s.made[q.k]=[q.n,...(s.made[q.k]||[]).filter(n=>n!==q.n)].slice(0,10);
  if(s.last!==s.day){streakUp();s.last=s.day;s.count=(s.count||0)+1;weekDone();episode(q.k)}
  rekindle();
  unlock();
  if(paid&&!q.rolled){q.rolled=true;const r=Math.random();if(r<.25)lootBox();else if(r<.45)randomEvent()}
  if(allClear()&&s.allDone!==s.day){s.allDone=s.day;s.clears++;celebrate();const got=OUTFIT.find(o=>o[0]===s.clears);popup('crown','일일 퀘스트 올 클리어!','오늘의 나는 빛나고 있어요. 누적 '+s.clears+'번째.'+(got?'\n새 옷 획득: '+got[1]:'')+'\n보너스 상자를 드려요.',null,'   *    .  *\n .  \\ | /   .\n  -- CLEAR --\n .  / | \\   .\n   *    .  *');lootBox()}
  else party(q);
  if(!paid&&!s.capNote?.[s.day]){s.capNote={[s.day]:1};popup('bang','오늘 보상은 여기까지','퀘스트 체크와 기록은 계속 돼요.\n경험치, 간식, 상자는 하루 '+DAY_CAP+'개까지 받아요.')}
 }
 save();render()
}
const setDay=(b,on)=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)};
function showForm(q){
 editing=q?q.id:null;const open=q!==false;$('form').hidden=!open;$('open').textContent=open?'닫기':'+ 추가';
 $('name').value=q?q.n:'';fillStats();$('stat').value=q?q.k:s.defs[0].id;$('diff').value=q?xp(q):10;
 $('rep').value=q?(q.days?'week':q.rep?'daily':'none'):'none';$('days').hidden=$('rep').value!=='week';$('date').value=(q&&q.date)||today();$('daterow').hidden=$('rep').value!=='none';
 $('days').querySelectorAll('.day').forEach(b=>setDay(b,!!(q&&q.days&&q.days.includes(+b.dataset.d))));
 $('save').textContent=q?'저장':'등록';$('name').placeholder=HINTS[hintNo++%HINTS.length];$('reco').hidden=!!q;$('formtitle').hidden=!q
}
function qName(q){const t=el('span','t',q.n+(q.rep&&!q.days?' ↻':''));if(q.days)t.append(el('span','days',repLabel(q).trim()));if(q.date)t.append(el('span','days',md(q.date)+(q.date>s.day?' 예정':q.date<s.day?' 지남':' 오늘')));return t}
function editBtn(q){const b=el('button','del','✎');b.setAttribute('aria-label',q.n+' 수정');b.onclick=()=>{showForm(q);$('form').scrollIntoView({block:'center'})};return b}
function tile(key,name,desc,locked,onclick){const t=el(onclick?'button':'div','tile'+(locked?' lock':''));if(key)t.append(icon(key,locked));t.append(el('div','',name),el('div','sub',desc));if(onclick)t.onclick=onclick;return t}
function render(){
 const L=level();
 $('title').textContent=(s.name?s.name+' · ':'')+(s.route&&s.season.length>=23?ROUTE[s.route][0]:L>=5?'각성자':'초보 모험가');
 $('lv').textContent='Lv.'+L+' '+rank(L)+'랭크';
 $('xp').style.width=(capped()?100:(total()%40)/40*100)+'%';$('xpt').textContent=capped()?'지금 단계 최고 레벨 · 해낸 날이 쌓이면 올라가요':'NEXT '+(40-total()%40)+' XP';
 $('stats').replaceChildren(...s.defs.map(({id:k,n,t})=>{const d=tag('div','st',k,n),b=el('div','bar'),f=el('i');f.style.width=Math.min(100,s.stats[k])+'%';f.style.background=COL[t];b.append(f);d.append(el('b','',s.stats[k]),b);return d}));
 flameLine();weekFire();roadBox();gaugeBox();habitBox();wardrobe();recoBox();$('fortune').textContent='오늘의 운세 · '+fortune()+(allClear()?' ★올클리어':'');calendar();
 const rows=todays().map(q=>{const r=el('div','q'+(q.done?' done':'')),p=el('button','pick'),x=el('button','del','✕');p.setAttribute('aria-pressed',!!q.done);x.setAttribute('aria-label',q.n+' 삭제');p.append(el('span','cur',q.done?'★':'▶'),qName(q),tag('span','sub',q.k,statName(q.k)+'+'+xp(q)));p.onclick=()=>toggle(q);x.onclick=()=>popup('bang','퀘스트 삭제',q.n,[['삭제한다',()=>{s.quests=s.quests.filter(a=>a.id!==q.id);save();render()}],['취소',null]]);r.append(p,editBtn(q),x);return r});
 $('quests').replaceChildren(...(rows.length?rows:[el('div','sub','퀘스트를 추가해 보세요.')]));
 const later=s.quests.filter(q=>!due(q)).sort((a,b)=>(a.date||'9').localeCompare(b.date||'9'));
 if(later.length){const d=el('details','later');d.append(el('summary','sub','예정·다른 요일 퀘스트 '+later.length+'개'),...later.map(q=>{const r=el('div','q'),x=el('button','del','✕');x.setAttribute('aria-label',q.n+' 삭제');x.onclick=()=>popup('bang','퀘스트 삭제',q.n,[['삭제한다',()=>{s.quests=s.quests.filter(a=>a.id!==q.id);save();render()}],['취소',null]]);r.append(qName(q),editBtn(q),x);return r}));$('quests').append(d)}
 const asleep=s.last&&(Date.parse(today())-Date.parse(s.last))/864e5>=2;
 $('pets').replaceChildren(...PETS.map((p,i)=>{const no='No.'+String(i+1).padStart(3,'0')+' ';if(!s.pets.includes(p.id))return tile(p.id,no+'???',(p.k?typeLabel(p.k)+' '+(p.need||30):p.hint)+' · 해낸 날 '+petDay()+'일',true);const t=tile(p.id,no+petName(p),asleep?'Zz 자는 중':['아기','성장','★ 진화'][stage(p.id)],false,()=>openPet(p));t.querySelector('canvas').replaceWith(petIcon(p.id));return t}));
 $('food').textContent='먹이 '+Math.max(0,s.food)+'개 · 펫을 눌러 먹여 주세요. 퀘스트를 끝내면 생겨요.';
 // 가방: 누르면 설명
 const info=(key,name,text)=>()=>popup(key,name,text,WEAR[key]&&owned(key)?[[worn(key)?'빼기':WEAR[key][1],()=>{toggleWear(key);if(worn(key))queue.unshift({key,title:'꾸미기 완료!',text:'퀘스트 탭 그림에서 확인해 보세요.'})}],['닫기',null]]:undefined);
 $('treas').replaceChildren(...TREAS.map(t=>s.treas.includes(t.id)?tile(t.id,t.n,worn(t.id)?'★ 사용 중':'획득 · 보기',false,info(t.id,t.n,TREAS_INFO[t.id]+'\n\n얻은 조건: '+t.hint+'\n아래 버튼으로 꾸미기에 쓸 수 있어요.')):tile(t.id,'???',t.t?typeLabel(t.t)+' 50':t.hint,true,info(t.id,'아직 못 찾은 보물',(t.t?typeLabel(t.t)+' 50':t.hint)+'을 채우면 만날 수 있어요.'))));
 $('items').replaceChildren(...ITEMS.map((n,i)=>s.items[i]?tile('i'+i,n,worn('i'+i)?'★ 사용 중':'×'+s.items[i]+' · 보기',false,info('i'+i,n,ITEM_INFO[i]+'\n\n랜덤 상자에서 '+s.items[i]+'번 나왔어요.\n아래 버튼으로 꾸미기에 쓸 수 있어요.')):tile('i'+i,'???','랜덤 상자',true,info('i'+i,'아직 못 찾은 수집품','퀘스트를 끝내면 가끔 랜덤 상자가 와요. 올클리어하면 꼭 하나 받아요.'))));

 const open=new Set([...$('story').querySelectorAll('details[open]')].map(d=>d.dataset.k));
 const entry=(k,title,text)=>{const d=el('details');d.dataset.k=k;d.open=open.has(k);const p=el('p','',text);p.style.whiteSpace='pre-line';d.append(el('summary','',title),p);const n=k[0]==='s'&&s.picks[k.slice(1)];if(n)d.append(el('p','sub','나의 선택: '+n));return d};
 const head=(key,title,sub,locked)=>{const r=el('div','shead'+(locked?' off':'')),t=el('div');t.append(el('b','',title),el('div','sub',sub));r.append(icon(key,locked),t);return r};
 const main=el('div');const top=el('div','box');top.append(head('book','시즌 1 · '+s.season.length+'/66','하루 첫 퀘스트를 끝내면 한 편씩 열려요.'),(()=>{const bar=el('div','bar'),f=el('i');f.style.width=s.season.length/66*100+'%';f.style.background='var(--red)';bar.append(f);return bar})());main.append(top);
 CHAPTERS.forEach(([name,a,b],n)=>{const done=s.season.slice(a-1,b),box=el('div','box');box.append(head('book',done.length?name:(n+1)+'장 · ???',done.length+'/'+(b-a+1)+'편',!done.length));done.forEach((e,i)=>box.append(entry('s'+(a+i),(a+i)+'. '+e.title,e.text)));main.append(box)});
 const logs=el('div','box');logs.append(head('bang','만남과 돌발 기록',s.log.length+'편'),...s.log.map((e,i)=>entry('l'+i,'DAY '+e.day+' · '+e.title,e.text)).reverse());
 $('story').replaceChildren(main,logs);
 scene();
}
$('open').onclick=()=>{const opening=$('form').hidden;showForm(opening?null:false);if(opening)$('name').focus()};
$('add').onsubmit=e=>{e.preventDefault();const n=$('name').value.trim();if(!n)return;rollDay();const mode=$('rep').value,days=[...$('days').querySelectorAll('.on')].map(b=>+b.dataset.d);
 if(mode==='week'&&!days.length){popup('bang','요일을 골라 주세요','반복할 요일을 하나 이상 눌러 주세요.');return}
 const data={n,k:$('stat').value,rep:mode!=='none',d:+$('diff').value,days:mode==='week'?days:undefined},day=$('date').value,q=s.quests.find(x=>x.id===editing);
 if(editing&&!q){showForm(false);return}
 data.date=mode==='none'&&day&&(day!==today()||(q&&q.date))?day:undefined;
 if(q&&q.done&&data.date>s.day){popup('bang','날짜를 확인해 주세요','이미 완료한 퀘스트는 미래 날짜로 옮길 수 없어요. 먼저 체크를 풀어 주세요.');return}
 if(q){if(q.done){const food=v=>v>=20?2:1;s.stats[q.k]=Math.max(0,s.stats[q.k]-xp(q));s.stats[data.k]+=data.d;s.food+=food(data.d)-food(xp(q))}Object.assign(q,data);unlock();showForm(false)}
 else{s.quests.push({id:Date.now(),...data});showForm(null)}
 save();render()};
$('nav').onclick=e=>{const b=e.target.closest('button');if(!b)return;[...$('nav').children].forEach(x=>x.classList.toggle('on',x===b));['today','town','pet','bag','story','rec'].forEach(p=>$('p-'+p).hidden=p!==b.dataset.p);scrollTo(0,0)};
document.addEventListener('visibilitychange',()=>{if(!document.hidden){rollDay();save();render()}});
$('share').onclick=shareCard;
$('gag').onclick=openGag;
s.lv=s.lv||level();
$('chal').onclick=helpFlame;$('weekfire').onclick=()=>document.querySelector('#nav [data-p=rec]').click();
$('about').prepend(maker());$('about').onclick=about;
$('dress').onclick=()=>{dressing=!dressing;wardrobe();if(dressing)$('wardrobe').scrollIntoView({block:'nearest'})};
$('bubble').onclick=$('map').onclick=()=>{talkShift++;scene()};
$('statbtn').onclick=()=>{draft=draft?null:s.defs.map(d=>({...d}));picking=-1;statPanel()};
fillStats();
$('reload').onclick=()=>{save();location.replace(location.pathname+'?t='+Date.now())};
[1,2,3,4,5,6,0].forEach(d=>{const b=el('button','day',WD[d]);b.type='button';b.dataset.d=d;b.setAttribute('aria-pressed','false');b.onclick=()=>b.setAttribute('aria-pressed',b.classList.toggle('on'));$('days').append(b)});
$('rep').onchange=()=>{$('days').hidden=$('rep').value!=='week';$('daterow').hidden=$('rep').value!=='none'};
$('rename').onclick=()=>{const n=prompt('캐릭터 이름 (8자까지)',s.name);if(n===null)return;s.name=[...n.trim()].slice(0,8).join('');save();render()};
if(s.hist[s.day]==null&&doneToday())s.hist[s.day]=doneToday();
if(s.last&&s.hist[s.last]==null)s.hist[s.last]=1;
// 이미 열린 편도 긴 글로
s.season.forEach((e,i)=>{if(DAYS[i])e.text=storyText(i,e.k,e.text.includes(HIDDEN))});
rollDay();render();
if(document.fonts)document.fonts.ready.then(scene);
if(!s.seen.length){s.seen=['intro'];popup(null,'DAY 1','낡은 단말기가 도착했다. 퀘스트를 완료해 스탯을 올려 보자.',null,'> BOOT ...\n> SIGNAL FOUND_\n> 발신자: 내일의 나');save()}
askPick();
askSex();
// 새 버전이 올라오면 앱을 열 때 자동으로 새로고침 (버전마다 한 번만)
async function checkUpdate(){
 if(document.hidden||(document.activeElement&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)))return;
 try{const v=(await (await fetch('version.txt?t='+Date.now(),{cache:'no-store'})).text()).trim();
  if(!/^v\d+$/.test(v)||v===VERSION||sessionStorage.getItem('upd')===v)return;
  sessionStorage.setItem('upd',v);save();location.replace(location.pathname+'?t='+Date.now())}catch(e){}
}
document.addEventListener('visibilitychange',checkUpdate);checkUpdate();
