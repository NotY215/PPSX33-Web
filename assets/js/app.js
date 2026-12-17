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