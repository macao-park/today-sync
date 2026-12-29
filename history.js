// 퀘스트를 한 날짜를 남겨 연속 일수를 센다
const isoAdd=(d,n)=>{const t=new Date(d+'T12:00:00Z');t.setUTCDate(t.getUTCDate()+n);return t.toISOString().slice(0,10)};
function logQuest(q,done){
 s.qlog=s.qlog||{};s.qfrom=s.qfrom||s.day;
 const e=s.qlog[q.id]||(s.qlog[q.id]={n:q.n,k:q.k,d:[]});e.n=q.n;e.k=q.k;
 e.d=e.d.filter(d=>d!==s.day&&d>isoAdd(s.day,-100));if(done)e.d.push(s.day)
}
// 처음 한 번: 오늘 이미 체크한 것부터 담는다 (연속 일수 계산용)
function seedLog(){if(!s.qfrom){s.qfrom=s.day;s.quests.filter(q=>q.done).forEach(q=>logQuest(q,true))}}
// 퀘스트가 몇 번째 이어지는지. 요일 반복은 정한 요일만 센다
function questStreak(q){
 if(!q.rep)return 0;const done=new Set(((s.qlog||{})[q.id]||{}).d);let d=done.has(s.day)?s.day:isoAdd(s.day,-1),n=0;
 for(let i=0;i<120;i++,d=isoAdd(d,-1)){if(q.days&&!q.days.includes(new Date(d+'T12:00:00Z').getUTCDay()))continue;if(!done.has(d))break;n++}
 return n
}
