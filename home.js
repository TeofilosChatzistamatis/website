{
function drawHome(){
  const q=files(DAY);
  $('hno').textContent=t('no',{a:DAY})+', '+new Date().toLocaleDateString(document.documentElement.lang,{day:'numeric',month:'long'});
  $('hf').innerHTML=q.map((c,i)=>{const r=dd.r[i];return `<span class="tab${r&&r.length===2?' done':''}">${svg(c.i)}<b>${r&&r.length===2?yr(c):'????'}</b></span>`}).join('');
  $('hd').textContent=t(done()?'pr':'pd');
  const b=mix(S,rng(DAY+99)).slice(0,9),m={0:'X',4:'X',2:'O',7:'O'};
  $('hb').innerHTML=b.map((c,i)=>`<span class="sq ${m[i]||''}">${m[i]==='X'?mark(me.st):m[i]?OM:svg(c.i)}</span>`).join('');
  const have=me.s.slice(-3).reverse().map(i=>S.find(c=>c.id===i));
  $('ha').innerHTML=[0,1,2].map(i=>have[i]?front(have[i]):'<div class="fp no"><span class="q" aria-hidden="true">?</span></div>').join('');
  $('hc').textContent=t('coll',{a:me.s.length,b:S.length});
  $('hm').style.width=100*me.s.length/S.length+'%';
  $('hs').textContent=moved?t('mv'):'';
}
redraw.push(drawHome);window.homeDraw=drawHome;drawHome();
}
