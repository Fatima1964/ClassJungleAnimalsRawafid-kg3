/* Jungle-specific animation host using the vendored AniDoodle motion helpers. */
(function(){
'use strict';
const M=window.JungleAniMath;if(!M)return;
let frame=0,observer=null,hero=null,canvas=null,ctx=null,start=0,celebration=null,seen=true,seq=0,paused=false;
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('no-motion')||paused;
const palette=['#ffda63','#a6db65','#f4a45a','#f9e6a1','#d7eea8'];
function fit(c){const r=c.getBoundingClientRect(),d=Math.min(1.5,devicePixelRatio||1);const w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));if(c.width!==w||c.height!==h){c.width=w;c.height=h;}return [w,h];}
function butterfly(g,x,y,f,size){g.save();g.translate(x,y);g.rotate(Math.sin(f*.055)*.22);let wing=Math.max(.13,Math.abs(Math.sin(f*.22)));g.fillStyle='#ffd36c';for(const sign of [-1,1]){g.save();g.scale(sign*wing,1);g.beginPath();g.moveTo(0,0);g.bezierCurveTo(6*size,-18*size,24*size,-13*size,16*size,1*size);g.bezierCurveTo(24*size,13*size,5*size,13*size,0,0);g.fill();g.restore();}g.strokeStyle='#644a29';g.lineWidth=2*size;g.beginPath();g.moveTo(0,-5*size);g.lineTo(0,7*size);g.stroke();g.restore();}
function drawHero(t){if(!canvas?.isConnected||!ctx||!seen)return;let [w,h]=fit(canvas),g=ctx;g.clearRect(0,0,w,h);let f=reduced()?0:Math.floor((t-start)*.06);for(let i=0;i<7;i++){let x=w*(.53+.065*i)+Math.sin(f*.018+i)*w*.028,y=h*(.18+.12*(i%4))+Math.cos(f*.022+i)*h*.035;butterfly(g,x,y,f+i*13,.55+(.15*(i%3)));}for(let i=0;i<12;i++){let x=w*(.49+((i*37)%48)/100),y=h*(.14+((i*19)%68)/100);g.fillStyle='rgba(255,241,161,'+(.15+.18*(1+Math.sin(f*.035+i)))+')';g.beginPath();g.arc(x,y,2+(i%3),0,Math.PI*2);g.fill();}}
function drawCelebration(t){if(!celebration)return;const c=celebration,dt=Math.max(0,(t-c.start)/1000),f=Math.floor(dt*60);if(dt>=2.5||!c.el.isConnected){c.el.remove();celebration=null;return;}let [w,h]=fit(c.el),g=c.g;g.clearRect(0,0,w,h);if(reduced())return;for(let i=0;i<48;i++){let u=((c.seed+i*2654435761)>>>0)/4294967296,a=u*Math.PI*2,dist=(.12+((i*17)%31)/100)*Math.min(w,h),p=M.ease(dt/1.25),x=w/2+Math.cos(a)*dist*p*2,y=h*.4+Math.sin(a)*dist*p+dt*dt*h*.065;g.save();g.translate(x,y);g.rotate(a+dt*3);g.globalAlpha=Math.max(0,1-M.clamp01((dt-1.5)/1));g.fillStyle=palette[i%palette.length];g.fillRect(-4,-6,8,12);g.restore();}}
function tick(t){frame=0;if(document.hidden)return;drawHero(t);drawCelebration(t);if((canvas?.isConnected&&seen&&!reduced())||celebration)frame=requestAnimationFrame(tick);}
function wake(){if(!frame&&!document.hidden)frame=requestAnimationFrame(tick);}
function mount(){observer?.disconnect();hero=document.querySelector('.hero');canvas=hero?.querySelector('.jungle-ani-canvas')||null;ctx=canvas?.getContext('2d')||null;start=performance.now();seen=true;if(canvas&&ctx){if('IntersectionObserver'in window){observer=new IntersectionObserver(es=>{seen=es[0].isIntersecting;if(seen)wake();});observer.observe(canvas);}drawHero(start);wake();}}
function celebrate(points){const panel=document.querySelector('.daily-mission');if(!panel)return;celebration?.el.remove();const label=document.createElement('div');label.className='jungle-ani-success';label.setAttribute('role','status');label.textContent='Mission accomplished! +'+points+' class paw points';panel.append(label);setTimeout(()=>label.remove(),3500);if(reduced())return;const c=document.createElement('canvas');c.className='jungle-ani-confetti';c.setAttribute('aria-hidden','true');panel.append(c);const g=c.getContext('2d');if(!g){c.remove();return;}const seed=M.reactionSeed({since:{success:++seq},count:{success:seq}},'success');celebration={el:c,g,start:performance.now(),seed};wake();}
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else wake();});
document.addEventListener('click',e=>{const b=e.target.closest('[data-jungle-motion]');if(!b)return;paused=!paused;b.setAttribute('aria-pressed',String(paused));b.textContent=paused?'Play scenery':'Pause scenery';if(canvas)drawHero(performance.now());wake();});
window.JungleAni={mount,celebrate};
})();
/* Original jungle-specific scenes using the vendored AniDoodle easing and spring helpers. */
(function(){
'use strict';
const api=window.JungleAni,M=window.JungleAniMath;if(!api||!M)return;
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('no-motion')||document.documentElement.classList.contains('jungle-motion-paused');
let sceneFrame=0,sceneObserver=null;
function stopScene(){cancelAnimationFrame(sceneFrame);sceneFrame=0;sceneObserver?.disconnect();sceneObserver=null;}
function scenery(){stopScene();const el=document.querySelector('.jungle-sanctuary-canvas');if(!el)return;const g=el.getContext('2d');if(!g)return;let visible=true;
 function tick(t){sceneFrame=0;if(!el.isConnected||document.hidden||!visible)return;const r=el.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5),w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));if(el.width!==w||el.height!==h){el.width=w;el.height=h;}g.clearRect(0,0,w,h);const f=reduce()?0:t/1000;
 for(let i=0;i<6;i++){let x=w*(.06+i*.17),y=h*(.16+.055*(i%3))+Math.sin(f*.7+i)*7;g.save();g.translate(x,y);g.rotate(Math.sin(f*.8+i)*.15);g.strokeStyle='#e1cb66';g.lineWidth=1.5;g.beginPath();g.moveTo(-8,0);g.quadraticCurveTo(-4,-5-Math.sin(f*7+i)*3,0,0);g.quadraticCurveTo(4,-5-Math.sin(f*7+i)*3,8,0);g.stroke();g.restore();}
 for(let i=0;i<13;i++){const x=w*(.44+((i*19)%24)/100),y=h*(.25+((i*13)%51)/100);g.fillStyle='rgba(255,248,200,'+(.12+.15*(1+Math.sin(f*1.4+i)))+')';g.beginPath();g.arc(x,y,1.5+i%2,0,Math.PI*2);g.fill();}
 if(!reduce())sceneFrame=requestAnimationFrame(tick);}
 function wake(){if(!sceneFrame&&visible&&!document.hidden)sceneFrame=requestAnimationFrame(tick);}
 if('IntersectionObserver'in window){sceneObserver=new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible)wake();});sceneObserver.observe(el);}wake();}
function reward(id,label){const dialog=document.querySelector('#dialog[open] .pet-tile');const target=dialog||Array.from(document.querySelectorAll('.room-pet,.portrait')).find(e=>e.dataset.id===id);if(!target)return;const art=target.querySelector('.kitten-art');if(art&&!reduce()&&art.animate){const frames=[];for(let i=0;i<=12;i++){const u=i/12;const v=M.evalSeg({t0:0,tgt:[0],x0:[-1],v0:[0]},.24,i*3,.8).x[0];frames.push({translate:'0 '+(Math.sin(Math.PI*u)*v*18)+'px',scale:String(1+.06*Math.sin(Math.PI*u))});}art.animate(frames,{duration:700,easing:'linear'});}const badge=document.createElement('span');badge.className='jungle-reward-pop';badge.textContent=label;badge.setAttribute('role','status');target.append(badge);setTimeout(()=>badge.remove(),1500);}
const oldMount=api.mount;api.mount=function(){oldMount();scenery();document.querySelectorAll('[data-jungle-motion]').forEach(b=>{const off=document.documentElement.classList.contains('jungle-motion-paused');b.textContent=off?'Play scenery':'Pause scenery';b.setAttribute('aria-pressed',String(off));});};
api.reward=reward;
document.addEventListener('click',e=>{if(e.target.closest('[data-jungle-motion]')){document.documentElement.classList.toggle('jungle-motion-paused');scenery();}const p=e.target.closest('.room-pet');if(p&&!reduce()){const art=document.querySelector('#dialog[open] .pet-tile .kitten-art');art?.animate?.([{scale:'.96'},{scale:'1.04'},{scale:'1'}],{duration:420});}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopScene();else scenery();});
})();
