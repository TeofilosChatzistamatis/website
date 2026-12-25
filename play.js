{
let N=+kv('hoax-size','4')===3?3:4,lvl=+kv('hoax-level','2');if(![0,1,2,3].includes(lvl))lvl=2;
let cells,own,turn,first='O',over,log,age={},tick=0,busy=0,atk,wins={me:0,ed:0},lines=[],open=null,last=null,due=false;
try{const w=JSON.parse(kv('hoax-score','null'));if(w&&w.me>=0&&w.ed>=0)wins=w}catch(e){}
const stamp=()=>two()?XM:mark(me.st);
let on=false,jokers=0,earned=0,before=1,fresh1=[];
const RS=['near','world','eu','na','as','so'];
let reg=kv('hoax-region','near');if(!RS.includes(reg))reg='near';
const old=a=>shuffle([...a]).sort((x,y)=>(age[x.id]||0)-(age[y.id]||0));
function deal(n,not=[]){
  const all=S.filter(c=>!not.includes(c)),key=reg==='near'?home:reg;
  let g;
  if(reg==='world')g=old(all).slice(0,n);
  else{const k=reg==='near'?Math.ceil(n*.6):n;g=old(all.filter(c=>c.r.includes(key))).slice(0,k);g.push(...old(all.filter(c=>!g.includes(c)&&(reg!=='near'||!c.r.includes(key)))).slice(0,n-g.length))}
  tick++;g.forEach(c=>age[c.id]=tick);return shuffle(g)}
const flip=m=>m==='X'?'O':'X',two=()=>lvl===0;
const mk=()=>{const L=[];for(let r=0;r<N;r++)for(let c=0;c<N;c++)for(const [a,b] of [[0,1],[1,0],[1,1],[1,-1]]){const R=r+2*a,C=c+2*b;if(R<N&&C<N&&C>=0)L.push([0,1,2].map(k=>(r+k*a)*N+c+k*b))}return L};
const pts=(b,m)=>lines.filter(l=>l.every(i=>b[i]===m)).length;
function start(){
  busy++;lines=mk();cells=deal(N*N);own=Array(N*N).fill(null);first=flip(first);turn=first;over=null;log=[];atk={X:N===4,O:N===4};open=last=null;due=false;const L=level();before=L;earned=0;fresh1=[];jokers=two()?0:L>=6?2:L>=3?1:0;draw();next();
}
const res=()=>!over?'':over==='='?t('draw'):two()?t('pwin',{p:over}):t(over==='X'?'youwin':'edwin');
function text(){
  $('rule').textContent=t(N===3?'r3':'r4');
  $('reg').innerHTML=RS.map(k=>`<option value="${k}"${k===reg?' selected':''}>${t(k)}</option>`).join('');
  $$('#size button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===N));
  $$('#who button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===lvl));
}
function draw(){
  const o=N===4?{a:pts(own,'X'),b:pts(own,'O')}:{a:wins.me,b:wins.ed};
  $('score').textContent=N===4?t(two()?'sp':'s2',o):two()?'':t('won',o);
  $('turn').textContent=over?res():two()?t('pt',{p:turn}):t(turn==='X'?'yours':'edt');
  const mine=!over&&(two()||turn==='X');
  $('chip').textContent=N===4&&!over?t(atk[two()?turn:'X']?'atkon':'atkoff'):'';
  const hit=new Set(lines.filter(l=>own[l[0]]&&l.every(i=>own[i]===own[l[0]])).flat());
  $('board').className='case'+(N===4?' big':'');
  $('board').innerHTML=cells.slice(0,N*N).map((c,i)=>own[i]
    ?`<button class="sq ${own[i]}${hit.has(i)?' win':''}${last&&last.i===i?' new':''}" data-i="${i}" ${mine&&atk[turn]&&own[i]!==turn?'':'disabled'} aria-label="${yr(c)}, ${tx(c)[0]}, ${t('taken',{p:own[i]})}">${own[i]==='X'?stamp():OM}<span>${yr(c)}</span></button>`
    :`<button class="sq" data-i="${i}" ${mine?'':'disabled'} aria-label="${yr(c)}, ${tx(c)[0]}">${svg(c.i)}<div><strong>${yr(c)}</strong><span>${tx(c)[0]}</span></div></button>`).join('');
  $('foe').className='foe'+(two()?' off':'');
  $('foe').innerHTML=last?`<div><span class="tok ${last.m}">${last.m==='X'?XM:OM}</span><small>${t('last')}</small><b>${yr(last.c)}, ${tx(last.c)[1]}</b><span><i class="ok ${last.a===last.c.a?'y':'n'}" aria-hidden="true">${last.a===last.c.a?'✓':'✕'}</i>${t('says',{a:t(last.a)})} ${t(last.a===last.c.a?'osr':'osw')} ${t('s'+last.c.a)} ${t(last.m==='O'?last.stay?'stay':'ve':last.stay?'stay':'vy')}</span><button data-c="${last.c.id}">${t('src')}</button></div>`:'';
}
const fresh=()=>{const c=deal(1,cells)[0];cells.push(c);return c};
function ask(i){
  const raid=!!own[i];if(raid){atk[turn]=false}
  const c=raid?fresh():cells[i];open={i,c,raid};
  show(head(c)+hint(c)+`<p>${t(raid?'atk':'ask')}</p><div class="ans">${['T','F','U'].map(k=>`<button data-a="${k}">${t(k)}</button>`).join('')}</div>${jokers?`<button class="ghost" id="jk">${t('jok',{a:jokers})}</button>`:''}${defs()}`,'dh');
  if($('jk'))$('jk').onclick=()=>{jokers--;const w=shuffle(['T','F','U'].filter(k=>k!==c.a))[0];$('sheet').querySelector(`[data-a=${w}]`).disabled=true;$('jk').remove();$('dh').focus()};
  $('sheet').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>settle(i,b.dataset.a,c,raid));
}
function settle(i,a,c,raid){
  open=null;const ok=a===c.a,by=turn,m=raid&&!ok?own[i]:ok?by:flip(by);
  own[i]=m;log.push({by,ok,c});if(!two()&&by==='X'&&ok){const p=got(c.id)?10:20;earned+=p;if(learn(c,p))fresh1.push(c)}turn=flip(turn);
  if(N===3){if(pts(own,m))end(m);else if(own.every(Boolean))end(own.filter(x=>x==='X').length>4?'X':'O')}
  else if(own.every(Boolean)){const n=x=>own.filter(y=>y===x).length,d=pts(own,'X')-pts(own,'O')||n('X')-n('O');end(d>0?'X':d<0?'O':'=')}
  last=!two()&&by==='O'?{i,c,a,m,stay:raid&&!ok}:null;draw();
  if(last){$('foe').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});if(over){const id=busy;due=true;setTimeout(()=>{if(id===busy&&page==='play'&&due&&!$('dlg').open)result()},2600)}return}
  const v=raid&&!ok?t('stay'):two()?t('vp',{p:m}):t(m==='X'?'vy':'ve');
  show(head(c)+`<div class="verdict ${ok?'G':'B'}">${t(ok?'gut':'oops')} ${t('s'+c.a)}</div>${ok?'':`<p>${t('mine',{a:t(a)})}</p>`}<p class="won"><span class="tok ${m}">${m==='X'?XM:OM}</span>${v}</p><p>${tx(c)[2]}</p>${more(c)}<button class="go" id="go">${t(over?'see':'cont')}</button>`,'go');
  $('go').onclick=()=>over?result():$('dlg').close();
}
function end(m){over=m;if(!two()&&m!=='='){wins[m==='X'?'me':'ed']++;put('hoax-score',JSON.stringify(wins));if(m==='X'){const p=N===4?30:15;earned+=p;me.x+=p;save();look()}}}
function result(){
  due=false;
  const n=k=>log.filter(l=>l.by===k&&l.ok).length,all=k=>log.filter(l=>l.by===k).length;
  const sum=two()?t('rp',{a:n('X'),b:n('O')}):t('right',{a:n('X'),b:all('X')});
  const sc=N===4?t(two()?'sp':'s2',{a:pts(own,'X'),b:pts(own,'O')}):'';
  show(`<h2 id="dh" tabindex="-1">${res()}</h2>${sc?`<p><b>${sc}</b></p>`:''}<p>${sum}</p>${two()?'':`<p>${t('plus',{a:earned})}. ${t('lvl',{a:level()})}.${level()>before?' '+t('unl'):''}</p>`}${fresh1.length?`<h3>${t('new6')}</h3><div class="fps">${fresh1.map(c=>front(c)).join('')}</div>`:''}<div class="row"><button class="go" id="re">${t('again')}</button><button class="ghost" id="cp">${t('copy')}</button></div><ul class="tally">${log.map(l=>`<li><b>${t(l.c.a)}</b> ${yr(l.c)}, ${tx(l.c)[1]}</li>`).join('')}</ul>`,'dh');
  $('re').onclick=()=>{$('dlg').close();start()};
  $('cp').onclick=async()=>{
    const g=Array.from({length:N},(_,r)=>own.slice(r*N,r*N+N).map(x=>x==='X'?'🟦':x?'🟨':'⬜').join('')).join('\n');
    try{await navigator.clipboard.writeText(`Hoax and Crosses\n${res()}${sc?'\n'+sc:''}\n${sum}\n${g}\nhttps://playthearchive.org/hoax-and-crosses`);$('cp').textContent=t('copied')}catch(e){$('cp').textContent=t('noc')}
  };
}
function pick(){
  const gain=(i,m)=>{const b=[...own];b[i]=m;return pts(b,m)-pts(own,m)};
  const free=own.map((x,i)=>x?-1:i).filter(i=>i>=0);
  if(lvl===1&&Math.random()<.5)return free[Math.random()*free.length|0];
  if(atk.O){let best=-1,v=1;own.forEach((x,i)=>{if(x==='X'){const b=[...own];b[i]=null;const g=gain(i,'O')+pts(own,'X')-pts(b,'X');if(g>v){v=g;best=i}}});if(best>=0)return best}
  const half=(i)=>lines.filter(l=>l.includes(i)&&!l.some(j=>own[j]==='X')).reduce((s,l)=>s+1+l.filter(j=>own[j]==='O').length,0);
  const val=i=>10*gain(i,'O')+8*gain(i,'X')+half(i)+Math.random();
  return free.map(i=>[val(i),i]).sort((a,b)=>b[0]-a[0])[0][1];
}
function next(){
  if(!on||page!=='play'||two()||over||turn!=='O')return;
  const id=busy;
  setTimeout(()=>{if(id!==busy||page!=='play'||over||turn!=='O'||$('dlg').open)return;
    const i=pick(),raid=!!own[i];if(raid)atk.O=false;
    const c=raid?fresh():cells[i],wrong=['T','F','U'].filter(k=>k!==c.a);
    settle(i,Math.random()<[0,.45,.68,.88][lvl]?c.a:wrong[Math.random()*2|0],c,raid);
  },900);
}
$('board').onclick=e=>{const b=e.target.closest('[data-i]');if(b&&!b.disabled)ask(+b.dataset.i)};
$('foe').onclick=e=>{const b=e.target.closest('[data-c]');if(b)story(b.dataset.c)};
$('dlg').oncancel=e=>{if(open&&open.raid)e.preventDefault()};
$('dlg').onclose=()=>{open=null;if(due&&page==='play')result();else next()};
$('again').onclick=start;
$('reg').onchange=e=>{reg=e.target.value;put('hoax-region',reg);first='O';start()};
$('size').onclick=e=>{const b=e.target.closest('button');if(b){N=+b.dataset.v;put('hoax-size',N);first='O';text();start()}};
$('who').onclick=e=>{const b=e.target.closest('button');if(b){lvl=+b.dataset.v;put('hoax-level',lvl);first='O';text();start()}};
window.wipe=()=>{wins={me:0,ed:0};if(window.dayDraw)dayDraw()};
redraw.push(()=>{text();if(on)draw()});text();
window.gameOn=()=>{if(!on){on=true;start()}else next()};cells=[];own=[];lines=[];
}
gameOn();
