// 퀘스트별 기록: 무엇을 얼마나 꾸준히 했는지 (이번 주 월~일)
const isoAdd=(d,n)=>{const t=new Date(d+'T12:00:00Z');t.setUTCDate(t.getUTCDate()+n);return t.toISOString().slice(0,10)};
function logQuest(q,done){
 s.qlog=s.qlog||{};s.qfrom=s.qfrom||s.day;
 const e=s.qlog[q.id]||(s.qlog[q.id]={n:q.n,k:q.k,d:[]});e.n=q.n;e.k=q.k;
 e.d=e.d.filter(d=>d!==s.day&&d>isoAdd(s.day,-100));if(done)e.d.push(s.day)
}
let habitEdit=false;
function habitBox(){
 // 처음 한 번: 오늘 이미 체크한 것부터 담는다
 if(!s.qfrom){s.qfrom=s.day;s.quests.filter(q=>q.done).forEach(q=>logQuest(q,true))}
 const log=s.qlog||{},dow=(new Date(s.day+'T12:00:00Z').getUTCDay()+6)%7,mon=isoAdd(s.day,-dow),week=Array.from({length:7},(_,i)=>isoAdd(mon,i)),last=week.map(d=>isoAdd(d,-7));
 const rows=new Map(),row=(name,k)=>rows.get(name)||rows.set(name,{k,days:new Set(),q:null}).get(name);
 s.quests.filter(q=>q.rep).forEach(q=>row(q.n,q.k).q=q);
 s.quests.filter(q=>!q.rep).forEach(q=>row(q.n,q.k));
 Object.entries(log).forEach(([id,e])=>{const name=(s.quests.find(q=>String(q.id)===id)||e).n,r=row(name,e.k);e.d.forEach(d=>r.days.add(d))});
 // 기본: 반복 퀘스트와 최근 2주에 한 것. 직접 고르면 그 선택을 따른다
 const shown=([name,r])=>(s.pin||{})[name]??(!!(r.q)||[...r.days].some(d=>d>=last[0]));
 const list=[...rows].filter(shown).map(([name,r])=>{
  const done=week.filter(d=>r.days.has(d)).length,prev=last.filter(d=>r.days.has(d)).length;
  const due=d=>r.q&&(!r.q.days||r.q.days.includes(new Date(d+'T12:00:00Z').getUTCDay()));
  const goal=r.q?week.filter(due).length:0,line=el('div','habit'),head=el('div','htop'),cells=el('div','hdays');
  head.append(el('span','t',name),el('b','',goal?done+'/'+goal:done+'회'));
  week.forEach((d,i)=>{const c=el('i',r.days.has(d)?'on':d>s.day?'fut':d<s.qfrom||!due(d)?'off':d===s.day?'now':'miss','월화수목금토일'[i]);if(r.days.has(d))c.style.background=COL[typeOf(r.k)];cells.append(c)});
  line.append(head,cells);if(prev)line.append(el('div','sub','지난주 '+prev+'회'));return line
 });
 const head=el('div','htop'),btn=el('button','chip',habitEdit?'완료':'✎ 편집');btn.onclick=()=>{habitEdit=!habitEdit;habitBox()};head.append(el('b','','퀘스트별 기록'),btn);
 if(habitEdit){
  const picks=[...rows].map(x=>{const[name]=x,on=shown(x),b=el('button','hpick'+(on?' on':''),(on?'☑ ':'☐ ')+name);b.setAttribute('aria-pressed',on);b.onclick=()=>{s.pin=Object.assign({},s.pin,{[name]:!on});save();habitBox()};return b});
  $('habits').replaceChildren(head,el('div','sub','기록에 보고 싶은 것만 체크하세요. 빼도 기록은 지워지지 않아요.'),...picks);return
 }
 $('habits').replaceChildren(head,el('div','sub','이번 주 · '+md(week[0])+' ~ '+md(week[6])),...(list.length?list:[el('div','sub','✎ 편집에서 보고 싶은 퀘스트를 골라 주세요.')]),el('div','sub',md(s.qfrom)+'부터 기록'))
}
// 퀘스트가 몇 번째 이어지는지. 요일 반복은 정한 요일만 센다
function questStreak(q){
 if(!q.rep)return 0;const done=new Set(((s.qlog||{})[q.id]||{}).d);let d=done.has(s.day)?s.day:isoAdd(s.day,-1),n=0;
 for(let i=0;i<120;i++,d=isoAdd(d,-1)){if(q.days&&!q.days.includes(new Date(d+'T12:00:00Z').getUTCDay()))continue;if(!done.has(d))break;n++}
 return n
}
