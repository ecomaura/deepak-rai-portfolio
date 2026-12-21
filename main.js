(function(){
var d=document,b=d.body,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
requestAnimationFrame(function(){b.classList.add('in')});
addEventListener('pageshow',function(e){if(e.persisted){b.classList.remove('out');b.classList.add('in')}});
/* menu */
var bu=d.querySelector('.burger');
function menu(o){b.classList.toggle('menu-open',o);bu.setAttribute('aria-expanded',o)}
bu.addEventListener('click',function(){menu(!b.classList.contains('menu-open'))});
d.addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});
addEventListener('resize',function(){if(innerWidth>900)menu(false)});
/* page transition */
d.addEventListener('click',function(e){var a=e.target.closest('a');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||a.target||!a.href)return;
var u=new URL(a.href);if(u.origin!==location.origin||u.pathname===location.pathname&&u.hash||rm)return;
e.preventDefault();b.classList.add('out');setTimeout(function(){location.href=a.href},260)});
/* scroll: header, progress bar, hero parallax */
var hd=d.querySelector('.hd'),bar=d.querySelector('.bar'),hb=d.querySelector('.hero-bg'),t=false;
function sc(){var y=scrollY,m=d.documentElement.scrollHeight-innerHeight;hd.classList.toggle('sc',y>8);bar.style.transform='scaleX('+(m>0?y/m:0)+')';if(hb&&!rm&&y<900)hb.style.setProperty('--py',(y*.15)+'px');t=false}
addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(sc)}},{passive:true});sc();
/* reveal + counters */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('on');io.unobserve(e.target);
e.target.querySelectorAll('[data-n]').forEach(count)})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
d.querySelectorAll('.rv').forEach(function(el,i){io.observe(el)});
d.querySelectorAll('[data-stagger]').forEach(function(p){Array.prototype.forEach.call(p.children,function(c,i){c.classList.add('rv');c.style.setProperty('--d',Math.min(i,8)*.07+'s');io.observe(c)})});
function count(el){var n=+el.dataset.n,s=el.dataset.s||'',t0=null;if(rm){el.textContent=n+s;return}
(function f(t){t0=t0||t;var p=Math.min((t-t0)/1400,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(f)})(performance.now())}
/* work filter */
var ch=d.querySelectorAll('.chip');
ch.forEach(function(c){c.addEventListener('click',function(){ch.forEach(function(x){x.setAttribute('aria-pressed',x===c)});
d.querySelectorAll('#works .card').forEach(function(k){var show=c.dataset.f==='all'||k.dataset.c===c.dataset.f;k.hidden=!show;k.classList.remove('pop');if(show){void k.offsetWidth;k.classList.add('pop')}})})});
/* WhatsApp */
var N=b.dataset.wa;
d.querySelectorAll('[data-wa-msg]').forEach(function(a){a.href='https://wa.me/'+N+'?text='+encodeURIComponent(a.dataset.waMsg)});
var f=d.getElementById('wf');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var v=function(k){return f.elements[k].value.trim()};
var m='Hi Deepak, I am '+v('name')+'.\nProject type: '+v('type')+(v('date')?'\nShoot date: '+v('date'):'')+(v('phone')?'\nMy number: '+v('phone'):'')+'\n\n'+v('msg');
window.open('https://wa.me/'+N+'?text='+encodeURIComponent(m),'_blank','noopener')});
/* mouse light: hero spotlight + glow cards */
if(!rm){var sp=d.querySelector('.spot');
if(sp)sp.parentNode.addEventListener('pointermove',function(e){var r=this.getBoundingClientRect();sp.style.setProperty('--mx',e.clientX-r.left+'px');sp.style.setProperty('--my',e.clientY-r.top+'px')});
d.querySelectorAll('.glow').forEach(function(g){g.addEventListener('pointermove',function(e){var r=g.getBoundingClientRect();g.style.setProperty('--mx',e.clientX-r.left+'px');g.style.setProperty('--my',e.clientY-r.top+'px')})})}
/* video modal */
var mo=d.getElementById('mo'),last;
function closeM(){mo.classList.remove('open');mo.querySelector('.box').innerHTML='';if(last)last.focus()}
if(mo){d.querySelectorAll('[data-video]').forEach(function(rb){rb.addEventListener('click',function(){last=rb;var u=rb.dataset.video,t=rb.dataset.title||'Video',bx=mo.querySelector('.box');
bx.innerHTML=/\.mp4$/.test(u)?'<video src="'+u+'" controls autoplay playsinline></video>':'<iframe src="'+u+'?autoplay=1" allow="autoplay;fullscreen;encrypted-media;picture-in-picture" allowfullscreen></iframe>';
bx.firstChild.title=t;mo.setAttribute('aria-label',t);mo.classList.add('open');mo.querySelector('button').focus()})});
mo.addEventListener('click',function(e){if(e.target===mo||e.target.tagName==='BUTTON')closeM()});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&mo.classList.contains('open'))closeM()})}
var y=d.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();
