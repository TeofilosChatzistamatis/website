{
const box=$('dbox'),q=files(DAY);
const keep=()=>put('pta-daily',JSON.stringify(dd));
let shown=done()?3:dd.r.length&&dd.r[dd.r.length-1].length===1?dd.r.length-1:dd.r.length,wait=false;
const years=i=>{const c=q[i],r=rng(DAY*17+i),v=when(c),seen=new Set([v]);
  const o=S.filter(x=>{const w=when(x);return Math.abs(w-v)>=12&&!seen.has(w)&&seen.add(w)}).sort((a,b)=>Math.abs(when(a)-v)-Math.abs(when(b)-v)).slice(0,8);
  const p=[];for(const x of mix(o,r)){if(p.length<2&&p.every(y=>Math.abs(when(y)-when(x))>=8))p.push(x)}return[c,...p].sort((a,b)=>when(a)-when(b))};
const cells=()=>q.map((c,i)=>[0,1].map(k=>dd.r[i]&&dd.r[i][k]!==undefined?`<i class="${dd.r[i][k]?'y':'n'}">${dd.r[i][k]?'✓':'✕'}</i>`:'<i></i>').join('')).map((x,i)=>`<span class="${i===shown?'now':''}">${x}</span>`).join('');
const sum=()=>dd.r.flat().reduce((a,b)=>a+b,0);
function sheet(c,b){return `<div class="fp file"><span class="fh"><b>${b?yr(c):'????'}</b><span>${tx(c)[0]}</span></span>${svg(c.i)}<strong id="dq" tabindex="-1">${tx(c)[1]}</strong>${b?`<em class="vs">${t(c.a)}</em>`:''}</div>`}
function dayDraw(f){
  $('dno').textContent=t('no',{a:DAY})+', '+new Date().toLocaleDateString(document.documentElement.lang,{day:'numeric',month:'long'});
  $('dots').innerHTML=cells();
  if(shown>2){
    const n=sum();box.innerHTML=`<h2 id="dq" tabindex="-1">${t('pts6',{a:n})}</h2><p>${t('strk',{a:streak(),b:me.b})}. ${t('mid')}</p><div class="row"><button class="solid" id="dc">${t('copy')}</button><a class="btn" data-go="play">Hoax and Crosses</a><a class="btn" data-go="album">${t('alb')}</a></div><div class="fps">${q.map((c,i)=>front(c,'button',`data-c="${c.id}"`)).join('')}</div>`;
    $('dc').onclick=async()=>{const g=dd.r.map(r=>r.map(x=>x?'🟩':'🟥').join('')).join('\n');try{await navigator.clipboard.writeText(`Play the Archive, ${t('no',{a:DAY})}\n${t('pts6',{a:n})}\n${g}\nhttps://playthearchive.org${path('daily')}`);$('dc').textContent=t('copied')}catch(e){$('dc').textContent=t('noc')}};
    words();
  }else{
    const c=q[shown],r=dd.r[shown];
    let h=`<p class="step">${t('of3',{a:shown+1})}</p>`+sheet(c,wait);
    if(!wait)h+=hint(c);
    if(!r)h+=`<p>${t('ask')}</p><div class="ans">${['T','F','U'].map(k=>`<button data-a="${k}">${t(k)}</button>`).join('')}</div>${defs()}`;
    else if(!wait)h+=`<div class="verdict ${r[0]?'G':'B'}">${t(r[0]?'gut':'oops')} ${t('s'+c.a)}</div><p>${t('wy')}</p><div class="ans">${years(shown).map(y=>`<button data-y="${y.id}">${yr(y)}</button>`).join('')}</div>`;
    else h+=`<div class="verdict ${r[1]?'G':'B'}">${t(r[1]?'yok':'yno',{a:yr(c)})}</div><p>${tx(c)[2]}</p>${more(c)}<button class="solid" id="dn">${t(shown===2?'see':'cont')}</button>`;
    box.innerHTML=h;
  }
  if(f)$('dq').focus({preventScroll:true}),$('dq').scrollIntoView({block:'nearest'});
}
box.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;const c=q[shown];
  if(b.dataset.a){const ok=b.dataset.a===c.a?1:0;dd.r[shown]=[ok];keep();if(ok)learn(c,got(c.id)?10:20);dayDraw(1)}
  else if(b.dataset.y){const ok=when(S.find(x=>x.id===b.dataset.y))===when(c)?1:0;dd.r[shown].push(ok);keep();wait=true;if(ok)me.x+=10;
    if(shown===2&&me.l!==DAY){me.k=me.l===DAY-1?me.k+1:1;me.l=DAY;me.b=Math.max(me.b,me.k);me.x+=10}save();look();dayDraw(1)}
  else if(b.id==='dn'){wait=false;shown++;dayDraw(1)}
  else if(b.dataset.c)story(b.dataset.c)
};
window.dayDraw=()=>{if(!dd.r.length){shown=0;wait=false}dayDraw()};
redraw.push(()=>dayDraw());dayDraw();
document.addEventListener('visibilitychange',()=>{if(!document.hidden){const d=new Date;if(Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,11,25))/864e5)+1>DAY)location.reload()}});
}
