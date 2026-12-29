// 겨울 시즌 (2026-12-29 ~ 2027-01-31): 눈사람, 붉은 양, 새해 카드, 얼음낚시. 받은 보상은 시즌 뒤에도 남는다
const SEASON={from:'2026-12-29',to:'2027-01-31',sheepTo:'2027-01-31',sheepDays:7};
const seasonOn=()=>s.day>=SEASON.from&&s.day<=SEASON.to;
const W=()=>s.winter||(s.winter={f:0,got:[],days:[],tickets:0,fish:{},cards:[]});
// [눈송이, 아이템, 이름]
const SNOW=[[15,'w_scarf','빨간 목도리'],[35,'w_muff','폭신 귀마개'],[60,'w_hat','방울 털모자'],[90,'w_man','꼬마 눈사람']];
// [이름, 나올 확률, 설명]
const FISH=[['빙어',35,'작지만 반짝여요. 튀김 얘기는 비밀.'],['얼어붙은 장화',20,'누구 것인지는 아무도 몰라요.'],['붕어빵',20,'물속에서 왔는데 따끈해요. 따지지 않기로 해요.'],['은빛 고등어',14,'부산 바다 출신이라는 자부심이 있어요.'],['병 속의 새해 편지',8,'"올해도 하루씩만" 이라고 적혀 있어요.'],['황금 잉어',3,'아주 드물게 올라와요. 올해 운을 다 쓴 건 아니에요.']];
const CARDS=['새해 복 많이 받아!','올해도 같이 하루씩!','건강이 최고야, 아프지 마'];
function winterToggle(q,paid){
 const w=W();
 if(q.done){
  if(!seasonOn())return;
  if(paid){q.flake=true;w.f++}
  if(s.day<=SEASON.sheepTo&&!w.days.includes(s.day))w.days.push(s.day);
  SNOW.forEach(([need,id,name])=>{if(w.f>=need&&!w.got.includes(id)){w.got.push(id);popup(id,'눈사람 선물!',josa(name)+' 받았어요.\n보관함에서 꾸미기에 쓸 수 있어요.')}});
  if(w.days.length>=SEASON.sheepDays&&!s.pets.includes('sheep')){const p=PETS.find(x=>x.id==='sheep');s.pets.push('sheep');logAdd(p.n+'와의 첫 만남',p.d);popup('sheep','새 가족: '+p.n,p.d+'\n2027년 새해에만 만날 수 있는 친구예요.')}
 }else if(q.flake){q.flake=false;w.f=Math.max(0,w.f-1)}
}
function winterTicket(){if(!seasonOn())return '';W().tickets++;return '\n얼음낚시 기회 1번이 생겼어요!'}
function goFish(){
 const w=W();if(w.tickets<1)return;w.tickets--;
 let r=Math.random()*100,i=0;while(i<FISH.length-1&&r>=FISH[i][1])r-=FISH[i++][1];
 w.fish[i]=(w.fish[i]||0)+1;s.newItem=true;
 popup('f'+i,FISH[i][0]+'!',FISH[i][2]+'\n\n보관함에 넣었어요.',w.tickets?[['한 번 더',()=>goFish()],['닫기',null]]:undefined);
 if(window.touch)touch();save();render()
}
// 눈사람은 받은 선물만큼 모습이 붙는다
function snowman(c,f){
 const o='#20243a',R=(col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)},has=n=>f>=SNOW[n][0];
 c.clearRect(0,0,32,34);R('#c8dcf0',2,31,28,3);
 R(o,8,20,16,12);R('#fff',9,21,14,10);
 if(f>=5){R(o,10,9,12,12);R('#fff',11,10,10,10)}else return;
 R(o,13,13,2,2);R(o,18,13,2,2);R('#ff9f2e',16,16,5,2);
 if(has(0)){R('#e8573f',10,19,12,3);R('#e8573f',19,21,3,6)}
 if(has(1)){R('#ff8ab0',8,12,3,5);R('#ff8ab0',21,12,3,5);R(o,11,8,10,1)}
 if(has(2)){R('#4aa8ff',11,5,10,5);R('#fff',11,9,10,2);R('#fff',14,2,4,3)}
 if(has(3)){R('#7a4a32',3,21,5,1);R('#7a4a32',24,21,5,1);R('#ffd23f',26,4,3,7);R('#ffd23f',24,6,7,3)}
}
function seasonBox(){
 const box=$('season');if(!box)return;
 const early=s.day<SEASON.from,over=s.day>SEASON.to;box.hidden=over;if(over)return;
 if(early){box.replaceChildren(el('b','','❄ 겨울 시즌 예고'),el('div','sub','1월 1일에 열려요. 눈사람 만들기, 새해 붉은 양, 새해 카드, 얼음낚시'));return}
 const w=W(),next=SNOW.find(v=>w.f<v[0]),left=Math.round((Date.parse(SEASON.to)-Date.parse(s.day))/864e5);
 const cv=el('canvas');cv.width=32;cv.height=34;cv.className='snowman';cv.setAttribute('role','img');cv.setAttribute('aria-label','눈송이 '+w.f+'개로 만든 눈사람');snowman(cv.getContext('2d'),w.f);
 const t=el('div','winfo');
 t.append(el('div','','눈송이 '+w.f+(next?' / '+next[0]:'개 · 눈사람 완성!')),el('div','sub',next?'다음 선물: '+next[2]:'선물을 모두 받았어요'));
 const bar=el('div','bar'),fill=el('i');fill.style.width=Math.min(100,w.f/(next?next[0]:SNOW[3][0])*100)+'%';fill.style.background='#4aa8ff';bar.append(fill);t.append(bar);
 if(s.pets.includes('sheep'))t.append(el('div','sub','붉은 양을 만났어요'));
 else if(s.day<=SEASON.sheepTo)t.append(el('div','sub','붉은 양까지 '+w.days.length+'/'+SEASON.sheepDays+'일 (1/31까지)'));
 const b=el('button','chip',w.tickets?'얼음낚시 ('+w.tickets+'번)':'올클리어하면 낚시 1번');b.type='button';b.disabled=!w.tickets;b.prepend(icon('f0'));b.onclick=goFish;
 const row=el('div','wrow');row.append(cv,t);
 box.replaceChildren(el('b','','❄ 겨울 시즌'),el('span','sub',left?' · '+left+'일 남음':' · 오늘까지'),row,b)
}
// 보관함: 낚은 것과 받은 새해 카드
function seasonBag(){
 const box=$('winterbag');if(!box)return;
 const w=s.winter,fish=w?FISH.map((v,i)=>i).filter(i=>w.fish[i]):[],cards=w?w.cards:[];
 box.hidden=!seasonOn()&&!fish.length&&!cards.length;if(box.hidden)return;
 const g=el('div','grid');g.append(...FISH.map((v,i)=>w&&w.fish[i]?tile('f'+i,v[0],'×'+w.fish[i],false,()=>popup('f'+i,v[0],v[2])):tile('f'+i,'???','얼음낚시',true)));
 const list=el('div','box');list.append(el('b','','받은 새해 카드 '+cards.length+'장'));
 cards.forEach(c=>list.append(el('div','sub',c.name+': '+c.text)));
 box.replaceChildren(el('h2','','겨울 수집품 26-27'),g,list)
}
// 메인 맨 위 한 줄 알림: 누르면 시즌 칸으로
function seasonTease(){
 const b=$('tease');if(!b)return;b.hidden=s.day>SEASON.to;if(b.hidden)return;
 const early=s.day<SEASON.from,w=W(),next=SNOW.find(v=>w.f<v[0]),days=Math.round((Date.parse(SEASON.from)-Date.parse(s.day))/864e5);
 const part=(key,text)=>{const d=el('span','tpart');d.append(icon(key),el('span','',text));return d};
 const sheep=s.pets.includes('sheep')?'만남!':s.day>SEASON.sheepTo?'':early?'붉은 양':'붉은 양 '+w.days.length+'/'+SEASON.sheepDays;
 const row=el('span','trow');
 row.append(part('w_man',early?'눈사람 만들기':next?'눈사람 '+w.f+'/'+next[0]:'눈사람 완성'));
 if(sheep)row.append(part('sheep',sheep));
 row.append(part('f0',early||!w.tickets?'얼음낚시':'낚시 '+w.tickets+'번'));
 b.replaceChildren(el('b','',early?'시즌 퀘스트 D-'+days:'시즌 퀘스트 진행 중 · 1/31까지'),row);
}
