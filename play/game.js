(function(){
var l=document.documentElement.getAttribute('data-page')||'',h='',u='https://playthearchive.org/'+(l&&l!=='en'?l+'-':'')+'hoax-and-crosses';
try{var i="moon zoo nap ball spag tita mola emu beer zanz danc pope main mary prin mosc roan earh pig jock bomb empi holt mara shee pica card cake pilt diar turk rabb ness cons ever coop alex hamm flan alca ambe moza rhin hedg krak gira phoe rope gold wall fawc nana rock peki".split(' '),m=JSON.parse(localStorage.getItem('hoax-profile'));
if(m&&m.x>0)h='#HC1'+btoa(JSON.stringify([m.x,i.map(function(k){return m.s.indexOf(k)<0?0:1}).join('')])).replace(/=+$/,'')}catch(e){}
location.replace(u+h);
})();
