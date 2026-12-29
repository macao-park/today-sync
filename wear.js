// 가방의 보물·수집품으로 꾸미기: 착용, 손에 들기, 펫 모자, 마당에 놓기
const WEAR={
 crown:['head','머리에 쓰기'],g_h:['head','머리에 쓰기'],g_m:['face','얼굴에 쓰기'],g_b:['feet','신기'],i1:['feet','한 짝만 신기'],
 g_c:['hand','손에 들기'],map:['hand','손에 들기'],i3:['hand','손에 들기'],i8:['hand','손에 들기'],i2:['pet','펫에게 씌우기'],
 w_scarf:['neck','두르기'],w_muff:['ear','귀에 하기'],w_hat:['head','머리에 쓰기'],w_man:['ground','마당에 놓기'],
 i5:['sky','하늘에 달기'],egg:['ground','마당에 놓기'],i0:['ground','마당에 놓기'],i4:['ground','마당에 놓기'],i6:['ground','마당에 놓기'],i7:['ground','마당에 놓기'],i9:['ground','마당에 놓기']};
const worn=k=>!!(s.wear||{})[k];
const owned=k=>k[0]==='w'?!!(s.winter&&s.winter.got.includes(k)):k[0]==='i'&&k.length===2?!!s.items[+k.slice(1)]:s.treas.includes(k);
function toggleWear(k){
 const w=Object.assign({},s.wear),slot=WEAR[k][0];
 if(w[k])delete w[k];else{if(slot!=='ground')Object.keys(w).forEach(o=>{if(WEAR[o]&&WEAR[o][0]===slot)delete w[o]});w[k]=true}
 s.wear=w;save();render()
}
const on=k=>worn(k)&&owned(k);
const painter=c=>(f,x,y,w,h)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
// 마당과 하늘: 캐릭터보다 먼저 그린다
function drawYard(c){
 const R=painter(c),spot={egg:[45,77],i0:[46,94],i4:[115,96],i6:[126,111],i7:[10,100],i9:[163,101],w_man:[24,110]};
 Object.entries(spot).forEach(([k,[x,y]])=>{if(on(k)){R('rgba(0,0,0,.2)',x+1,y+SPR[k].length,10,2);draw(c,SPR[k],x,y)}});
 if(on('i5')){const t=still()?0:frameNo;R('#20243a',90,14,1,8);draw(c,SPR.i5,85,21);[[78,24],[101,21],[96,36],[80,35]].forEach(([x,y],i)=>R(['#ff5fa2','#ffd23f','#4fd6e8','#8ff0c0'][(i+t)%4],x,y,2,2))}
}
// 캐릭터(x,y는 캐릭터 왼쪽 위)
function drawWorn(c,x,y){
 const R=painter(c),o='#20243a';
 if(on('g_b'))[3,9].forEach(a=>{R(o,x+a,y+17,4,4);R('#8a5a3a',x+a+1,y+17,2,3);R('#4fd6e8',x+a,y+21,1,1);R('#4fd6e8',x+a+3,y+21,1,1)});
 if(on('i1')){R(o,x+9,y+17,4,4);R('#e8573f',x+10,y+17,2,1);R('#fff',x+10,y+18,2,2)}
 if(on('g_m'))[3,9].forEach(a=>{R(o,x+a,y+8,4,1);R(o,x+a,y+11,4,1);R(o,x+a,y+9,1,2);R(o,x+a+3,y+9,1,2)}),R(o,x+7,y+9,2,1);
 if(on('crown')){R(o,x+3,y-4,10,5);R('#ffd23f',x+4,y-1,8,2);[4,7,11].forEach(a=>R('#ffd23f',x+a,y-3,1,2));R('#e8573f',x+7,y-1,2,1)}
 if(on('g_h')){R(o,x+1,y+1,14,2);R('#8a86b0',x,y+6,2,6);R('#8a86b0',x+14,y+6,2,6);R(o,x+14,y-3,1,5);R((still()?0:frameNo%2)?'#e8573f':'#ffd23f',x+13,y-5,3,3)}
 if(on('w_scarf')){R(o,x+2,y+12,12,4);R('#e8573f',x+3,y+13,10,2);R('#e8573f',x+10,y+15,3,4);R('#fff',x+10,y+17,3,1)}
 if(on('w_muff'))[-1,13].forEach(a=>{R(o,x+a,y+6,4,6);R('#ff8ab0',x+a+1,y+7,2,4)}),R(o,x+2,y,12,1);
 if(on('w_hat')){R(o,x+2,y-3,12,6);R('#4aa8ff',x+3,y-2,10,3);R('#fff',x+3,y+1,10,2);R('#fff',x+6,y-6,4,3)}
 const hx=x+15,hy=y+10;
 if(on('g_c')){R(o,hx,hy,5,4);R('#c8c8bc',hx+1,hy+1,3,2);R(o,hx+2,hy,1,2);R(o,hx+1,hy+4,3,7);R('#c8c8bc',hx+2,hy+4,1,6)}
 if(on('map')){R(o,hx,hy+1,9,8);R('#f2dfa0',hx+1,hy+2,7,6);R('#c8463c',hx+5,hy+5,2,2);R('#8a5a3a',hx+2,hy+3,3,1)}
 if(on('i3')){R(o,hx+1,hy-2,5,5);R('#ffd23f',hx+2,hy-1,3,3);R(o,hx+2,hy+3,3,8);R('#ffd23f',hx+3,hy+3,1,7)}
 if(on('i8')){R(o,hx,hy+2,10,6);R('#8fb4ee',hx+1,hy+3,8,4);R('#fff',hx+2,hy+4,4,1);R('#e8573f',hx+7,hy+3,1,4)}
}
// 펫 모자: 그림에서 맨 윗부분(머리)을 찾아 얹는다. 게코가 있으면 게코에게
const hatPet=team_=>team_.includes('gecko')?'gecko':team_[0];
function drawHat(c,id,x,y){
 if(!on('i2')||id!==hatPet(team()))return;
 const rows=sprOf(id),j=rows.findIndex(r=>/[^.]/.test(r)),a=rows[j].search(/[^.]/),b=rows[j].length-1-[...rows[j]].reverse().join('').search(/[^.]/),hx=x+Math.round((a+b)/2),R=painter(c);
 R('#20243a',hx-4,y+j,9,2);R('#20243a',hx-2,y+j-4,5,4);R('#c8463c',hx-1,y+j-3,3,2);R('#ffd23f',hx-1,y+j-1,3,1)
}
