(function(){
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches,nav=document.querySelector('nav'),mb=document.querySelector('.mb');
mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
nav.addEventListener('click',function(e){if(e.target.closest('a'))nav.classList.remove('open');mb.setAttribute('aria-expanded','false')});
if('IntersectionObserver' in window&&!rm){var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}})},{threshold:.06});document.querySelectorAll('.rv').forEach(function(n){ro.observe(n)})}else document.querySelectorAll('.rv').forEach(function(n){n.classList.add('in')});
var links=document.querySelectorAll('nav>ul>li>a');
if('IntersectionObserver' in window){var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var id=e.target.id,t=['photography','graphic-design','video','work'].indexOf(id)>-1?'work':id;links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+t)})}})},{rootMargin:'-45% 0px -50% 0px'});document.querySelectorAll('main section[id],footer[id]').forEach(function(s){so.observe(s)})}
document.querySelectorAll('.subtabs button').forEach(function(b){b.addEventListener('click',function(){b.parentNode.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});b.closest('.blk').querySelectorAll('.pnl').forEach(function(p){p.hidden=p.dataset.p!==b.dataset.p})})});
var d=document.getElementById('lb'),im=d.querySelector('img'),vd=d.querySelector('video'),set=[],ix=0;
function stop(){vd.pause();try{vd.currentTime=0}catch(x){}vd.removeAttribute('src');vd.load()}d.addEventListener('close',stop);
function show(k){ix=(k+set.length)%set.length;var s=set[ix];vd.pause();try{vd.currentTime=0}catch(x){}if(s.dataset.v){im.hidden=true;vd.hidden=false;vd.poster=s.src;vd.src=s.dataset.v;var p=vd.play();if(p&&p.catch)p.catch(function(){})}else{vd.hidden=true;vd.removeAttribute('src');vd.load();im.hidden=false;im.src=s.src;im.alt=s.alt;im.style.width=''}}
document.addEventListener('click',function(e){var i=e.target.closest('[data-set] .m img');
if(i){set=[].slice.call(i.closest('[data-set]').querySelectorAll('.m img'));show(set.indexOf(i));d.classList.toggle('one',set.length<2);d.showModal()}
else if(e.target.closest('.cl')){d.close();stop()}else if(e.target.closest('.nv')){show(ix+(e.target.closest('.nv').classList.contains('n')?1:-1))}else if(e.target===d||e.target===im){d.close()}});
document.addEventListener('keydown',function(e){if(!d.open)return;if(e.key==='ArrowRight')show(ix+1);if(e.key==='ArrowLeft')show(ix-1)});
})();
