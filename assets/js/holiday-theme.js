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