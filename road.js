// 주간 길: 해낸 날 7일이 한 구간. 퀘스트 하나마다 조금씩 걷는다. 쉬어도 내려가지 않는다.
const WEEKS=10,weekSize=w=>w>=9?3:7;
function roadState(){
 const n=Math.min(66,s.count||0),counted=s.last===s.day&&n>0,prev=counted?n-1:n,list=todays(),done=list.filter(q=>q.done).length;
 if(prev>=66)return{n,w:9,size:3,base:3,pos:3,total:0,done:0};
 const w=Math.floor(prev/7),base=prev-7*w,total=list.length;
 return{n,w,size:weekSize(w),base,pos:base+(total?done/total:0),total,done}
}
function roadText(r){
 if(r.n>=66&&r.pos>=r.size)return '66일 완주! 정상에 도착했어요';
 if(!r.total)return '퀘스트를 등록하면 걸을 수 있어요';
 const left=r.total-r.done,toEnd=r.size-r.base-1;
 if(!left)return toEnd?'오늘 칸 도착! 보물상자까지 '+toEnd+'칸':(r.w+1)+'주차 완주!';
 return '오늘 칸까지 퀘스트 '+left+'개'
}
function paintRoad(cv,r,pos,frame){
 cv.width=180;cv.height=72;const c=cv.getContext('2d'),R=(f,x,y,w,h)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
 const SKY=['#9fd8f5','#bfe6c8','#ffd9a0','#c9b8f0','#f6b3b3','#9fd8f5','#bfe6c8','#ffd9a0','#7a78b8','#f6b37a'];
 R(SKY[r.w],0,0,180,72);[[24,8,22],[108,14,18]].forEach(([x,y,w])=>{R('#fff',x,y,w,4);R('#fff',x+5,y-2,w-10,2)});
 const X=i=>16+i*(140/r.size),Y=i=>62-i*(22/r.size);
 for(let x=0;x<180;x++){const i=Math.max(0,Math.min(r.size,(x-16)/(140/r.size))),y=Math.round(Y(i));R('#78c850',x,y,1,72-y);R('#4f8f43',x,y,1,2)}
 for(let i=1;i<=r.size;i++){const x=Math.round(X(i)),y=Math.round(Y(i)),got=pos>=i;R('#20243a',x-5,y-1,11,5);R(got?'#ffd23f':'#f4f4ea',x-4,y,9,3);if(got){R('#fff',x-1,y-4,1,3);R('#fff',x-2,y-3,3,1)}}
 // 오늘 퀘스트만큼의 작은 점
 if(r.total>1&&r.base<r.size)for(let k=1;k<r.total&&r.total<=10;k++){const i=r.base+k/r.total,x=Math.round(X(i)),y=Math.round(Y(i));R('#20243a',x-1,y,3,3);R(pos>=i-.001?'#ffd23f':'#fff',x,y+1,1,1)}
 // 끝의 보물상자
 const bx=Math.round(X(r.size))+8,by=Math.round(Y(r.size))-9,open=pos>=r.size;
 R('#20243a',bx,by,13,10);R('#b8722c',bx+1,by+1,11,8);R('#ffd23f',bx+1,by+4,11,2);R('#ffd23f',bx+5,by+3,3,4);
 if(open){R('#20243a',bx,by-4,13,3);R('#b8722c',bx+1,by-3,11,1);R('#fff',bx+2,by-8,1,3);R('#fff',bx+10,by-9,1,4);R('#ffd23f',bx+6,by-10,1,5)}
 const moving=Math.abs(pos-r.pos)>.001,hop=still()?0:moving?(frame%2)*3:frame%2;
 const cx=Math.round(X(pos))-8,cy=Math.round(Y(pos))-20-hop,n=r.n;
 if(n>=40){R('#c8463c',cx+2,cy+12,12,4);R('#c8463c',cx,cy+15,16,4)}
 // 옷을 직접 고른 사람은 그대로, '기본'이면 단계에 따라 바뀐다
 const mine=look(),lk=Object.assign({},mine,mine.cloth==='auto'?{cloth:n<7?'sky':n<40?'green':n<66?'sky':'gold'}:{});
 const pet=team()[0];if(pet)drawPet(c,pet,cx-petW(pet),cy+21+hop-SPR[pet].length,frame);
 drawMe(c,cx,cy,false,lk);
 if(n>=21&&n<66){R('#20243a',cx-2,cy+11,4,7);R('#e0a53a',cx-1,cy+12,3,5)}
 if(n>=66)[[3,-5,10,1],[1,-4,2,2],[13,-4,2,2],[3,-2,10,1]].forEach(([a,b,w,h])=>R('#ffd23f',cx+a,cy+b,w,h));
}
let roadF=0,roadPos=null,roadWeek=-1,roadAnim=0;
function drawWeek(){const r=roadState();paintRoad($('road'),r,roadPos??r.pos,roadF)}
function roadBox(){
 const r=roadState(),cv=$('road');
 $('roadtitle').textContent=(r.w+1)+'주차 길';$('roadtext').textContent=roadText(r);cv.setAttribute('aria-label',(r.w+1)+'주차 길, '+roadText(r));
 const from=roadWeek===r.w&&roadPos!==null?roadPos:r.pos;roadWeek=r.w;cancelAnimationFrame(roadAnim);
 if(still()||Math.abs(from-r.pos)<.001){roadPos=r.pos;drawWeek()}
 else{let t0;const step=t=>{t0??=t;const k=Math.min(1,(t-t0)/1100);roadPos=from+(r.pos-from)*k;roadF=Math.floor(t/130);drawWeek();if(k<1)roadAnim=requestAnimationFrame(step)};roadPos=from;drawWeek();roadAnim=requestAnimationFrame(step)}
 const n=r.n,full=n>=66?WEEKS:Math.floor(n/7),box=$('weeks');
 box.replaceChildren(...Array.from({length:WEEKS},(_,i)=>el('i',i<full?'got':i===full?'now':'',i<full?'★':String(i+1))));
 $('steptext').textContent='해낸 날 '+n+'일 · '+full+'주 완주'
}
setInterval(()=>{if(document.hidden||$('p-today').hidden)return;roadF++;drawWeek()},450);
function weekDone(){
 const n=s.count;if(n>66||(n%7&&n!==66))return;const w=n===66?10:n/7;s.food+=3;
 popup('crown',w+'주차 완주!','보물상자를 열었어요. 간식 3개를 받았어요.\n해낸 날 '+n+'일, 정말 잘 걸어왔어요.')
}
// 시작 화면: 다른 스크립트가 모두 실행된 뒤에 시작
addEventListener('DOMContentLoaded',()=>{
 const sp=$('splash');if(!sp)return;const cv=$('splashme'),c=cv.getContext('2d');let f=0;
 const lines=['신발 끈 묶는 중','펫 깨우는 중','오늘의 운세 뽑는 중','간식 챙기는 중'];
 $('splashtext').textContent=lines[Math.floor(Math.random()*lines.length)];
 const paint=()=>{c.clearRect(0,0,24,28);drawMe(c,4,6-(still()?0:f%2*2),f%8===7);f++};paint();const t=setInterval(paint,220);
 const gone=()=>{clearInterval(t);sp.classList.add('out');setTimeout(()=>sp.remove(),350)};
 sp.onclick=gone;setTimeout(gone,1400);
});
