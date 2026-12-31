document.addEventListener('DOMContentLoaded',()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 // Keep Donate available across every page that uses the shared navigation.
 const sharedNav=document.querySelector('.main-nav');
 if(sharedNav&&!sharedNav.querySelector('[aria-label="Donate"]')){
  const a=document.createElement('a');a.href='/Donate/';a.setAttribute('aria-label','Donate');a.title='Donate';
  a.innerHTML='<svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-8-4.5-8-10a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.5-8 10-8 10z"/></svg><span class="nav-label">Donate</span>';
  const github=sharedNav.querySelector('.github-link');sharedNav.insertBefore(a,github||null);
 }


 // Requirements page is part of the shared navigation on every site page.
 const requirementsNav=document.querySelector('.main-nav');
 if(requirementsNav&&!requirementsNav.querySelector('a[href="/Requirements/"]')){
  const link=document.createElement('a');link.href='/Requirements/';link.setAttribute('aria-label','Requirements');link.title='Requirements';
  link.innerHTML='<svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h5m-5 4h8"/></svg><span class="nav-label">Requirements</span>';
  const anchor=requirementsNav.querySelector('a[href="/Architecture/"]');if(anchor)anchor.after(link);else requirementsNav.appendChild(link);
  if(/^\/Requirements(?:\/|$)/i.test(location.pathname))link.classList.add('active');
 }

 // Releases page is part of the shared navigation on every site page.
 const releasesNav=document.querySelector('.main-nav');
 if(releasesNav&&!releasesNav.querySelector('a[href="/Release/"]')){
  const link=document.createElement('a');link.href='/Release/';link.setAttribute('aria-label','Releases');link.title='Releases';
  link.innerHTML='<svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h14v18l-7-4-7 4z"/><path d="M9 8h6m-6 4h6"/></svg><span class="nav-label">Releases</span>';
  const target=releasesNav.querySelector('a[href="/FAQ/"]');if(target)target.after(link);else releasesNav.appendChild(link);
  if(/^\/Release(?:\/|$)/i.test(location.pathname))link.classList.add('active');
 }

 // Mobile navigation drawer, backdrop, Escape handling and focus-safe close behavior.
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.main-nav');
 if(toggle&&nav){const marker=document.createComment('navigation-placeholder');nav.parentNode.insertBefore(marker,nav);let backdrop=document.querySelector('.nav-backdrop');if(!backdrop){backdrop=document.createElement('div');backdrop.className='nav-backdrop';backdrop.setAttribute('aria-hidden','true');document.body.appendChild(backdrop)}const mobile=()=>matchMedia('(max-width:760px)').matches;const open=()=>{if(!mobile())return;document.body.appendChild(nav);nav.classList.add('mobile-drawer','open');backdrop.classList.add('open');document.body.classList.add('nav-drawer-open');toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','Close navigation')};const close=()=>{nav.classList.remove('open','mobile-drawer');backdrop.classList.remove('open');document.body.classList.remove('nav-drawer-open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation');if(marker.parentNode)marker.parentNode.insertBefore(nav,marker.nextSibling)};toggle.addEventListener('click',()=>toggle.getAttribute('aria-expanded')==='true'?close():open());backdrop.addEventListener('click',close);nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){close();toggle.focus()}});window.addEventListener('resize',()=>{if(!mobile()&&toggle.getAttribute('aria-expanded')==='true')close()});}
 // Scroll progress and Astra-style section reveals, with a reduced-motion fallback.
 const progress=document.createElement('div');progress.className='scroll-progress';progress.setAttribute('aria-hidden','true');progress.innerHTML='<span></span>';document.body.appendChild(progress);
 const progressBar=progress.firstElementChild;const updateProgress=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progressBar.style.transform='scaleX('+(max>0?Math.min(1,window.scrollY/max):0)+')'};
 updateProgress();window.addEventListener('scroll',updateProgress,{passive:true});window.addEventListener('resize',updateProgress);
 if(!document.body.hasAttribute('data-home-motion'))document.querySelectorAll('main section,main .wiki-chapter,.donate-panel').forEach(e=>e.classList.add('reveal'));
 const els=document.querySelectorAll('.reveal');if(reduce||!('IntersectionObserver'in window)){els.forEach(e=>e.classList.add('visible','is-visible'))}else{const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible','is-visible');io.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -8% 0px'});els.forEach((e,i)=>{if(!e.style.transitionDelay)e.style.transitionDelay=(i%3*65)+'ms';io.observe(e)})}
 // Wikipedia game search: article summaries only, never compatibility ratings.
 const form=document.querySelector('#game-search-form');if(form){const input=document.querySelector('#game-search-input'),status=document.querySelector('#game-search-status'),results=document.querySelector('#game-search-results'),detail=document.querySelector('#game-detail');const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const get=async p=>{const u=new URL('https://en.wikipedia.org/w/api.php');Object.entries({...p,origin:'*',format:'json'}).forEach(([k,v])=>u.searchParams.set(k,v));const r=await fetch(u.toString(),{headers:{Accept:'application/json'}});if(!r.ok)throw Error('Wikipedia request failed');return r.json()};form.addEventListener('submit',async e=>{e.preventDefault();const q=input.value.trim();if(q.length<2)return;status.textContent='Searching Wikipedia…';results.innerHTML='';detail.hidden=true;detail.innerHTML='';try{const d=await get({action:'query',generator:'search',gsrsearch:q+' (video game OR PlayStation 3)',gsrnamespace:0,gsrlimit:10,prop:'extracts|pageimages|info',exintro:1,explaintext:1,exchars:420,piprop:'thumbnail',pithumbsize:220,inprop:'url'});const ps=Object.values(d.query?.pages||{}).sort((a,b)=>a.index-b.index);if(!ps.length){status.textContent='No matching articles. Try another title.';return}status.textContent='Found '+ps.length+' articles. Results are background information, not PPSX33 compatibility ratings.';results.innerHTML=ps.map(p=>'<article class="game-result"><img loading="lazy" src="'+esc(p.thumbnail?.source||'')+'" alt="" onerror="this.style.visibility=\'hidden\'"><div><h3>'+esc(p.title)+'</h3><p>'+esc(p.extract||'Open the article for details.')+'</p><button type="button" data-id="'+Number(p.pageid)+'">Read overview →</button><p><a href="'+esc(p.fullurl||('https://en.wikipedia.org/?curid='+p.pageid))+'" target="_blank" rel="noopener noreferrer">Wikipedia ↗</a></p></div></article>').join('');results.querySelectorAll('[data-id]').forEach(b=>b.addEventListener('click',async()=>{detail.hidden=false;detail.innerHTML='<p>Loading overview…</p>';try{const x=await get({action:'query',pageids:b.dataset.id,prop:'extracts|pageimages|info',exintro:1,explaintext:1,exchars:1800,piprop:'thumbnail',pithumbsize:420,inprop:'url'});const p=Object.values(x.query?.pages||{})[0];detail.innerHTML=(p.thumbnail?.source?'<img loading="lazy" src="'+esc(p.thumbnail.source)+'" alt="">':'')+'<h3>'+esc(p.title)+'</h3><p>'+esc(p.extract||'No overview available.')+'</p><p><a href="'+esc(p.fullurl||('https://en.wikipedia.org/?curid='+p.pageid))+'" target="_blank" rel="noopener noreferrer">Read full Wikipedia article ↗</a></p><small>Wikipedia contributor content; not a PPSX33 compatibility report.</small>';detail.scrollIntoView({behavior:reduce?'auto':'smooth',block:'nearest'})}catch{detail.innerHTML='<p>Could not load the article. Try the Wikipedia link in its result card.</p>'}}))}catch{status.textContent='Wikipedia could not be reached. Check your connection and try again.'}})}
 // Visual archive: load supported image files and matching basename .txt captions.
 const g=document.querySelector('#updates-gallery');
 if(g){
  const st=document.querySelector('#updates-status');
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const captionFor=async(name)=>{
   const stem=name.replace(/\.[^.]+$/,'');
   try{
    const r=await fetch('https://raw.githubusercontent.com/NotY215/PPSX33-Web/main/Updates/'+encodeURIComponent(stem)+'.txt',{cache:'no-cache'});
    if(!r.ok)return 'Development snapshot. See the core repository for implementation status.';
    const caption=(await r.text()).trim();
    return caption||'Development snapshot. See the core repository for implementation status.';
   }catch{return 'Development snapshot. See the core repository for implementation status.'}
  };
  fetch('https://api.github.com/repos/NotY215/PPSX33-Web/contents/Updates')
   .then(r=>{if(!r.ok)throw Error('Could not list Updates folder');return r.json()})
   .then(async files=>{
    const imgs=files.filter(f=>f.type==='file'&&/\.(png|jpe?g|webp|gif)$/i.test(f.name));
    // Sort by each image's latest Git commit timestamp, newest first.
    // Fall back to filename order if GitHub's commit API is unavailable.
    await Promise.all(imgs.map(async f=>{
     try{
      const u='https://api.github.com/repos/NotY215/PPSX33-Web/commits?path='+encodeURIComponent(f.path)+'&per_page=1';
      const r=await fetch(u,{headers:{Accept:'application/vnd.github+json'}});
      if(!r.ok)throw Error('Commit timestamp unavailable');
      const commits=await r.json();
      f._updatedAt=commits[0]?.commit?.committer?.date||commits[0]?.commit?.author?.date||'';
     }catch{f._updatedAt=''}
    }));
    imgs.sort((a,b)=>{
     if(a._updatedAt&&b._updatedAt)return Date.parse(b._updatedAt)-Date.parse(a._updatedAt)||a.name.localeCompare(b.name);
     if(a._updatedAt)return -1;
     if(b._updatedAt)return 1;
     return a.name.localeCompare(b.name);
    });
    if(!imgs.length){g.innerHTML='<div class="loading-card">No snapshots are published yet.</div>';if(st)st.textContent='No image files were found in the Updates folder.';return}
    const cards=await Promise.all(imgs.map(async f=>{
     const caption=await captionFor(f.name);
     const imageUrl='https://raw.githubusercontent.com/NotY215/PPSX33-Web/main/Updates/'+f.name.split('/').map(encodeURIComponent).join('/');
     return '<article class="update-shot"><a href="'+imageUrl+'" target="_blank" rel="noopener noreferrer"><img loading="lazy" src="'+imageUrl+'" alt="'+esc(f.name)+'"></a><div><b>'+esc(f.name)+'</b><p>'+esc(caption)+'</p></div></article>';
    }));
    g.innerHTML=cards.join('');
    if(st)st.textContent=imgs.length+' snapshot'+(imgs.length===1?'':'s')+' loaded with matching captions where available.';
   })
   .catch(()=>{
    g.innerHTML='<div class="loading-card">Gallery unavailable. Check the Updates folder in the website repository and try again.</div>';
    if(st)st.textContent='Could not load the published snapshots.';
   });
 }
});

/* Original PPSX33 interface sounds. Browsers require a user gesture before audio can start. */
(()=>{'use strict';
let audio=null,unlocked=false,startupPending=true;
const getAudio=()=>{const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;if(!audio)audio=new C();return audio};
function note(c,freq,at,dur,volume=.04,shape='sine'){const o=c.createOscillator(),g=c.createGain();o.type=shape;o.frequency.setValueAtTime(freq,at);g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(volume,at+.025);g.gain.exponentialRampToValueAtTime(.0001,at+dur);o.connect(g);g.connect(c.destination);o.start(at);o.stop(at+dur+.04)}
function play(kind){const c=getAudio();if(!c)return;if(c.state==='suspended'){c.resume().then(()=>play(kind)).catch(()=>{});return}const t=c.currentTime+.025;if(kind==='startup'){note(c,392,t,.48,.035);note(c,587.33,t+.13,.58,.03);note(c,783.99,t+.34,.72,.026);note(c,1046.5,t+.62,.82,.018)}else if(kind==='download'){note(c,659.25,t,.15,.04);note(c,783.99,t+.13,.17,.045);note(c,987.77,t+.29,.25,.05);note(c,1318.5,t+.5,.48,.035)}else{note(c,880,t,.07,.035);note(c,1174.66,t+.09,.17,.03)}}
function activate(){if(unlocked)return;unlocked=true;const c=getAudio();if(!c)return;c.resume().then(()=>{if(startupPending){startupPending=false;play('startup')}}).catch(()=>{})}
window.addEventListener('pointerdown',activate,{capture:true,passive:true});
window.addEventListener('keydown',activate,{capture:true});
window.addEventListener('load',()=>{const c=getAudio();if(c){c.resume().then(()=>{if(c.state==='running'){startupPending=false;play('startup')}}).catch(()=>{})}},{once:true});
document.addEventListener('click',event=>{const target=event.target.closest('a,button,[role="button"]');if(!target)return;if(startupPending){activate();return}const isDownload=target.dataset.ps3Sound==='download'||target.classList.contains('download-button')||target.hasAttribute('download');play(isDownload?'download':'click')},true);
window.PPSX33Sounds={play};
})();

/* Temporary holiday celebration layer. Automatically expires after 1 January 2027 (IST). */
(function(){
  'use strict';
  const expiresAt = Date.parse('2027-01-02T00:00:00+05:30');
  if (Date.now() >= expiresAt) return;
  const start = () => {
    if (!document.body || Date.now() >= expiresAt) return;
    document.body.classList.add('holiday-party-theme');
    const canvas = document.createElement('canvas');
    canvas.id = 'holiday-confetti';
    canvas.setAttribute('aria-hidden','true');
    canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:30;';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) { canvas.remove(); return; }
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width=0,height=0,raf=0,particles=[];
    const colors=['#ffd166','#ff6b8a','#73e0ff','#b69cff','#7ce7b0','#fff0c2'];
    const resize=()=>{const dpr=Math.min(window.devicePixelRatio||1,1.5);width=window.innerWidth;height=window.innerHeight;canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)};
    const seed=()=>{particles=Array.from({length:Math.min(64,Math.max(26,Math.round(width/19)))},()=>({x:Math.random()*width,y:Math.random()*height,w:3+Math.random()*4,h:5+Math.random()*7,vx:(Math.random()-.5)*.55,vy:.35+Math.random()*.85,rot:Math.random()*6.28,spin:(Math.random()-.5)*.045,color:colors[Math.floor(Math.random()*colors.length)],alpha:.35+Math.random()*.55,phase:Math.random()*6.28}))};
    resize();seed();window.addEventListener('resize',()=>{resize();seed()},{passive:true});
    if(reduced){ctx.clearRect(0,0,width,height);return}
    const draw=()=>{if(Date.now()>=expiresAt){cancelAnimationFrame(raf);canvas.remove();document.body.classList.remove('holiday-party-theme');return}ctx.clearRect(0,0,width,height);for(const p of particles){p.x+=p.vx+Math.sin(p.phase)*.16;p.y+=p.vy;p.rot+=p.spin;p.phase+=.012;if(p.y>height+16){p.y=-16;p.x=Math.random()*width}if(p.x<-12)p.x=width+12;if(p.x>width+12)p.x=-12;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.globalAlpha=p.alpha;ctx.fillStyle=p.color;ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);ctx.restore()}raf=requestAnimationFrame(draw)};
    raf=requestAnimationFrame(draw);
    const expiryDelay=Math.max(0,expiresAt-Date.now());
    window.setTimeout(()=>{cancelAnimationFrame(raf);canvas.remove();document.body.classList.remove('holiday-party-theme')},expiryDelay);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();


/* === DELUXE HOLIDAY EXPERIENCE: trees, Santa, gifts, snow, fireworks + opt-in bells === */
(function(){
  'use strict';
  var endAt = Date.parse('2027-01-02T00:00:00+05:30');
  if (Date.now() >= endAt || document.getElementById('holiday-deluxe-layer')) return;

  function boot(){
    if (!document.body || Date.now() >= endAt || document.getElementById('holiday-deluxe-layer')) return;
    var style = document.createElement('style');
    style.id = 'holiday-deluxe-style';
    style.textContent = [
      'body.holiday-party-theme{--holiday-gold:#ffd166;--holiday-red:#ff617d;--holiday-green:#49d69a;}',
      '#holiday-deluxe-layer{position:fixed;inset:0;z-index:26;pointer-events:none;overflow:hidden;isolation:isolate;}',
      '#holiday-deluxe-layer .holiday-lights{position:absolute;top:0;left:0;width:100%;height:34px;opacity:.95;background:radial-gradient(circle at 4% 13px,#ffdf70 0 4px,transparent 5px),radial-gradient(circle at 12% 17px,#ff6b8a 0 4px,transparent 5px),radial-gradient(circle at 20% 12px,#72e7ff 0 4px,transparent 5px),radial-gradient(circle at 28% 17px,#8cf0b4 0 4px,transparent 5px),radial-gradient(circle at 36% 12px,#ffdf70 0 4px,transparent 5px),radial-gradient(circle at 44% 17px,#ff6b8a 0 4px,transparent 5px),radial-gradient(circle at 52% 12px,#72e7ff 0 4px,transparent 5px),radial-gradient(circle at 60% 17px,#8cf0b4 0 4px,transparent 5px),radial-gradient(circle at 68% 12px,#ffdf70 0 4px,transparent 5px),radial-gradient(circle at 76% 17px,#ff6b8a 0 4px,transparent 5px),radial-gradient(circle at 84% 12px,#72e7ff 0 4px,transparent 5px),radial-gradient(circle at 92% 17px,#8cf0b4 0 4px,transparent 5px),linear-gradient(175deg,transparent 0 8px,rgba(220,235,255,.35) 9px 10px,transparent 11px);filter:drop-shadow(0 0 5px #ffd166);animation:holiday-twinkle 2s ease-in-out infinite alternate;}',
      '#holiday-deluxe-layer .holiday-tree{position:absolute;bottom:-12px;width:clamp(78px,10vw,138px);height:auto;max-height:25vh;object-fit:contain;filter:drop-shadow(0 0 16px rgba(255,205,100,.5));opacity:.92;}',
      '#holiday-deluxe-layer .holiday-tree.left{left:8px;}#holiday-deluxe-layer .holiday-tree.right{right:8px;transform:scaleX(-1);}',
      '#holiday-deluxe-layer .holiday-santa{position:absolute;top:54px;left:-130px;font-size:clamp(38px,5vw,64px);white-space:nowrap;filter:drop-shadow(0 5px 12px rgba(255,210,130,.4));animation:holiday-santa-flight 27s linear infinite;}',
      '#holiday-deluxe-layer .holiday-santa span{display:inline-block;animation:holiday-bob 1.8s ease-in-out infinite;}',
      '#holiday-deluxe-layer .holiday-sticker{position:absolute;font-size:clamp(25px,3.2vw,42px);filter:drop-shadow(0 4px 12px rgba(0,0,0,.25));animation:holiday-float 4s ease-in-out infinite;}',
      '#holiday-deluxe-layer .holiday-sticker.bell{top:48px;left:3%;}#holiday-deluxe-layer .holiday-sticker.gift{top:46px;right:3%;animation-delay:-1.7s;}',
      '#holiday-deluxe-layer .holiday-sticker.candy{bottom:19%;left:2%;animation-delay:-2.4s;}#holiday-deluxe-layer .holiday-sticker.star{bottom:20%;right:2%;animation-delay:-.8s;}',
      '#holiday-deluxe-layer .holiday-snow{position:absolute;inset:0;opacity:.24;background-image:radial-gradient(2px 2px at 20px 30px,#fff 98%,transparent),radial-gradient(2px 2px at 100px 80px,#fff 98%,transparent),radial-gradient(1.5px 1.5px at 180px 150px,#fff 98%,transparent),radial-gradient(2px 2px at 260px 45px,#fff 98%,transparent);background-size:300px 220px;animation:holiday-snowfall 16s linear infinite;}',
      '#holiday-deluxe-layer canvas{position:absolute;inset:0;width:100%;height:100%;}',
      '#holiday-audio-toggle{position:fixed;right:18px;bottom:18px;z-index:1200;pointer-events:auto;border:1px solid rgba(255,218,130,.55);border-radius:999px;padding:11px 15px;background:linear-gradient(135deg,rgba(23,91,65,.96),rgba(111,35,58,.96));color:#fff7dc;font:700 13px/1.2 system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.32),0 0 20px rgba(255,205,100,.18);cursor:pointer;backdrop-filter:blur(12px);}',
      '#holiday-audio-toggle:hover{transform:translateY(-2px);box-shadow:0 10px 34px rgba(255,205,100,.25);}',
      '#holiday-audio-credit{position:fixed;right:18px;bottom:62px;z-index:1200;color:#fff2cf;background:rgba(8,15,24,.86);padding:5px 8px;border-radius:7px;font:10px/1.4 system-ui,sans-serif;pointer-events:none;}',
      '#holiday-welcome{position:relative;z-index:2;text-align:center;padding:9px 14px;background:linear-gradient(90deg,rgba(91,20,43,.97),rgba(15,91,65,.97),rgba(91,20,43,.97));color:#fff1cb;border-bottom:1px solid rgba(255,218,130,.35);font:700 13px/1.45 system-ui,sans-serif;letter-spacing:.04em;text-shadow:0 1px 10px rgba(255,220,150,.3);}',
      '@keyframes holiday-twinkle{from{opacity:.62;filter:drop-shadow(0 0 3px #ffd166)}to{opacity:1;filter:drop-shadow(0 0 10px #ffd166)}}',
      '@keyframes holiday-santa-flight{0%{transform:translateX(0)}100%{transform:translateX(calc(100vw + 280px))}}',
      '@keyframes holiday-bob{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-8px) rotate(3deg)}}',
      '@keyframes holiday-float{0%,100%{transform:translateY(0) rotate(-7deg)}50%{transform:translateY(-13px) rotate(8deg)}}',
      '@keyframes holiday-snowfall{from{background-position:0 -220px,80px -220px,160px -220px,240px -220px}to{background-position:0 900px,80px 900px,160px 900px,240px 900px}}',
      '@media(max-width:700px){#holiday-deluxe-layer .holiday-tree{width:76px;opacity:.7}#holiday-deluxe-layer .holiday-sticker.candy,#holiday-deluxe-layer .holiday-sticker.star{display:none}#holiday-audio-toggle{right:10px;bottom:10px;padding:9px 12px}}',
      '@media(prefers-reduced-motion:reduce){#holiday-deluxe-layer *,#holiday-audio-toggle{animation:none!important;transition:none!important}}'
    ].join('');
    document.head.appendChild(style);

    var layer = document.createElement('div');
    layer.id = 'holiday-deluxe-layer';
    layer.setAttribute('aria-hidden','true');
    layer.innerHTML = '<div class="holiday-lights"></div><div class="holiday-snow"></div><div class="holiday-santa"><span>🎅 🛷 🦌</span></div><div class="holiday-sticker bell">🔔</div><div class="holiday-sticker gift">🎁</div><div class="holiday-sticker candy">🍬</div><div class="holiday-sticker star">⭐</div><img class="holiday-tree left" alt="" src="https://commons.wikimedia.org/wiki/Special:FilePath/500px-Xmas_tree_animated.gif"><img class="holiday-tree right" alt="" src="https://commons.wikimedia.org/wiki/Special:FilePath/500px-Xmas_tree_animated.gif"><canvas id="holiday-fireworks"></canvas>';
    document.body.appendChild(layer);

    var banner = document.createElement('div');
    banner.id = 'holiday-welcome';
    banner.textContent = '🎄 ✨ SEASON OF CELEBRATION · MERRY CHRISTMAS & HAPPY NEW YEAR · SPREAD THE JOY ✨ 🎁';
    document.body.insertBefore(banner,document.body.firstChild);

    var sound = document.createElement('audio');
    sound.id = 'holiday-jingle-audio';
    sound.preload = 'none';
    sound.loop = true;
    sound.src = 'https://commons.wikimedia.org/wiki/Special:FilePath/WWS_Santa8217sToyfactory.ogg';
    document.body.appendChild(sound);
    var soundButton = document.createElement('button');
    soundButton.id = 'holiday-audio-toggle';
    soundButton.type = 'button';
    soundButton.textContent = '🔔 Enable jingle bells';
    soundButton.setAttribute('aria-pressed','false');
    soundButton.title = 'Play or pause the Wikimedia Commons Christmas bell recording';
    document.body.appendChild(soundButton);
    var credit = document.createElement('div');
    credit.id = 'holiday-audio-credit';
    credit.textContent = 'Audio: Work With Sounds / La Fonderie · CC BY 4.0';
    document.body.appendChild(credit);
    soundButton.addEventListener('click',function(){
      if(sound.paused){
        sound.play().then(function(){soundButton.textContent='🔕 Turn bells off';soundButton.setAttribute('aria-pressed','true');})
          .catch(function(){soundButton.textContent='🔔 Tap to retry bells';});
      }else{sound.pause();soundButton.textContent='🔔 Enable jingle bells';soundButton.setAttribute('aria-pressed','false');}
    });

    var canvas=document.getElementById('holiday-fireworks');
    var ctx=canvas.getContext('2d');
    var w=0,h=0,dpr=1,bursts=[],lastLaunch=0,raf=0;
    var reduced=window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function resize(){dpr=Math.min(window.devicePixelRatio||1,1.5);w=window.innerWidth;h=window.innerHeight;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);}
    function launch(now){
      var x=w*(.12+Math.random()*.76), target=h*(.12+Math.random()*.43);
      bursts.push({x:x,y:h+10,tx:x+(Math.random()-.5)*70,ty:target,age:0,phase:'rise',particles:[],hue:Math.floor(Math.random()*360)});
    }
    function frame(now){
      if(Date.now()>=endAt){cleanup();return;}
      ctx.clearRect(0,0,w,h);
      if(now-lastLaunch>1450){launch(now);lastLaunch=now;}
      for(var i=bursts.length-1;i>=0;i--){
        var b=bursts[i];
        if(b.phase==='rise'){
          b.x+=(b.tx-b.x)*.035;b.y+=(b.ty-b.y)*.055;b.age++;
          ctx.beginPath();ctx.moveTo(b.x,b.y+18);ctx.lineTo(b.x,b.y+38);ctx.strokeStyle='rgba(255,225,170,.8)';ctx.lineWidth=2;ctx.stroke();
          if(b.age>34){b.phase='burst';for(var j=0;j<34;j++){var a=Math.PI*2*j/34+(Math.random()-.5)*.16;var speed=1.1+Math.random()*3.1;b.particles.push({x:b.x,y:b.y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life:38+Math.random()*22,max:60,size:1+Math.random()*2.2});}}
        }else{
          for(var k=b.particles.length-1;k>=0;k--){var p=b.particles[k];p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.vx*=.99;p.life--;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle='hsl('+b.hue+',100%,68%)';ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();if(p.life<=0)b.particles.splice(k,1);}
          ctx.globalAlpha=1;
          if(!b.particles.length)bursts.splice(i,1);
        }
      }
      raf=requestAnimationFrame(frame);
    }
    function cleanup(){
      cancelAnimationFrame(raf);sound.pause();sound.removeAttribute('src');sound.load();
      layer.remove();banner.remove();soundButton.remove();credit.remove();style.remove();
      document.body.classList.remove('holiday-party-theme');
    }
    resize();window.addEventListener('resize',resize,{passive:true});
    if(!reduced)raf=requestAnimationFrame(frame);
    window.setTimeout(cleanup,Math.max(0,endAt-Date.now()));
    window.addEventListener('pagehide',function(){cancelAnimationFrame(raf);sound.pause();},{once:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();


/* Add a freely licensed animated Santa sleigh rider from Wikimedia Commons. */
(function(){
  function addSanta(){
    var host=document.querySelector('#holiday-deluxe-layer .holiday-santa span');
    if(!host || host.querySelector('.holiday-santa-art')) return;
    var img=document.createElement('img');
    img.className='holiday-santa-art';
    img.src='https://commons.wikimedia.org/wiki/Special:FilePath/Santa_on_reindeer.gif';
    img.alt='';
    img.width=64;img.height=78;
    img.loading='eager';
    img.style.cssText='width:64px;height:78px;object-fit:contain;vertical-align:middle;filter:drop-shadow(0 4px 10px rgba(255,210,130,.45));';
    host.insertBefore(img,host.firstChild);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addSanta,{once:true});else addSanta();
})();


/* MyInstants visitor-triggered soundboard: the two requested original sound buttons. */
(function(){
  function mountMyInstantsSoundboard(){
    if(!document.body || document.getElementById('holiday-myinstants-launcher')) return;
    var legacy=document.getElementById('holiday-audio-toggle');
    var legacyAudio=document.getElementById('holiday-jingle-audio');
    var legacyCredit=document.getElementById('holiday-audio-credit');
    if(legacy) legacy.remove();
    if(legacyAudio){legacy.pause();legacy.remove();}
    if(legacyCredit) legacyCredit.remove();

    var launcher=document.createElement('button');
    launcher.id='holiday-myinstants-launcher';
    launcher.type='button';
    launcher.textContent='🔊 Christmas sounds';
    launcher.setAttribute('aria-expanded','false');
    launcher.style.cssText='position:fixed;right:18px;bottom:18px;z-index:1300;border:1px solid rgba(255,218,130,.65);border-radius:999px;padding:12px 17px;background:linear-gradient(135deg,#175b41,#6f233a);color:#fff7dc;font:700 13px system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.32),0 0 20px rgba(255,205,100,.2);cursor:pointer;';

    var panel=document.createElement('section');
    panel.id='holiday-myinstants-panel';
    panel.hidden=true;
    panel.setAttribute('aria-label','Christmas sound buttons');
    panel.style.cssText='position:fixed;right:18px;bottom:70px;z-index:1300;width:min(290px,calc(100vw - 28px));padding:14px;border:1px solid rgba(255,218,130,.5);border-radius:16px;background:rgba(13,22,29,.97);color:#fff4d6;box-shadow:0 14px 42px rgba(0,0,0,.42);backdrop-filter:blur(14px);font:13px/1.4 system-ui,sans-serif;';
    panel.innerHTML='<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px"><strong>🎄 Christmas soundboard</strong><button type="button" id="holiday-myinstants-close" aria-label="Close soundboard" style="border:0;background:transparent;color:#fff;font-size:20px;cursor:pointer">×</button></div><div style="display:flex;gap:12px;justify-content:space-around;align-items:flex-start;flex-wrap:wrap"><div style="width:116px;text-align:center"><div style="font-weight:700;margin-bottom:4px">🔔 Bells</div><iframe title="Christmas bells sound button" src="https://www.myinstants.com/instant/christmas-bells-91179/embed/" width="110" height="200" frameborder="0" scrolling="no" loading="lazy" allow="autoplay"></iframe></div><div style="width:116px;text-align:center"><div style="font-weight:700;margin-bottom:4px">🎅 Santa says</div><iframe title="Ho ho ho Merry Christmas sound button" src="https://www.myinstants.com/instant/ho-ho-ho-merry-christmas-83131/embed/" width="110" height="200" frameborder="0" scrolling="no" loading="lazy" allow="autoplay"></iframe></div></div><div style="font-size:10px;opacity:.72;text-align:center;margin-top:8px">Sounds play only when you press their buttons. Sound buttons hosted by MyInstants.</div>';

    document.body.appendChild(panel);
    document.body.appendChild(launcher);
    function toggle(force){
      var open=typeof force==='boolean'?force:panel.hidden;
      panel.hidden=!open;
      launcher.setAttribute('aria-expanded',String(open));
      launcher.textContent=open?'🔊 Close soundboard':'🔊 Christmas sounds';
    }
    launcher.addEventListener('click',function(){toggle();});
    panel.querySelector('#holiday-myinstants-close').addEventListener('click',function(){toggle(false);});
    var expiry=Date.parse('2027-01-02T00:00:00+05:30');
    window.setTimeout(function(){panel.remove();launcher.remove();},Math.max(0,expiry-Date.now()));
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountMyInstantsSoundboard,{once:true});
  else mountMyInstantsSoundboard();
})();



/* New Year 2027 theme: remove all Christmas/Santa/soundboard UI and mount interactive fireworks. */
(function(){
  function mountNewYearTheme(){
    if(!document.body || document.getElementById('newyear-2027-layer')) return;
    [
      'holiday-deluxe-layer','holiday-welcome','holiday-audio-toggle',
      'holiday-jingle-audio','holiday-audio-credit','holiday-myinstants-launcher',
      'holiday-myinstants-panel'
    ].forEach(function(id){
      var node=document.getElementById(id);
      if(node){if(node.pause)node.pause();node.remove();}
    });
    document.querySelectorAll('style').forEach(function(node){
      if(node.textContent && (node.textContent.indexOf('holiday-deluxe-layer')!==-1 ||
          node.textContent.indexOf('holiday-welcome')!==-1)) node.remove();
    });
    document.body.classList.remove('holiday-party-theme');

    var expiry=Date.parse('2027-01-02T00:00:00+05:30');
    if(Date.now()>=expiry) return;

    var style=document.createElement('style');
    style.id='newyear-2027-style';
    style.textContent=
      '#newyear-2027-layer{position:fixed;inset:0;z-index:1200;pointer-events:none;overflow:hidden;font-family:system-ui,sans-serif}' +
      '#newyear-2027-canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}' +
      '#newyear-2027-banner{position:fixed;z-index:1201;top:12px;left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100vw - 24px);box-sizing:border-box;padding:11px 20px;border:1px solid rgba(255,220,140,.7);border-radius:18px;background:linear-gradient(110deg,rgba(10,24,55,.94),rgba(55,20,78,.94),rgba(10,48,65,.94));color:#fff5cf;text-align:center;font-size:clamp(12px,2vw,16px);font-weight:800;letter-spacing:.06em;box-shadow:0 8px 35px rgba(0,0,0,.3),0 0 25px rgba(255,205,90,.2);backdrop-filter:blur(10px);pointer-events:none}' +
      '#newyear-2027-banner .ny-year{color:#ffd36d;text-shadow:0 0 15px rgba(255,211,109,.65)}' +
      '#newyear-2027-controls{position:fixed;z-index:1202;right:16px;bottom:16px;display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;pointer-events:auto}' +
      '#newyear-2027-controls button{border:1px solid rgba(255,220,140,.72);border-radius:999px;padding:11px 15px;background:linear-gradient(135deg,#152c58,#54235e);color:#fff6d9;font:700 12px system-ui,sans-serif;box-shadow:0 7px 24px rgba(0,0,0,.32);cursor:pointer;backdrop-filter:blur(10px)}' +
      '#newyear-2027-controls button:focus-visible{outline:3px solid #ffe28a;outline-offset:3px}' +
      '#newyear-2027-caption{position:fixed;z-index:1201;left:16px;bottom:18px;color:#fff1c7;font:700 11px system-ui,sans-serif;text-shadow:0 2px 8px #000;pointer-events:none}' +
      '@media(max-width:600px){#newyear-2027-banner{top:8px;padding:9px 12px;letter-spacing:.02em}#newyear-2027-controls{right:10px;bottom:10px;left:10px;justify-content:center}#newyear-2027-controls button{padding:10px 12px}#newyear-2027-caption{display:none}}' +
      '@media(prefers-reduced-motion:reduce){#newyear-2027-layer *{animation:none!important;transition:none!important}}';
    document.head.appendChild(style);

    var layer=document.createElement('div');
    layer.id='newyear-2027-layer';
    layer.setAttribute('aria-hidden','true');
    layer.innerHTML='<canvas id="newyear-2027-canvas"></canvas>';
    document.body.appendChild(layer);

    var banner=document.createElement('div');
    banner.id='newyear-2027-banner';
    banner.innerHTML='✨ WELCOME <span class="ny-year">2027</span> · NEW YEAR, NEW BEGINNINGS · LET THE SKY SHINE ✨';
    document.body.appendChild(banner);

    var controls=document.createElement('div');
    controls.id='newyear-2027-controls';
    controls.innerHTML='<button type="button" id="newyear-launch">🎆 Launch fireworks</button><button type="button" id="newyear-style">Design: Starburst ✦</button>';
    document.body.appendChild(controls);

    var caption=document.createElement('div');
    caption.id='newyear-2027-caption';
    caption.textContent='Tap “Launch fireworks” to create your own display';
    document.body.appendChild(caption);

    var canvas=document.getElementById('newyear-2027-canvas');
    var ctx=canvas.getContext('2d');
    var w=0,h=0,dpr=1,bursts=[],raf=0,lastAuto=0,styleIndex=0;
    var reduced=!!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var styles=['Starburst ✦','Golden ring ◎','Spiral galaxy ✧'];
    function resize(){
      dpr=Math.min(window.devicePixelRatio||1,1.5);
      w=window.innerWidth;h=window.innerHeight;
      canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
    }
    function launch(x,y,kind){
      var hue=[45,190,285,335,125][Math.floor(Math.random()*5)];
      var count=kind===1?56:kind===2?72:48;
      var particles=[];
      for(var i=0;i<count;i++){
        var angle=(Math.PI*2*i/count)+(Math.random()-.5)*.08;
        var speed=kind===1?2.25:kind===2?1.15+(i/count)*2.5:1.4+Math.random()*2.6;
        if(kind===0 && i%2===0)speed*=.55;
        if(kind===2)angle+=i*.035;
        particles.push({x:x,y:y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,
          life:48+Math.random()*28,max:76,size:1.2+Math.random()*2.2,
          hue:hue+(Math.random()*28-14),twinkle:Math.random()>.55});
      }
      bursts.push({x:x,y:y,particles:particles,ring:kind===1,age:0});
      if(reduced){
        ctx.save();
        particles.forEach(function(p){ctx.fillStyle='hsl('+p.hue+',100%,70%)';ctx.beginPath();ctx.arc(x+Math.cos(Math.atan2(p.vy,p.vx))*35,y+Math.sin(Math.atan2(p.vy,p.vx))*35,2,0,Math.PI*2);ctx.fill();});
        ctx.restore();
        window.setTimeout(function(){ctx.clearRect(0,0,w,h);},900);
      }
    }
    function frame(now){
      if(Date.now()>=expiry){cleanup();return;}
      ctx.clearRect(0,0,w,h);
      if(now-lastAuto>1850){
        launch(w*(.12+Math.random()*.76),h*(.16+Math.random()*.48),Math.floor(Math.random()*3));
        lastAuto=now;
      }
      for(var i=bursts.length-1;i>=0;i--){
        var b=bursts[i];b.age++;
        if(b.ring){
          ctx.beginPath();ctx.arc(b.x,b.y,Math.min(80,b.age*2.2),0,Math.PI*2);
          ctx.strokeStyle='rgba(255,220,120,'+Math.max(0,1-b.age/36)+')';ctx.lineWidth=2;ctx.stroke();
        }
        for(var j=b.particles.length-1;j>=0;j--){
          var p=b.particles[j];p.x+=p.vx;p.y+=p.vy;p.vy+=.018;p.vx*=.988;p.life--;
          var alpha=Math.max(0,p.life/p.max);
          ctx.globalAlpha=alpha;
          ctx.fillStyle='hsl('+p.hue+',100%,'+(p.twinkle?'76%':'62%')+')';
          ctx.beginPath();ctx.arc(p.x,p.y,p.size*(p.twinkle?(p.life%8<4?1.5:0.75):1),0,Math.PI*2);ctx.fill();
          if(p.life<=0)b.particles.splice(j,1);
        }
        ctx.globalAlpha=1;
        if(!b.particles.length)bursts.splice(i,1);
      }
      raf=requestAnimationFrame(frame);
    }
    function cleanup(){
      cancelAnimationFrame(raf);
      layer.remove();banner.remove();controls.remove();caption.remove();style.remove();
    }
    document.getElementById('newyear-launch').addEventListener('click',function(){
      launch(w*(.2+Math.random()*.6),h*(.18+Math.random()*.48),styleIndex);
    });
    document.getElementById('newyear-style').addEventListener('click',function(){
      styleIndex=(styleIndex+1)%styles.length;
      this.textContent='Design: '+styles[styleIndex];
      caption.textContent='Selected '+styles[styleIndex]+' · press Launch fireworks';
    });
    resize();
    window.addEventListener('resize',resize,{passive:true});
    if(!reduced)raf=requestAnimationFrame(frame);
    else caption.textContent='Reduced-motion mode · launch a static fireworks design';
    window.setTimeout(cleanup,Math.max(0,expiry-Date.now()));
    window.addEventListener('pagehide',function(){cancelAnimationFrame(raf);},{once:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountNewYearTheme,{once:true});
  else mountNewYearTheme();
})();
