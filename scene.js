// 마을 화면: 배경·낮밤·말풍선·움직임·꾸미기·펫 동행/진화

/* ---------- 캐릭터 꾸미기 ---------- */
const STYLES=[['bob','단발',1],['short','숏컷',1],['long','긴 머리',3],['pony','포니테일',5],['bun','똥머리',8],['twin','양갈래',12]];
const STYLES_M=[['m_basic','기본',1],['m_two','투블럭',1],['m_perm','펌',3],['m_part','가르마',5],['m_spike','삐죽머리',8]];
const styleList=()=>look().sex==='m'?STYLES_M:STYLES;
const MALE=["....kkkkkkkk....","..kkhhhhhhhhkk..",".khhhhHHHhhhhhk.",".khhHHhhhhhhhhk.",".khhhhhhhhhhhhk.",".khhsssshhsshhk.",".khsssssssssshk.",".khsswkssswkshk.",".ksSskkssskksSk.","..kspsssssspsk..","..kssssmmssssk..","...kkssssssskk..",".....kjwwjk.....","....kjjwwjjk....","...ksjjwwjjsk...","...ksjjjjjjsk..."];
const HAIRS=[['갈색','#7a4a32','#b9774c',1],['검정','#2b2b38','#4a4a62',1],['금발','#d9a441','#f6d77a',3],['빨강','#a83f35','#d9705a',5],['분홍','#d9799f','#f4aac6',8],['민트','#3f9c93','#82d4c8',12],['은색','#a9adc4','#e4e6f4',15],['라벤더','#8f74c8','#c4aef0',20]];
const CLOTHS=[['auto','기본',null,0],['red','빨강',{j:'#d9534f',b:'#333a52'},0],['green','초록',{j:'#4e9a5a',b:'#4a4438'},0],['sky','하늘',{j:'#5fb4de',b:'#3d5a8a'},0],['pink','분홍',{j:'#f08fb0',b:'#6a5a78'},0],['yellow','노랑',{j:'#f2c230',b:'#4b6fb0'},0],['purple','보라',{j:'#9b6fd0',b:'#3b3b4a'},10],['gold','황금',{j:'#ffd23f',b:'#8a5a3a'},20]];
const ACCS=[['none','없음'],['glasses','안경'],['ribbon','리본'],['cap','모자'],['headset','헤드셋']];
const look=()=>Object.assign({style:'bob',hair:0,cloth:'auto',acc:'none'},s.look);
function meRows(style,blink,male){
 const r=(male?[...MALE.map(x=>x.replace(/S/g,'s')),...ME.slice(16)]:ME).map(x=>[...x]);
 if(style==='m_two')for(let y=5;y<=8;y++)[2,13].forEach(x=>{if(r[y][x]==='h')r[y][x]='x'});
 if(style==='m_part')[[2,9],[3,9],[4,8],[5,8]].forEach(([y,x])=>r[y][x]='s');
 if(style==='short')for(let y=9;y<=12;y++)[0,1,2,3,12,13,14,15].forEach(x=>{if('hk'.includes(r[y][x]))r[y][x]=(y===9&&(x===3||x===12))?'s':'.'});
 if(style==='long')for(let y=11;y<=16;y++){const edge=y===16;[0,15].forEach(x=>r[y][x]='k');[1,2,13,14].forEach(x=>r[y][x]=edge?'k':'h')}
 if(blink){r[7]=r[7].map(c=>'wk'.includes(c)?'s':c)}
 return r.map(x=>x.join(''))
}
function drawMe(c,x,y,blink,lk){
 lk=lk||look();const hc=HAIRS[lk.hair]||HAIRS[0],cl=CLOTHS.find(v=>v[0]===lk.cloth),o=outfit();
 const pal=Object.assign({h:hc[1],H:hc[2]},lk.cloth==='auto'?(o&&o[2]):cl&&cl[2]);
 if(lk.style==='pony')draw(c,["kk...","khk..","khhk.",".khhk",".khhk",".khhk","..khk","..kk."],x+14,y+4,pal);
 if(lk.style==='twin'){const t=[".kk","khk","khk","khk","khk",".kk"];draw(c,t,x-2,y+7,pal);draw(c,t.map(r=>[...r].reverse().join('')),x+15,y+7,pal)}
 if(lk.style==='bun')[x,x+11].forEach(bx=>draw(c,[".kkk.","khHhk","khhhk",".kkk."],bx,y-2,pal));
 const male=lk.sex==='m';
 if(lk.style==='m_spike')draw(c,[".k...k...k..",".hk.khk.khk.","khhkhhhkhhhk"],x+2,y-2,pal);
 if(lk.style==='m_perm')draw(c,["..kk..kk..kk..",".khHkkhHkkhHk.","khhhhhhhhhhhhk"],x+1,y-2,pal);
 draw(c,meRows(lk.style,blink,male),x,y,pal);
 if(lk.acc==='glasses')draw(c,["kkkk..kkkk","k..kkkk..k","k..k..k..k","kkkk..kkkk"],x+3,y+6);
 if(lk.acc==='ribbon')draw(c,["rr.rr","rrrrr","rr.rr"],x+10,y);
 if(lk.acc==='cap')draw(c,["....kkkkkkkk....","..kkrrrrrrrrkk..",".krrrrwwwrrrrrk.",".krrrrrrrrrrrrk.",".kkkkkkkkkkkkkkkkk"],x,y-1);
 if(lk.acc==='headset'){draw(c,["..kkkkkkkkkk..",".k..........k."],x+1,y-1);[x-1,x+14].forEach(hx=>draw(c,["kkk","krk","krk","kkk"],hx,y+6))}
}

/* ---------- 펫: 성장·진화·동행 ---------- */
const EVOLVED={gecko:['드래곤 게코',{y:'#4fd1a5',Y:'#a6f0c6'}],parrot:['무지개 앵무새',{g:'#4aa8ff',G:'#8a5cf0',d:'#ffd23f'}],turtle:['등대 거북이',{G:'#4b6fb0',g:'#8fd6e8'}],cat:['별빛 고양이',{n:'#8a7ad9',P:'#ffd27a'}],shrimp:['수호 새우',{c:'#ffd23f',P:'#ff8a5c'}],dog:['썬더 강아지',{e:'#ffd23f',c:'#4aa8ff'}],axolotl:['구름 우파루파',{P:'#bfe3ff',r:'#8a5cf0'}],hamster:['번개 햄스터',{y:'#ffe14a',P:'#ff8a5c'}],rabbit:['달토끼',{e:'#d9c8ff',P:'#ffd27a'}],hedgehog:['별가시 고슴도치',{n:'#3f7fb0',h:'#ffe14a'}]};
const petName=p=>stage(p.id)===2?EVOLVED[p.id][0]:p.n;
const petW=id=>Math.max(...SPR[id].map(r=>r.length));
const WING=["ww....","wwww..",".wwwww","..wwww","....ww"];
function drawPet(c,id,x,y,f){
 const st=stage(id),w=petW(id),h=SPR[id].length;
 if(st===2){const up=(f||0)%2;draw(c,WING,x-5,y+1-up);draw(c,WING.map(r=>[...r].reverse().join('')),x+w-1,y+1-up)}
 draw(c,SPR[id],x,y,st===2?EVOLVED[id][1]:null);
 if(st===1)draw(c,["r.r","rrr","r.r"],x+1,y-2);
 if(st===2){draw(c,["d.d.d","ddddd"],x+3,y-3);c.fillStyle='#fff27a';[[w+4,-2],[-6,h-2],[w+2,h]].forEach(([a,b],i)=>{if(((f||0)+i)%3){c.fillRect(x+a,y+b-1,1,3);c.fillRect(x+a-1,y+b,3,1)}})}
}
function petIcon(id){const cv=el('canvas'),size=Math.max(petW(id),SPR[id].length)+(stage(id)===2?12:4);cv.width=cv.height=size;drawPet(cv.getContext('2d'),id,Math.floor((size-petW(id))/2),Math.floor((size-SPR[id].length)/2)+1,1);return cv}
const team=()=>(s.team||s.pets.slice(0,3)).filter(id=>s.pets.includes(id)).slice(0,4);

/* ---------- 배경 ---------- */
const BGS=[['sea','광안리 바닷가',1],['park','벚꽃 공원',8],['roof','도시 옥상',22],['space','별빛 관측소',45]];
const bgKey=()=>{const open=BGS.filter(b=>dayNo()>=b[2]);return (open.find(b=>b[0]===s.bg)||open[open.length-1])[0]};
const isNight=()=>{const h=new Date().getHours();return h<6||h>=18};
function background(m,R,night){
 const bg=bgKey(),sky=(a,b)=>R(0,0,180,72,night?b:a);
 const clouds=()=>[[14,12,30],[116,22,38],[70,8,22]].forEach(([x,y,w])=>{R(x,y,w,6,'#fff');R(x+6,y-3,w-14,3,'#fff')});
 const stars=()=>{R(112,9,10,10,'#ffe7b0');for(let i=0;i<26;i++)R((i*41)%176,(i*17)%40,1,1,'#fff')};
 if(bg==='sea'){
  sky('#9fd8f5','#1b1d48');night?stars():clouds();R(0,46,180,22,night?'#1d3566':'#4a90d0');
  const br=night?'#8fa0d8':'#5b6488';[34,142].forEach(x=>R(x,20,4,32,br));R(0,42,180,2,br);
  for(let x=0;x<180;x+=2){const d=Math.min(Math.abs(x-35),Math.abs(x-143));const t=x>35&&x<143?20+19*Math.sin((x-35)/108*Math.PI):20+Math.min(20,d*.6);R(x,Math.round(t),2,1,br)}
  if(night)for(let x=4;x<180;x+=9)R(x,41,2,2,['#ffd27a','#ff8ab0','#8ff0c0'][x%3]);
  for(let i=0;i<20;i++)R((i*47)%176,52+(i*11)%14,6,1,night?'#4a6ab0':'#bfe3ff');
  R(0,68,180,4,night?'#8f8560':'#f2dfa0');R(0,72,180,56,night?'#2f5c46':'#78c850');
  R(56,72,68,56,night?'#8a785a':'#e6c98a');
  R(6,80,34,24,night?'#8d86a0':'#fff4dc');R(3,70,40,12,night?'#8a3a40':'#d9534f');R(19,90,9,14,'#7a4a32');[9,30].forEach(x=>R(x,86,7,7,night?'#ffe27a':'#6fb7e8'));
  R(160,94,5,8,'#7a4a32');R(153,82,19,14,night?'#1d4a2c':'#2f7d3f');R(157,77,11,6,night?'#1d4a2c':'#2f7d3f')
 }else if(bg==='park'){
  sky('#bfe6f8','#24245a');night?stars():clouds();R(0,56,180,16,night?'#3a4a6a':'#a9d6a0');R(0,72,180,56,night?'#2f5c46':'#8fd068');R(56,72,68,56,night?'#8a785a':'#ecd7a4');
  [[8,58],[38,50],[136,52],[162,60]].forEach(([x,y])=>{R(x+7,y+18,5,28,'#7a4a32');const p=night?'#a86a98':'#f7b6cd',q=night?'#c488b0':'#ffd4e2';R(x,y+4,20,18,p);R(x+3,y,14,6,p);R(x+4,y+4,6,5,q);R(x+12,y+12,5,4,q)});
  for(let i=0;i<24;i++)R((i*43)%176,30+(i*29)%92,2,1,'#f7b6cd');
  if(night)[48,130].forEach(x=>{R(x,80,2,24,'#55536a');R(x-2,76,6,6,'#ffe27a')})
 }else if(bg==='roof'){
  sky('#ffd9a8','#141638');night?stars():clouds();
  for(let i=0;i<9;i++){const x=i*21-2,h=20+(i*37)%34;R(x,76-h,18,h,night?'#2b2f5c':'#9a8fb4');for(let y=80-h;y<72;y+=7)for(let k=3;k<15;k+=6)R(x+k,y,2,3,night&&(i+y+k)%3?'#ffd27a':'#e8e0f4')}
  R(0,76,180,52,night?'#4a4a62':'#b8b4bc');for(let x=0;x<180;x+=16)R(x,76,2,14,'#6a6678');R(0,76,180,2,'#6a6678');R(0,89,180,2,'#6a6678');
  R(14,96,16,14,'#8a5a3a');R(12,86,20,12,'#4e9a5a');R(150,98,20,12,'#d9534f');R(154,94,12,4,'#d9534f')
 }else{
  sky('#6a72c8','#0b0c26');for(let i=0;i<44;i++)R((i*53)%178,(i*31)%68,1,1,'#fff');R(138,10,16,16,'#f2a541');R(132,17,28,2,'#ffd27a');R(20,14,8,8,'#8fd6e8');
  R(0,72,180,56,night?'#3a3a5c':'#6a6a90');for(let i=0;i<14;i++)R((i*47)%170,80+(i*23)%44,8,2,night?'#2b2b48':'#55557a');
  R(8,52,34,24,'#c8c8dc');R(12,44,26,10,'#8fd6e8');R(24,36,3,10,'#c8c8dc');R(20,62,9,14,'#4a4a62');R(150,56,4,30,'#c8c8dc');R(154,56,16,9,'#d9534f')
 }
}

/* ---------- 마을 그리기 (움직임) ---------- */
let frameNo=0;
const WALK=[0,0,1,3,5,7,8,8,8,7,5,3,1,0,0,0,-1,-3,-5,-7,-8,-8,-8,-7,-5,-3,-1,0];
const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function scene(){
 const m=$('map').getContext('2d'),R=(x,y,w,h,f)=>{m.fillStyle=f;m.fillRect(x,y,w,h)},L=level(),f=frameNo,dx=still()?0:WALK[f%WALK.length],bob=still()?0:f%2;
 background(m,R,isNight());
 const x=82+dx,y=98-(dx&&bob?1:0);
 R(x-2,116,20,3,'rgba(0,0,0,.22)');
 if(L>=10){const c=COL[s.route]||'#d9534f';R(x+2,y+12,12,4,c);R(x,y+15,16,4,c);R(x-1,y+18,18,2,c)}
 if(allClear())cheer(m);
 drawMe(m,x,y,f%11===10);
 if(L>=5){R(x+3,y+1,10,2,'#6fd6e8');R(x+2,y+2,2,3,'#6fd6e8')}
 if(L>=20){R(x+3,y-5,10,1,'#ffd27a');R(x+1,y-4,2,2,'#ffd27a');R(x+13,y-4,2,2,'#ffd27a');R(x+3,y-2,10,1,'#ffd27a')}
 const slots=[-26,22,-48,44];
 team().forEach((id,i)=>{const px=82+dx+slots[i],hop=still()?0:((f+i*2)%6===0?3:(f+i)%2);R(px+2,118,petW(id)-4,2,'rgba(0,0,0,.2)');drawPet(m,id,px,119-SPR[id].length-hop,f+i)});
 $('daychip').textContent='DAY '+dayNo();
 $('bubble').textContent=words();$('bubble').style.left=Math.max(30,Math.min(70,(x+8)/180*100))+'%'
}
setInterval(()=>{if(document.hidden||$('p-today').hidden)return;frameNo++;scene()},450);

/* ---------- 말풍선 ---------- */
const TALK=[[5,11,['좋은 아침! 오늘도 반가워','기지개 쭉, 천천히 시작해요','아침 물 한 잔 어때요?','오늘의 너, 벌써 멋져','햇살이 네 편이래']],
[11,14,['점심은 맛있게 먹었어?','맛있는 거 먹고 힘내자','잠깐 산책 어때요?','반나절이나 해냈어!','너랑 있으면 든든해']],
[14,18,['졸리면 스트레칭 한 번!','천천히 가도 괜찮아','하나만 더 해볼까?','달콤한 게 당기는 시간','지금도 충분히 잘하고 있어']],
[18,22,['오늘 하루 수고했어','저녁 바람이 좋다','네가 해낸 걸 난 알아','맛있는 저녁 먹기!','집에 오니 좋다, 그치?']],
[22,5,['이제 푹 쉬어도 돼','오늘도 고마웠어','좋은 꿈 꿔요','폰은 살짝 내려놓기','내일도 여기서 기다릴게']]];
let talkShift=0;
// 특정 시간·요일에만 하는 말: [시작시, 끝시, 요일(null=매일), 대사]
const MOMENT=[
 [11,12,null,['배고프다… 점심 언제야?','내 배에서 소리 났어','점심 뭐 먹지? 중대 사안','밥 생각에 집중이 안 돼']],
 [13,14,null,['밥 먹으니 눈이 감겨…','식곤증은 내 잘못 아냐','딱 10분만 눕고 싶다']],
 [15,16,null,['당 떨어졌어. 비상이야','과자가 날 부르고 있어','커피 한 잔은 예의지']],
 [17,18,[1,2,3,4,5],['퇴근… 퇴근이 보인다','시계가 고장 났나 봐','칼퇴는 과학이야']],
 [18,19,null,['저녁 메뉴 회의 소집!','배꼽시계 정각입니다']],
 [22,24,null,['야식은… 참자. 아마도','치킨 생각한 거 아니지?','5분만 더 보고 잘 거지?']],
 [5,11,[1],['월요일이 또 왔네…','주말 어디 갔어?']],
 [9,18,[5],['금요일이다!!','오늘은 발걸음이 가벼워']],
 [9,22,[0,6],['주말엔 눕는 게 국룰','이불이 날 안 놔줘']]];
const SILLY=['나 방금 아무 생각 안 했어','양말 한 짝은 어디 갔을까','왕이 넘어지면? 킹콩',
 '소가 계단을 오르면? 소오름','딸기가 직장을 잃으면? 딸기시럽','바나나가 웃으면? 바나나킥',
 '게코는 눈을 핥는대. 부럽진 않아','새우는 허리가 괜찮을까?','숨쉬기 운동은 이미 했어',
 '내 특기는 가만히 있기','오늘 앞머리 좀 괜찮지?','방금 하품한 거 옮았지?','충전 중이야. 말 걸지 마… 농담'];
function words(){const now=new Date(),h=now.getHours(),n=dayNo()+talkShift,
  list=(TALK.find(([a,b])=>a<b?h>=a&&h<b:h>=a||h<b))[2],
  mo=MOMENT.find(([a,b,w])=>h>=a&&h<b&&(!w||w.includes(now.getDay())));
 // 그 시간대 대사가 있으면 먼저 보여 주고, 누를 때마다 시시한 말과 번갈아
 if(mo&&talkShift%2===0)return mo[3][(dayNo()+talkShift/2)%mo[3].length];
 if(allClear()&&(h+talkShift)%3===0)return '올클리어라니, 최고야!';
 if(mo||(h+n)%2===0)return SILLY[(h+n*5)%SILLY.length];
 return list[(h+n)%list.length]}

/* ---------- 두 개의 방: 1일차의 나 vs 오늘의 나 ---------- */
// [필요한 '해낸 날', 달라지는 점]
const ROOMS=[[0,'커튼 닫힌 어두운 방'],[1,'커튼이 열렸어요'],[7,'바닥이 치워지고 침대가 정돈됐어요'],[21,'화분이 생겼어요'],[40,'책장과 스탠드가 들어왔어요'],[66,'노을 드는 완성된 방']];
const roomStage=()=>ROOMS.reduce((a,[need],i)=>(s.count||0)>=need?i:a,0);
function drawRoom(cv,stage){cv.width=72;cv.height=92;const c=cv.getContext('2d');c.imageSmoothingEnabled=false;
 const R=(col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 R(stage>=5?'#f6dcb0':stage?'#dfe8ea':'#59618a',0,0,72,64);R(stage?'#c99b6c':'#4a4560',0,64,72,28);
 // 창문과 커튼
 R('#20243a',24,8,30,26);R(stage>=5?'#f2a541':stage?'#9fd4f5':'#2b3157',26,10,26,22);
 if(stage>=5){R('#ffe27a',34,22,10,10);R('#e8573f',26,28,26,4)}else if(stage){R('#fff',30,14,9,3);R('#fff',42,19,7,3)}
 if(stage){R('#c8463c',20,7,6,29);R('#c8463c',52,7,6,29)}else{R('#3a3f66',26,10,12,22);R('#33385c',40,10,12,22)}
 // 침대
 R('#7a5a44',0,56,22,16);if(stage>=2){R('#8fb4ee',0,54,22,10);R('#fff',2,50,9,5)}else{R('#6d7290',0,55,23,9);R('#8a8fa8',5,52,9,5);R('#8a8fa8',14,60,12,7)}
 // 어질러진 바닥
 if(stage<2)[[8,80,9,4,'#8a8fa8'],[50,76,8,6,'#d8d8d0'],[58,84,10,3,'#7d5a9a'],[24,86,6,4,'#d8d8d0'],[46,85,4,4,'#c8463c']].forEach(([x,y,w,h,k])=>R(k,x,y,w,h));
 else R('#e8b98a',16,76,40,12);
 if(stage>=3){R('#2f7d46',60,44,8,10);R('#4caf50',58,48,12,6);R('#4caf50',62,40,4,6);R('#b5653a',60,54,8,9)}
 if(stage>=4){R('#7a5a44',2,12,16,30);[14,24,34].forEach(y=>{['#c8463c','#3f6fb5','#e0a53a','#4caf50'].forEach((k,i)=>R(k,4+i*3,y,2,7))});R('#20243a',68,26,1,20);R('#ffe27a',65,22,7,6)}
 if(stage>=5){R('#20243a',59,8,10,12);R('#ffe27a',61,10,6,6);R('#e0a53a',63,16,2,3);[[8,6],[66,36],[18,48],[55,58]].forEach(([x,y])=>{R('#fff',x,y-2,1,5);R('#fff',x-2,y,5,1)})}
 // 캐릭터: 처음엔 처진 어깨와 다크서클
 const tired=!stage;c.save();c.translate(20,tired?46:42);c.scale(2,2);drawMe(c,0,0,tired);c.restore();
 if(tired){R('#7d5a9a',30,64,4,2);R('#7d5a9a',38,64,4,2);R('#20243a',28,44,2,4);R('#20243a',42,43,2,5);R('#fff',54,42,6,1);R('#fff',56,44,2,1);R('#fff',54,46,6,1);
  c.fillStyle='rgba(20,28,70,.28)';c.fillRect(0,0,72,92)}
 else if(team().length)drawPet(c,team()[0],52,72,0);
 c.strokeStyle='#20243a';c.lineWidth=2;c.strokeRect(1,1,70,90)}
function doors(){const d=el('div','doors'),now=roomStage();
 [['1일차의 나',0],[now?'오늘의 나 · '+s.count+'일 해냄':'오늘의 나',now]].forEach(([label,st])=>{const f=el('figure'),cv=el('canvas');drawRoom(cv,st);cv.setAttribute('role','img');cv.setAttribute('aria-label',label+', '+ROOMS[st][1]);f.append(cv,el('figcaption','',label));d.append(f)});
 return d}
function roomBox(){
 const now=roomStage(),next=ROOMS[now+1];
 $('rooms').replaceChildren(el('b','','두 개의 방'),doors(),el('div','sub',next?'하루에 퀘스트 하나. '+(next[0]-(s.count||0))+'일 더 해내면 방이 또 달라져요.':'66일을 해냈어요. 완성!'));
 if(now>(s.room||0)){s.room=now;save();popup('doors','방이 달라졌어요!',ROOMS[now][1]+'.')}
}

/* ---------- 꾸미기 패널 ---------- */
let dressing=false;
function wardrobe(){
 const box=$('wardrobe');box.hidden=!dressing;if(!dressing)return;
 const lk=look(),set=(k,v)=>{s.look=Object.assign(look(),{[k]:v});save();render()};
 const row=(title,items)=>{const d=el('div');d.append(el('div','sub',title),...items);return d};
 const chip=(label,on,fn,off)=>{const b=el('button','chip'+(on?' on':''),label);b.setAttribute('aria-pressed',!!on);b.disabled=!!off;b.onclick=fn;return b};
 const cv=el('canvas');cv.width=24;cv.height=26;drawMe(cv.getContext('2d'),4,4);cv.className='me';
 const mine=team();
 box.replaceChildren(el('b','','꾸미기'),cv,
  row('캐릭터',[['f','여자'],['m','남자']].map(([k,n])=>chip(n,(lk.sex||'f')===k,()=>pickSex(k)))),
  row('머리 모양 · 레벨이 오르면 늘어나요',styleList().map(([k,n,need])=>{const off=level()<need&&lk.style!==k;return chip(off?'*** (Lv.'+need+')':n,lk.style===k,()=>set('style',k),off)})),
  row('머리색',HAIRS.map((h,i)=>{const off=level()<h[3]&&lk.hair!==i,b=chip(off?'Lv.'+h[3]:'',lk.hair===i,()=>set('hair',i),off);b.style.background=off?'#d8d8d0':h[1];b.classList.add('swatch');b.setAttribute('aria-label',off?'잠김':h[0]);return b})),
  row('옷',CLOTHS.map(([k,n,,need])=>chip((s.clears||0)<need?n+' (올클 '+need+')':n,lk.cloth===k,()=>set('cloth',k),(s.clears||0)<need))),
  row('액세서리',ACCS.map(([k,n])=>chip(n,lk.acc===k,()=>set('acc',k)))),
  row('함께 걷는 펫 (최대 4)',s.pets.length?PETS.filter(p=>s.pets.includes(p.id)).map(p=>chip(petName(p),mine.includes(p.id),()=>{if(mine.includes(p.id))s.team=mine.filter(i=>i!==p.id);else if(mine.length<4)s.team=[...mine,p.id];else{popup('bang','자리가 꽉 찼어요','펫은 4마리까지 함께 걸어요. 한 마리를 먼저 빼 주세요.');return}save();render()})):[el('div','sub','아직 펫이 없어요. 스탯 30이 되면 첫 펫을 만나요.')]),
  row('배경',BGS.map(([k,n,day])=>chip(dayNo()<day?'*** (DAY '+day+')':n,bgKey()===k,()=>{s.bg=k;save();render()},dayNo()<day))))
}


function levelGift(){
 const L=level();if(s.lv&&L>s.lv){const got=[...styleList().filter(v=>v[2]>s.lv&&v[2]<=L).map(v=>v[1]),...HAIRS.filter(v=>v[3]>s.lv&&v[3]<=L).map(v=>v[0]+' 머리색')];if(got.length)popup('crown','꾸미기 새 항목!','Lv.'+L+' 달성: '+got.join(', '))}
 s.lv=Math.max(L,s.lv||1)
}

/* ---------- 설명 · 만든이 ---------- */
const VERSION='v35';
function helpFlame(){popup('flame','불꽃은 뭐예요?','매일 퀘스트를 1개 이상 끝내면 불꽃이 이어지고 연속 일수가 올라가요.\n\n휴식권: 쉰 날만큼 자동으로 써서 불꽃을 지켜요. 7일 연속마다 1장 (최대 5장).\n\n불꽃이 꺼져도 3일 안에 하루 퀘스트 3개를 끝내면 되살아나요.\n\n7일 연속: 애완 새우 · 30일 연속: 전설 펫 알')}
function helpBoss(){popup('bang','주간 보스는 뭐예요?','이번 주에 물리칠 상대예요. 퀘스트 1개를 끝낼 때마다 데미지 1.\n\n15번 공격해 물리치면 휴식권 1장과 랜덤 상자를 받아요.\n\n월요일마다 새 보스가 나타나요. 못 잡아도 벌칙은 없어요.')}
function about(){
 popup(null,'안녕, 마카오박이에요','거창한 목표보다 오늘의 작은 일 하나가 하루를 바꾼다고 믿어요.\n\n물 한 잔, 설거지 한 번, 짧은 산책. 그런 소소한 행복을 차곡차곡 모으면 어느새 펫도 자라고 나도 자라 있을 거예요.\n\n하루쯤 쉬어도 괜찮아요. 불씨는 남아 있으니까요.\n오늘도 당신의 모험을 응원해요.\n\n'+VERSION);
 $('dlg').prepend(maker())
}
function maker(){const cv=el('canvas');cv.width=44;cv.height=28;const c=cv.getContext('2d');drawMe(c,6,5,false,{style:'bun',hair:0,cloth:'yellow',acc:'glasses'});draw(c,SPR.gecko,25,15);draw(c,[".r.r.","rrrrr",".rrr.","..r.."],28,5);return cv}

/* ---------- 웃음 한 스푼 ---------- */
const GAGS=[['왕이 넘어지면?','킹콩'],['오리가 얼면?','언덕'],['자동차를 톡 치면?','카톡'],['소가 계단을 오르면?','소오름'],['딸기가 직장을 잃으면?','딸기시럽'],['반성문을 영어로 하면?','글로벌'],['아몬드가 죽으면?','다이아몬드'],['신발이 화나면?','신발끈'],['세상에서 가장 뜨거운 바다는?','열바다'],['도둑이 제일 싫어하는 아이스크림은?','누가바'],['세상에서 제일 지루한 중학교는?','로딩중'],['고기를 먹으면 따라오는 개는?','이쑤시개'],['엄마가 길을 잃으면?','맘마미아'],['물고기의 반대말은?','불고기'],['개가 사람을 가르치면?','개인지도'],['비가 자기소개를 하면?','나비야'],['깨가 죽으면?','주근깨'],['콩이 바쁘면?','콩비지'],['소나무가 삐지면?','칫솔'],['토끼가 쓰는 빗은?','래빗'],['병아리가 제일 잘 먹는 약은?','삐약'],['추장보다 높은 사람은?','고추장. 그보다 높으면 초고추장'],['세상에서 가장 빠른 닭은?','후다닥'],['먹을수록 덜덜 떨리는 음식은?','추어탕'],['왕에게 공을 던지면?','송구'],['가장 가난한 왕은?','최저임금'],['할아버지가 좋아하는 돈은?','할머니'],['바나나가 웃으면?','바나나킥'],['자가용의 반대말은?','커용'],['아이스크림이 교통사고를 당한 이유는?','차가 와서']];
const LAUGH=['…풉','(게코가 혼자 빵 터졌다)','미안해요, 참을 수가 없었어요','웃었죠? 방금 웃었죠?','(앵무새가 고개를 저었다)','이건 좀 자신 있었는데'];
const GAG_MAX=3; /* 하루에 볼 수 있는 개수 */
const gagUsed=()=>s.gagDay===today()?s.gagN:0;
const gagFull={x:true,key:'gecko',title:'오늘의 웃음은 다 먹었어요',text:'하루 '+GAG_MAX+'스푼까지예요. 내일 새로 채워 둘게요.',choices:[]};
function gag(){
 if(gagUsed()>=GAG_MAX)return gagFull;
 const i=(s.gag||0)%GAGS.length,[q,a]=GAGS[i];
 const reveal=()=>{s.gagN=gagUsed()+1;s.gagDay=today();s.gag=i+1;save();const left=GAG_MAX-s.gagN;
  queue.unshift({x:true,key:'gecko',title:a+'!',text:LAUGH[i%LAUGH.length]+'\n\n'+(left?'오늘 남은 웃음 '+left+'스푼':'오늘의 웃음은 여기까지! 내일 또 만나요.'),choices:left?[['한 스푼 더',()=>queue.unshift(gag())]]:[]})};
 return {x:true,key:'gecko',title:'웃음 한 스푼 ('+(gagUsed()+1)+'/'+GAG_MAX+')',text:q,choices:[['정답 보기',reveal]]}
}
function openGag(){queue.push(gag());if($('modal').style.display!=='flex')next()}

/* 남녀 캐릭터 */
function pickSex(k){s.look=Object.assign(look(),{sex:k,style:k==='m'?'m_basic':'bob'});save();render()}
function sexIcon(){const cv=el('canvas');cv.width=44;cv.height=24;const x=cv.getContext('2d');drawMe(x,3,3,false,{sex:'f',style:'bob',hair:0,cloth:'pink',acc:'none'});drawMe(x,25,3,false,{sex:'m',style:'m_basic',hair:1,cloth:'sky',acc:'none'});return cv}
function askSex(){if(s.look||s.count||total())return;popup('sexpick','캐릭터를 골라 주세요','나중에 「꾸미기」에서 바꿀 수 있어요.',[['여자',()=>pickSex('f')],['남자',()=>pickSex('m')]])}
