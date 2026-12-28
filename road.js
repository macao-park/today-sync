// 66칸 성장 길: 해낸 날 하나가 한 걸음. 쉬어도 내려가지 않는다.
(()=>{
const P=[[14,120],[162,102],[34,80],[146,44]],L=[];let tot=0;for(let i=0;i<3;i++){const d=Math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1]);L.push(d);tot+=d}
const at=n=>{let d=tot*n/66;for(let i=0;i<3;i++){if(d<=L[i]||i===2){const k=Math.min(1,d/L[i]);return[P[i][0]+(P[i+1][0]-P[i][0])*k,P[i][1]+(P[i+1][1]-P[i][1])*k]}d-=L[i]}};
window.drawRoad=(cv,day,frame=0)=>{day=Math.max(0,Math.min(66,day));cv.width=180;cv.height=136;const c=cv.getContext('2d'),R=(f,x,y,w,h)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
 const dusk=day>=66;R(dusk?'#f6b37a':'#9fd8f5',0,0,180,136);
 if(dusk)R('#ffe27a',20,16,16,16);else[[20,14,26],[70,28,20]].forEach(([x,y,w])=>{R('#fff',x,y,w,6);R('#fff',x+6,y-3,w-14,3)});
 R(dusk?'#c9707a':'#4a90d0',0,58,180,54);[18,58].forEach(x=>R('#5b6488',x,40,3,28));for(let x=0;x<80;x++)R('#5b6488',x,Math.round(42+18*Math.sin(Math.max(0,Math.min(1,(x-19)/40))*Math.PI)),1,1);R('#5b6488',0,62,80,2);
 for(let y=26;y<136;y++){const half=(y-26)*1.35+8;R(y<40?'#fff':y<64?'#8a7f9e':y<100?'#5d9a5a':'#78c850',Math.round(146-half),y,Math.round(half*2),1)}
 R('#78c850',0,112,180,24);
 // 66 걸음
 for(let i=0;i<=66;i++){const[x,y]=at(i);R('#20243a',Math.round(x)-1,Math.round(y)-1,3,3);R(i<=day?'#ffd23f':'#e6c98a',Math.round(x),Math.round(y),1,1);if(i<=day)R('#ffd23f',Math.round(x)-1,Math.round(y),3,1)}
 [7,21,40,66].forEach(n=>{const[x,y]=at(n),X=Math.round(x),Y=Math.round(y);R('#20243a',X,Y-14,1,13);R(day>=n?'#e8573f':'#c8c8bc',X+1,Y-14,8,5)});
 const[x,y]=at(day),cx=Math.round(x)-8,cy=Math.round(y)-20-(frame%2&&!still()?1:0),tired=day<7;
 if(day>=40){R('#c8463c',cx+2,cy+12,12,4);R('#c8463c',cx,cy+15,16,4);R('#c8463c',cx-1,cy+18,18,2)}
 // 옷을 직접 고른 사람은 그대로, '기본'이면 단계에 따라 바뀐다
 const mine=look(),lk=Object.assign({},mine,mine.cloth==='auto'?{cloth:tired?'sky':day<40?'green':day<66?'sky':'gold'}:{});
 drawMe(c,cx,cy,tired,lk);
 if(tired){R('#7d5a9a',cx+5,cy+9,2,1);R('#7d5a9a',cx+9,cy+9,2,1);[[18,0,5,1],[20,2,1,1],[18,4,5,1]].forEach(([a,b,w,h])=>R('#20243a',cx+a-2,cy+b-4,w,h))}
 if(day>=7){R('#e8573f',cx+4,cy+19,3,1);R('#e8573f',cx+9,cy+19,3,1)}
 if(day>=21&&day<66){R('#20243a',cx-2,cy+11,4,7);R('#e0a53a',cx-1,cy+12,3,5)}
 if(day>=66){[[3,-5,10,1],[1,-4,2,2],[13,-4,2,2],[3,-2,10,1]].forEach(([a,b,w,h])=>R('#ffd23f',cx+a,cy+b,w,h));[[-6,2],[22,6],[-2,-8],[20,-8]].forEach(([a,b])=>{R('#fff',cx+a,cy+b-2,1,5);R('#fff',cx+a-2,cy+b,5,1)})}
  const pet=team()[0];if(pet)drawPet(c,pet,cx<150?cx+17:cx-petW(pet)-2,cy+21-SPR[pet].length,frame);
};
})();
const MARKS=[[7,'운동화'],[21,'배낭'],[40,'망토'],[66,'황금빛 정상']];
const stepText=()=>{const n=Math.min(66,s.count||0),next=MARKS.find(m=>m[0]>n);return n+'번째 걸음'+(next?' · '+next[1]+'까지 '+(next[0]-n)+'걸음':' · 정상 도착!')};
let roadF=0;
function roadCanvas(){const cv=el('canvas','road');cv.setAttribute('role','img');cv.setAttribute('aria-label','성장 길 '+stepText());drawRoad(cv,s.count||0,roadF);return cv}
function roadBox(){drawRoad($('road'),s.count||0,roadF);$('road').setAttribute('aria-label','성장 길 '+stepText());$('steptext').textContent=stepText()}
setInterval(()=>{if(document.hidden||$('p-rec').hidden)return;roadF++;roadBox()},450);
