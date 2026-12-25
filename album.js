{
let f='all';
const list=()=>S.filter(c=>f==='all'||c.r.includes(f)).sort((a,b)=>when(a)-when(b));
function drawAlbum(){
  const sets=['all',...GR].map(r=>{const a=r==='all'?S:inSet(r),n=a.filter(c=>got(c.id)).length;return `<button data-r="${r}" aria-pressed="${f===r}" class="${r!=='all'&&n===a.length?'gold':''}"><span>${t(r)}</span><b>${n}/${a.length}</b><i class="meter"><i style="width:${100*n/a.length}%"></i></i></button>`}).join('');
  $('sets').innerHTML=sets;
  $('pages').innerHTML=list().map(c=>got(c.id)?front(c,'button',`data-c="${c.id}"`):`<div class="fp no"><span class="fh"><b>${yr(c)}</b></span><span class="q" aria-hidden="true">?</span><small>${t('lock')}</small></div>`).join('');
}
$('sets').onclick=e=>{const b=e.target.closest('[data-r]');if(b){f=b.dataset.r;drawAlbum();$('sets').querySelector(`[data-r=${f}]`).focus()}};
$('pages').onclick=e=>{const b=e.target.closest('[data-c]');if(b)story(b.dataset.c)};
redraw.push(drawAlbum);window.albumDraw=drawAlbum;drawAlbum();
}
