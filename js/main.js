
{
// Draws the trail illustration at the top of the page and the row of jump links.
// To add or rename a stop: edit the list below. Each entry is
//   ["section-id", "Label on the trail", [x, y]]
// where section-id matches the id="" of a <section> in index.html,
// and x, y place the dot on the 1200 x 520 drawing (x grows right, y grows down).
const stops=[
 ["statement","Purpose",[95,476]],
 ["values","Core values",[150,448]],
 ["critic","Critic & champion",[420,398]],
 ["best-self","Best self",[545,365]],
 ["strengths","Strengths",[660,330]],
 ["coaching","Coaching",[870,248]],
 ["quest","Quest team",[960,200]],
 ["summit","Where I'm headed",[1050,135]]
];
const pts=[[40,500],...stops.map(s=>s[2])];
let d=`M${pts[0]}`;
for(let i=0;i<pts.length-1;i++){
  const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;
  const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];
  d+=` C${c1} ${c2} ${p2}`;
}
document.getElementById('path').setAttribute('d',d);
document.getElementById('stops').innerHTML=stops.map(([id,label,[x,y]],i)=>{
  const up=i%2===0,last=i===stops.length-1;
  const col=i%2?'#9fc4ff':'#ff9fcf';
  const flag=last?`<path d="M${x} ${y} v-46 l30 10 -30 10" fill="#ffd98a" stroke="#fff" stroke-width="2"/>`:'';
  // finished stops get a checkmark; the last stop (where I'm headed) is still in progress
  const mark=last
    ?`<circle class="now" cx="${x}" cy="${y}" r="13" fill="none" stroke="#ffd98a" stroke-width="3"/><circle cx="${x}" cy="${y}" r="6" fill="#ffd98a"/>`
    :`<g class="chk"><circle cx="${x}" cy="${y}" r="12" fill="${col}" stroke="#fff" stroke-width="2.5" style="filter:drop-shadow(0 0 6px ${col})"/><path d="M${x-5} ${y} l3.5 4 l6.5 -8" fill="none" stroke="#14211a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  return `<a href="#${id}">${flag}${mark}<text x="${x}" y="${last?y-56:up?y+34:y-22}" text-anchor="middle">${label}</text></a>`;
}).join('');
document.getElementById('jump').innerHTML=[stops[0],["semester","Semester in pictures"],...stops.slice(1),["play","Climb my mountain"]].map(([id,label])=>`<a href="#${id}">${label}</a>`).join('');
document.getElementById('str').innerHTML=[1,2,3,4,5].map(n=>`<div class="srow"><div class="n">${n}</div><div class="bar"><div class="ph"><b>To add:</b> strength ${n} and how it shows up</div></div></div>`).join('');

// Pause the looping videos for visitors who prefer reduced motion
if(matchMedia('(prefers-reduced-motion: reduce)').matches){
  for(const v of document.querySelectorAll('video')){v.pause();v.removeAttribute('autoplay');v.controls=true}
}
}
// Spotify music card
{
const p=document.getElementById('player'),b=document.getElementById('pbtn'),panel=document.getElementById('ppanel');
const id=(panel.dataset.track||'').trim();
panel.innerHTML=id
  ?`<iframe src="https://open.spotify.com/embed/track/${encodeURIComponent(id)}?utm_source=generator&theme=0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="To Be Free by Night Tapes on Spotify"></iframe>`
  :`<a class="alt-link" href="https://open.spotify.com/track/2f526wBHCGx6u6HsbF0uAE" target="_blank" rel="noopener">Listen on Spotify</a>`;
b.addEventListener('click',()=>{const o=p.classList.toggle('open');b.setAttribute('aria-expanded',o)});
}
// Fairy lights
{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const c=document.getElementById('fairy'),x=c.getContext('2d');let W,H,dpr;
const dots=Array.from({length:55},()=>({x:Math.random(),y:Math.random(),r:1+Math.random()*2.2,s:.00004+Math.random()*.00012,p:Math.random()*6.3,h:['255,214,140','150,200,255','255,170,210','255,245,200','170,225,255','255,190,225'][Math.floor(Math.random()*6)]}));
function size(){dpr=devicePixelRatio||1;W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}
function draw(t){x.clearRect(0,0,W,H);
 for(const d of dots){if(!still){d.y-=d.s*16;d.x+=Math.sin(t/3000+d.p)*.00015;if(d.y<-.02){d.y=1.02;d.x=Math.random()}}
  const a=still?.6:.35+.5*(0.5+0.5*Math.sin(t/700+d.p)),px=d.x*W,py=d.y*H,R=d.r*5;
  const gr=x.createRadialGradient(px,py,0,px,py,R);gr.addColorStop(0,`rgba(${d.h},${a})`);gr.addColorStop(.25,`rgba(${d.h},${a*.5})`);gr.addColorStop(1,`rgba(${d.h},0)`);
  x.fillStyle=gr;x.beginPath();x.arc(px,py,R,0,6.3);x.fill()}
 if(!still)requestAnimationFrame(draw)}
size();addEventListener('resize',size);requestAnimationFrame(draw);
}
// Butterfly that follows your cursor and flutters to wherever you click
{
const bf=document.getElementById('bfly'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let tx=innerWidth-90,ty=innerHeight-90,cx=tx,cy=ty,speed=.05,fastUntil=0;
addEventListener('pointermove',e=>{tx=e.clientX+18;ty=e.clientY+18},{passive:true});
addEventListener('pointerdown',e=>{
  tx=e.clientX;ty=e.clientY;speed=.14;fastUntil=performance.now()+900;bf.classList.add('fast');
  if(still)return;
  for(let i=0;i<10;i++){const s=document.createElement('span');s.className='spark';const a=i/10*6.283+Math.random()*.5,r=30+Math.random()*40;
    s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';s.style.setProperty('--dx',Math.cos(a)*r+'px');s.style.setProperty('--dy',Math.sin(a)*r+'px');
    document.body.appendChild(s);setTimeout(()=>s.remove(),950)}
},{passive:true});
(function step(t){
  if(t>fastUntil&&speed>.05){speed=.05;bf.classList.remove('fast')}
  const dx=tx-cx,dy=ty-cy;cx+=dx*speed;cy+=dy*speed;
  const hov=still?0:Math.sin(t/420)*5,sway=still?0:Math.cos(t/650)*4,tilt=Math.max(-30,Math.min(30,dx*.25));
  bf.style.transform=`translate(${cx-28+sway}px,${cy-24+hov}px) rotate(${tilt}deg)`;
  requestAnimationFrame(step)})(0);
}
// Mountain climb game: a small platformer in the coaching section
{
const cv=document.getElementById('climb');
if(cv){
const x=cv.getContext('2d'),wrap=cv.parentElement,msg=document.getElementById('climbmsg'),hud=document.getElementById('climbhud');
const VW=480,VH=360,WH=2200,G=.5,JUMP=-10.6,SPD=3.3;
// Ledges: each label shows when you land there. Edit to match your journey ("" = plain ledge).
const labels=["","","","Retreat 1","","","","","","","","Retreat 2","","","","Retreat 3","","","","Quest"];
// Obstacles that drift between ledges. Touching one sends you back to your last labelled ledge.
// Each entry: [name, ledge it drifts above]
const fears=[["Self-doubt",2],["Fear",5],["Insecurity",13],["Overwhelm",14],["Comparison",16],["Perfectionism",17],["Imposter syndrome",18]];
const plats=[{x:0,y:WH-40,w:VW,label:""}];
let cxp=240;
for(let i=0;i<labels.length;i++){
  const last=i===labels.length-1,w=last?150:84+((i*37)%40);
  let c=cxp+(i%2?1:-1)*(70+((i*53)%80));
  if(c<w/2+10||c>VW-w/2-10)c=cxp-(c-cxp);
  c=Math.max(w/2+10,Math.min(VW-w/2-10,c));cxp=c;
  plats.push({x:c-w/2,y:WH-40-(i+1)*96,w,label:labels[i]});
}
const top=plats[plats.length-1];
// The inner champion: a glowing ledge that launches you up past the next few ledges
const pad=plats[8];pad.pad=true;
x.font='600 12px Inter,system-ui,sans-serif';
const obs=fears.map(([t,lvl],i)=>{const q=plats[lvl],w=Math.ceil(x.measureText(t).width)+22;
  return{t,w,h:24,y:q.y-58,x:(i*97)%(VW-w),v:(i%2?1:-1)*(.7+(i%3)*.35)}});
// The inner critic: one big, slow storm right below the inner champion
obs.push({t:'Inner critic',big:true,w:210,h:44,y:plats[7].y-70,x:120,v:.55});
// night sky: stars and mountain ranges, generated once
const rnd=(n=>()=>(n=(n*16807)%2147483647)/2147483647)(7);
const stars=Array.from({length:80},()=>({x:rnd()*VW,y:rnd()*VH*.75,r:.4+rnd()*1.2,p:rnd()*6.3}));
const ranges=[{c:'#2a4a3a',snow:'#dfe9e0',f:.04,base:.42,amp:70,n:7},{c:'#21402f',snow:'#c9d9cc',f:.08,base:.52,amp:60,n:9},{c:'#183424',snow:null,f:.14,base:.64,amp:46,n:11},{c:'#10261a',snow:null,f:.22,base:.78,amp:34,n:14}]
  .map(r=>({...r,pts:Array.from({length:r.n+1},(_,i)=>[i*VW/r.n+(rnd()-.5)*20,(rnd()*.8+.2)*r.amp])}));
let p,cam,keys={},won,run=false,check,camp,best,raf=0,scale=1,flash=0,t0=0,land=0,boost=0;
function reset(){p={x:VW/2-11,y:WH-80,vx:0,vy:0,on:false,face:1};cam=WH-VH;won=false;check=camp=plats[0];best=0;boost=0;hud.textContent='Base camp'}
reset();
function size(){const w=wrap.clientWidth;scale=w/VW;cv.width=Math.round(w*devicePixelRatio);cv.height=Math.round(VH*scale*devicePixelRatio);cv.style.height=VH*scale+'px';draw(t0)}
function respawn(q){p.x=q.x+q.w/2-11;p.y=q.y-40;p.vx=p.vy=0}
function step(){
  const dir=(keys.r?1:0)-(keys.l?1:0);
  p.vx=dir*SPD;if(dir)p.face=dir;
  if(keys.j&&p.on){p.vy=JUMP;p.on=false}
  p.vy=Math.min(p.vy+G,14);
  const oy=p.y,wasOn=p.on,fall=p.vy;p.x+=p.vx;p.y+=p.vy;
  p.x=Math.max(0,Math.min(VW-22,p.x));
  p.on=false;
  if(p.vy>=0)for(const q of plats){
    if(p.x+20>q.x+2&&p.x+2<q.x+q.w-2&&oy+22<=q.y+1&&p.y+22>=q.y){p.y=q.y-22;p.vy=0;p.on=true;if(!wasOn&&fall>3)land=6;
      check=q;if(q.label&&q!==camp){camp=q;hud.textContent=q.label}
      if(q.pad){p.vy=-19.5;p.on=false;boost=40;hud.textContent='Your inner champion lifts you higher!'}
      if(q===top&&!won){won=true;document.getElementById('climbtext').innerHTML='<b>Welcome to the Quest journey</b><span>You climbed past every fear to get here, but the summit is still ahead. The climb continues. Press play to start again.</span>';msg.hidden=false;run=false}
    }
  }
  for(const o of obs){o.x+=o.v;if(o.x<0||o.x+o.w>VW)o.v*=-1;
    if(p.x+18>o.x+4&&p.x+4<o.x+o.w-4&&p.y+20>o.y+3&&p.y+2<o.y+o.h-3){hud.textContent=(o.big?'Your inner critic':o.t)+' knocked you back. Keep going!';flash=o.big?28:18;respawn(camp)}}
  if(p.y>WH+60)respawn(check);if(boost)boost--;
  if(flash)flash--;if(land)land--;
  best=Math.max(best,Math.round((WH-40-(p.y+22))/10));
  const target=Math.max(0,Math.min(WH-VH,p.y-VH*.55));cam+=(target-cam)*.12;
}
function rr(X,Y,W,H,R){x.beginPath();x.roundRect?x.roundRect(X,Y,W,H,R):x.rect(X,Y,W,H);x.fill()}
function cat(X,Y,f,t){
  const air=!p.on,sy=air?(p.vy<0?1.14:.94):(land?1-land*.035:1),sx=1/sy;
  x.save();x.translate(X+11,Y+22);if(f<0)x.scale(-1,1);x.scale(sx,sy);
  if(air)x.rotate(Math.max(-.35,Math.min(.35,p.vy*-.03)));
  x.translate(0,-22);
  const leg=p.on&&p.vx?Math.sin(t/60)*2:0;
  x.strokeStyle='#e8954a';x.lineWidth=3;x.lineCap='round';x.beginPath();x.moveTo(-9,12);   // tail (lifts while jumping)
  if(air)x.quadraticCurveTo(-20,6,-16,-6);else x.quadraticCurveTo(-18,8,-15,-1);x.stroke();
  x.fillStyle='#e8954a';rr(-10,6,18,11,6);                                     // body
  x.fillStyle='#fff';rr(-2,9,9,8,4);                                           // chest
  x.fillStyle='#fff';
  if(air){if(p.vy<0){x.fillRect(-12,15,6,4);x.fillRect(5,13,6,4)}            // leap: legs stretched out
          else{x.fillRect(-9,17,4,6);x.fillRect(4,17,4,6)}}                   // falling: paws reaching down
  else{x.fillRect(-8,16+leg,4,6-leg);x.fillRect(3,16-leg,4,6+leg)}           // walking paws
  x.fillStyle='#e8954a';x.beginPath();x.arc(7,4,7,0,6.3);x.fill();              // head
  x.beginPath();x.moveTo(1,0);x.lineTo(2,-7);x.lineTo(6,-2);x.fill();x.beginPath();x.moveTo(8,-2);x.lineTo(12,-7);x.lineTo(13,0);x.fill(); // ears
  x.fillStyle='#fff';x.beginPath();x.ellipse(9,7,4,3,0,0,6.3);x.fill();          // muzzle
  x.fillStyle='#16301f';x.fillRect(5,2,1.8,air&&p.vy<0?3:2.4);x.fillRect(10,2,1.8,air&&p.vy<0?3:2.4); // eyes
  x.restore();
}
function draw(t){
  const s=scale*devicePixelRatio;x.setTransform(s,0,0,s,0,0);
  const sky=x.createLinearGradient(0,0,0,VH);sky.addColorStop(0,'#081510');sky.addColorStop(.6,'#132b20');sky.addColorStop(1,'#25483a');
  x.fillStyle=sky;x.fillRect(0,0,VW,VH);
  for(const st of stars){x.globalAlpha=.45+.55*(0.5+0.5*Math.sin(t/500+st.p));x.fillStyle='#fffbe0';x.beginPath();x.arc(st.x,st.y,st.r,0,6.3);x.fill()}
  x.globalAlpha=1;
  // moon with glow
  const mx=VW-80,my=64+(cam/(WH-VH))*14,gl=x.createRadialGradient(mx,my,10,mx,my,70);gl.addColorStop(0,'rgba(241,231,180,.45)');gl.addColorStop(1,'rgba(241,231,180,0)');
  x.fillStyle=gl;x.fillRect(mx-70,my-70,140,140);x.fillStyle='#f1e7b4';x.beginPath();x.arc(mx,my,22,0,6.3);x.fill();
  x.fillStyle='rgba(200,190,140,.5)';x.beginPath();x.arc(mx-7,my-5,4,0,6.3);x.arc(mx+6,my+7,3,0,6.3);x.fill();
  // mountain ranges with parallax
  for(const r of ranges){const oy=VH*r.base+((cam-(WH-VH))*-r.f)*.25;
    x.fillStyle=r.c;x.beginPath();x.moveTo(0,VH);for(const [px,h] of r.pts)x.lineTo(px,oy-h);x.lineTo(VW,VH);x.closePath();x.fill();
    if(r.snow){x.fillStyle=r.snow;for(let i=1;i<r.pts.length-1;i++){const [px,h]=r.pts[i],[ax,ah]=r.pts[i-1],[bx,bh]=r.pts[i+1];if(h>r.amp*.6&&h>ah&&h>bh){x.beginPath();x.moveTo(px,oy-h);x.lineTo(px+(ax-px)*.22,oy-h+(h-ah)*.22);x.lineTo(px+(bx-px)*.22,oy-h+(h-bh)*.22);x.fill()}}}}
  x.save();x.translate(0,-cam);
  for(const q of plats){
    const snow=q.y<WH*.3;
    x.fillStyle='#5b4b3a';rr(q.x,q.y,q.w,14,6);
    x.fillStyle=snow?'#eef4ee':'#5fa86a';rr(q.x-2,q.y-3,q.w+4,7,4);
    if(q.pad){x.save();x.shadowColor='#ffd98a';x.shadowBlur=22+Math.sin(t0/200)*8;x.fillStyle='#ffe9a8';rr(q.x-2,q.y-4,q.w+4,8,4);x.restore();
      x.font='600 12px Inter,system-ui,sans-serif';x.textAlign='center';x.fillStyle='#ffe9a8';x.fillText('Inner champion',q.x+q.w/2,q.y+30)}
    if(q.label){x.fillStyle='#ffd98a';x.strokeStyle='#e8efe8';x.lineWidth=1.5;x.beginPath();x.moveTo(q.x+10,q.y-3);x.lineTo(q.x+10,q.y-26);x.stroke();
      x.beginPath();x.moveTo(q.x+10,q.y-26);x.lineTo(q.x+26,q.y-21);x.lineTo(q.x+10,q.y-16);x.fill();
      x.font='700 14px "Playfair Display",Georgia,serif';x.textAlign='center';x.fillText(q.label,q.x+q.w/2,q.y+32)}
  }
  // obstacles: dark storm clouds with their names
  x.font='600 12px Inter,system-ui,sans-serif';x.textAlign='center';
  for(const o of obs){
    if(o.big){x.save();x.shadowColor='rgba(255,70,70,.7)';x.shadowBlur=20;x.fillStyle='rgba(16,8,14,.96)';rr(o.x,o.y,o.w,o.h,20);
      x.beginPath();for(let k=0;k<5;k++)x.arc(o.x+20+k*(o.w-40)/4,o.y+4-(k%2)*6,14+(k%2)*4,0,6.3);x.fill();x.restore();
      x.font='700 17px "Playfair Display",Georgia,serif';x.fillStyle='#ffb0b0';x.textAlign='center';x.fillText(o.t,o.x+o.w/2,o.y+28);x.font='600 12px Inter,system-ui,sans-serif';continue}
    x.fillStyle='rgba(20,14,26,.92)';rr(o.x,o.y,o.w,o.h,12);
    x.beginPath();x.arc(o.x+o.w*.3,o.y+2,8,0,6.3);x.arc(o.x+o.w*.62,o.y,10,0,6.3);x.fill();
    x.strokeStyle='rgba(255,120,120,.55)';x.lineWidth=1.2;x.beginPath();x.roundRect?x.roundRect(o.x,o.y,o.w,o.h,12):x.rect(o.x,o.y,o.w,o.h);x.stroke();
    x.fillStyle='#ffd0d0';x.fillText(o.t,o.x+o.w/2,o.y+16)}
  // the climb continues: dotted trail into the mist toward a distant summit
  const mx0=top.x+top.w/2,peakY=top.y-210;
  const mist=x.createLinearGradient(0,peakY-40,0,top.y-20);mist.addColorStop(0,'rgba(200,225,210,.0)');mist.addColorStop(.5,'rgba(200,225,210,.16)');mist.addColorStop(1,'rgba(200,225,210,0)');
  x.fillStyle=mist;x.fillRect(0,peakY-40,VW,top.y-peakY+20);
  x.fillStyle='rgba(223,233,224,.18)';x.beginPath();x.moveTo(mx0-150,top.y-40);x.lineTo(mx0-20,peakY);x.lineTo(mx0+10,peakY+12);x.lineTo(mx0+150,top.y-40);x.fill();
  x.setLineDash([3,7]);x.strokeStyle='rgba(255,217,138,.6)';x.lineWidth=2;x.beginPath();x.moveTo(mx0+30,top.y-6);x.bezierCurveTo(mx0+70,top.y-70,mx0-60,top.y-120,mx0-20,peakY+18);x.stroke();x.setLineDash([]);
  x.font='italic 600 13px Inter,system-ui,sans-serif';x.textAlign='center';x.fillStyle='rgba(255,233,190,.85)';x.fillText('The summit: still ahead',mx0-20,peakY-10);
  // Quest journey flag
  x.strokeStyle='#e8efe8';x.lineWidth=2;x.beginPath();x.moveTo(top.x+top.w/2,top.y-3);x.lineTo(top.x+top.w/2,top.y-44);x.stroke();
  x.fillStyle='#ffd98a';x.beginPath();x.moveTo(top.x+top.w/2,top.y-44);x.lineTo(top.x+top.w/2+26,top.y-36);x.lineTo(top.x+top.w/2,top.y-28);x.fill();
  if(boost){x.fillStyle=`rgba(255,217,138,${boost/80})`;for(let k=0;k<6;k++){x.beginPath();x.arc(p.x+11+Math.sin(k*2+t/90)*10,p.y+26+k*7,3-k*.3,0,6.3);x.fill()}}
  cat(p.x,p.y,p.face,t);
  x.restore();
  if(flash){x.fillStyle=`rgba(255,120,120,${flash/40})`;x.fillRect(0,0,VW,VH)}
  const reach=(WH-40-top.y)/10,full=reach/.75,frac=Math.min(1,best/full),bh=VH-90,by=48;
  x.fillStyle='rgba(8,21,16,.6)';rr(VW-22,by,10,bh,5);x.fillStyle='#ffd98a';rr(VW-22,by+bh*(1-frac),10,bh*frac,5);
  // milestone markers on the bar: each retreat and the Quest
  x.font='600 11px Inter,system-ui,sans-serif';x.textAlign='right';
  for(const q of plats)if(q.label){const mf=Math.min(1,(WH-40-q.y)/10/full),my=by+bh*(1-mf),hit=frac>=mf-.001;
    x.strokeStyle=hit?'rgba(255,217,138,.95)':'rgba(255,233,190,.7)';x.setLineDash([2,3]);x.beginPath();x.moveTo(VW-26,my);x.lineTo(VW-8,my);x.stroke();x.setLineDash([]);
    x.fillStyle=hit?'#ffd98a':'#ffe9be';x.fillText(q.label,VW-30,my+4)}
  x.fillStyle='rgba(8,21,16,.75)';rr(8,8,118,26,13);x.fillStyle='#fff';x.font='600 13px Inter,system-ui,sans-serif';x.textAlign='left';x.fillText('Height: '+best+' m',18,26);
}
function loop(t){if(!run){raf=0;return}t0=t;step();draw(t);raf=requestAnimationFrame(loop)}
function start(){if(won)reset();msg.hidden=true;run=true;cv.focus({preventScroll:true});if(!raf)raf=requestAnimationFrame(loop)}
document.getElementById('climbplay').addEventListener('click',start);
const km={ArrowLeft:'l',a:'l',A:'l',ArrowRight:'r',d:'r',D:'r',ArrowUp:'j',w:'j',W:'j',' ':'j'};
cv.addEventListener('keydown',e=>{const k=km[e.key];if(k){keys[k]=true;e.preventDefault();if(!run&&!won)start()}});
cv.addEventListener('keyup',e=>{const k=km[e.key];if(k){keys[k]=false;e.preventDefault()}});
cv.addEventListener('blur',()=>{keys={}});
for(const b of document.querySelectorAll('.climbpad button')){
  const k=b.dataset.k,on=e=>{e.preventDefault();keys[k]=true;if(!run&&!won)start()},off=()=>{keys[k]=false};
  b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off);
}
const climbRO=new ResizeObserver(size);climbRO.observe(wrap);
}
}
// Stars over the hero and fairy-light garlands across each section
{
const rnd=(n=>()=>(n=(n*16807)%2147483647)/2147483647)(11);
const st=document.getElementById('stars');
if(st)st.innerHTML=Array.from({length:110},()=>{const sp=rnd()<.12,r=(sp?7+rnd()*5:.8+rnd()*1.8).toFixed(1);return `<i class="${sp?'sp':''}" style="left:${(rnd()*100).toFixed(2)}%;top:${(rnd()*100).toFixed(2)}%;width:${r}px;height:${r}px;--d:${(2+rnd()*3.5).toFixed(2)}s;animation-delay:${(rnd()*4).toFixed(2)}s"></i>`}).join('')+'<b class="shoot" style="left:78%;top:8%"></b><b class="shoot s2" style="left:46%;top:4%"></b>';
const cols=['#ffd98a','#a8d4ff','#ffb3d9','#fff3c4','#9fc4ff','#ff9fcf'];
function garland(host){
  const g=document.createElement('div');g.className='garland';g.setAttribute('aria-hidden','true');
  const swags=innerWidth<600?2:4,per=innerWidth<600?9:11;let bulbs='',k=0;
  for(let s=0;s<swags;s++){
    const x0=s*100/swags,x1=(s+1)*100/swags,dip=30+rnd()*8;
    for(let i=s?0:1;i<per;i++){const t=i/per,xx=x0+(x1-x0)*t,yy=(1-t)*(1-t)*4+2*(1-t)*t*(dip*2-4)+t*t*4,sz=(9+rnd()*8).toFixed(1);
      bulbs+=`<i style="left:${xx.toFixed(2)}%;top:${yy.toFixed(1)}px;--c:${cols[k%cols.length]};--s:${sz}px;--d:${(1.8+rnd()*2.4).toFixed(2)}s;animation-delay:${(rnd()*3).toFixed(2)}s"></i>`;k++}
  }
  g.innerHTML=bulbs;
  host.prepend(g);
}
for(const sec of document.querySelectorAll('main section.band')){sec.classList.add('lit');garland(sec)}
}

// Core value cards flip on click, tap, Enter or Space
{
for(const c of document.querySelectorAll('.value')){
  const flip=()=>{const f=c.classList.toggle('flipped');c.setAttribute('aria-expanded',f)};
  c.addEventListener('click',flip);
  c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}});
}
}

// Moss, grass and little creatures drawn on each core value card
{
const R=(n=>()=>(n=(n*16807)%2147483647)/2147483647)(23);
const moss=()=>{
  // soft gradient moss mounds and grass blades: dark at the roots, light where the sun hits
  let s=`<defs><radialGradient id="vm0" cx=".42" cy=".3" r=".75"><stop offset="0" stop-color="#b6e48a"/><stop offset=".55" stop-color="#6fb556"/><stop offset="1" stop-color="#2f6b34"/></radialGradient>
  <radialGradient id="vm1" cx=".55" cy=".28" r=".75"><stop offset="0" stop-color="#cdeea0"/><stop offset=".5" stop-color="#86c463"/><stop offset="1" stop-color="#3d7a36"/></radialGradient>
  <linearGradient id="vb0" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2f6b34"/><stop offset=".6" stop-color="#6fbf5a"/><stop offset="1" stop-color="#c4ec98"/></linearGradient>
  <linearGradient id="vb1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#3d7a36"/><stop offset=".55" stop-color="#8fd06a"/><stop offset="1" stop-color="#e2f7c4"/></linearGradient>
  <linearGradient id="vf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d7a36" stop-opacity="0"/><stop offset="1" stop-color="#2f6b34" stop-opacity=".6"/></linearGradient></defs>`;
  const mounds=[];for(let i=0;i<9;i++){const x=i*25-6+R()*8,r=14+R()*12;mounds.push(`<ellipse cx="${x.toFixed(1)}" cy="${(80-r*.45).toFixed(1)}" rx="${r.toFixed(1)}" ry="${(r*.7).toFixed(1)}" fill="url(#vm${i%2})"/>`)}
  // draw the even ones behind the odd ones so the mounds overlap softly
  s+=mounds.filter((_,i)=>i%2===0).join('')+mounds.filter((_,i)=>i%2).join('');
  s+=`<rect x="0" y="40" width="200" height="38" fill="url(#vf)"/>`;
  for(let i=0;i<16;i++)s+=`<circle cx="${(R()*200).toFixed(1)}" cy="${(64+R()*12).toFixed(1)}" r="${(.6+R()*.9).toFixed(1)}" fill="#e2f7c4" opacity=".45"/>`;
  let tufts='';
  for(let t=0;t<7;t++){const cx=8+t*30+R()*14,base=70+R()*4;let b='';
    for(let j=0,n=3+Math.floor(R()*3);j<n;j++){const x=cx+(R()-.5)*10,h=12+R()*16,l=(x-cx)*.9+(R()-.5)*6,w=1.6+R()*1.2;
      b+=`<path d="M${(x-w).toFixed(1)} ${base.toFixed(1)} Q${(x+l*.35).toFixed(1)} ${(base-h*.6).toFixed(1)} ${(x+l).toFixed(1)} ${(base-h).toFixed(1)} Q${(x+l*.35+w*.6).toFixed(1)} ${(base-h*.6).toFixed(1)} ${(x+w).toFixed(1)} ${base.toFixed(1)}Z" fill="url(#vb${j%2})"/>`}
    tufts+=`<g class="sway" style="animation-delay:-${(R()*4).toFixed(1)}s;animation-duration:${(3.5+R()*2).toFixed(1)}s">${b}</g>`}
  return s+tufts};
const extras=[
 // caterpillar
 `<g class="cat">${[0,1,2,3,4].map(k=>`<circle cx="${120+k*10}" cy="${52-(k%2)*3}" r="6" fill="${k%2?'#a8d86a':'#8cc850'}"/><circle cx="${120+k*10}" cy="${50-(k%2)*3}" r="1.4" fill="#ffd98a"/>`).join('')}<circle cx="172" cy="47" r="7" fill="#7dbb45"/><circle cx="174.5" cy="45" r="1.4" fill="#14211a"/><path d="M170 41 l-3 -7 M175 41 l3 -7" stroke="#14211a" stroke-width="1.2"/><circle cx="167" cy="34" r="1.5" fill="#ff9fcf"/><circle cx="178" cy="34" r="1.5" fill="#ff9fcf"/></g>`,
 // little flowers
 [30,64,150,178].map((x,k)=>`<g class="sway"><path d="M${x} 72 v-26" stroke="#4a8a40" stroke-width="1.6"/>${[0,72,144,216,288].map(a=>`<circle cx="${x+Math.cos(a*Math.PI/180)*4}" cy="${44+Math.sin(a*Math.PI/180)*4}" r="3.2" fill="${k%2?'#9fc4ff':'#ff9fcf'}"/>`).join('')}<circle cx="${x}" cy="44" r="2.4" fill="#ffd98a"/></g>`).join(''),
 // mushrooms
 `<path d="M150 72 v-16 h8 v16z" fill="#f4efe0"/><path d="M140 57 q14 -22 28 0z" fill="#e0534a"/><circle cx="149" cy="50" r="2" fill="#fff"/><circle cx="158" cy="47" r="1.6" fill="#fff"/><circle cx="162" cy="53" r="1.5" fill="#fff"/><path d="M40 72 v-9 h5 v9z" fill="#f4efe0"/><path d="M34 64 q8.5 -13 17 0z" fill="#d9a066"/>`,
 // ladybug on a leaf
 `<path d="M120 60 q30 -30 60 -4 q-30 18 -60 4z" fill="#6fbf5a"/><path d="M122 59 q28 -10 56 -3" stroke="#3d7a36" stroke-width="1.2" fill="none"/><ellipse cx="152" cy="50" rx="8" ry="6.5" fill="#e0534a"/><path d="M152 43.5 v13" stroke="#14211a" stroke-width="1"/><circle cx="148.5" cy="48" r="1.4" fill="#14211a"/><circle cx="155.5" cy="52" r="1.4" fill="#14211a"/><circle cx="160" cy="47" r="3" fill="#14211a"/>`,
 // snail
 `<g class="cat"><path d="M118 60 h34 q6 0 6 -5 l4 -9" stroke="#d7c49a" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="134" cy="48" r="11" fill="#c98b5a"/><path d="M134 48 m-6 0 a6 6 0 1 1 6 6 a3 3 0 1 1 -3 -3" stroke="#8a5a3c" stroke-width="1.6" fill="none"/><path d="M160 46 l-1 -7 M163 46 l2 -6" stroke="#d7c49a" stroke-width="1.4"/></g>`,
 // sprouts with dew drops
 [40,80,160].map(x=>`<g class="sway"><path d="M${x} 72 v-22" stroke="#5fa850" stroke-width="2"/><path d="M${x} 56 q-12 -4 -14 -14 q12 2 14 14z" fill="#8fd06a"/><path d="M${x} 52 q12 -6 14 -16 q-12 2 -14 16z" fill="#7fbf5f"/><circle cx="${x+10}" cy="39" r="2" fill="#bfe3ff" opacity=".9"/></g>`).join('')
];
const cloud=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 14 q-10 0 -10 -8 q0 -8 10 -7 q2 -10 13 -9 q8 -7 17 0 q10 -2 12 8 q9 1 8 9 q-1 7 -9 7z" fill="#fff"/><path d="M-4 12 q20 4 44 0" stroke="#dfeee6" stroke-width="2" fill="none" opacity=".7"/></g>`;
document.querySelectorAll('.value .front').forEach((f,i)=>{const c=(x0,x1,y0,y1,k0,k1)=>cloud((x0+R()*(x1-x0)).toFixed(0),(y0+R()*(y1-y0)).toFixed(0),(k0+R()*(k1-k0)).toFixed(2));f.insertAdjacentHTML('afterbegin',`<svg class="clouds" viewBox="0 0 200 84" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><g class="drift slow" style="animation-delay:-${(i*11).toFixed(1)}s">${c(-10,20,40,52,.35,.45)}${c(70,100,46,58,.3,.4)}${c(150,190,38,50,.38,.48)}</g><g class="drift" style="animation-delay:-${(i*7+R()*6).toFixed(1)}s">${c(0,40,16,28,.8,1.05)}${c(85,115,26,36,.55,.7)}${c(140,175,12,22,.65,.85)}${c(200,220,30,40,.5,.6)}</g></svg>`)});
document.querySelectorAll('.value .front').forEach((f,i)=>{f.insertAdjacentHTML('beforeend',`<svg class="nature" viewBox="0 0 200 78" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${moss()}${extras[i%extras.length]}</svg>`)});
}

// Best-self pond: click to bring the text up, click again to dim it
{
const pond=document.querySelector('.bestpond'),hint=document.getElementById('pondhint');
if(pond){
  const t=()=>{const on=pond.classList.toggle('show');pond.setAttribute('aria-pressed',on);hint&&(hint.textContent='')};
  pond.addEventListener('click',t);
  pond.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}});
}
}

// pause the koi tail wag for visitors who prefer reduced motion
{const pa=document.querySelector('.pondart');if(pa&&matchMedia('(prefers-reduced-motion: reduce)').matches&&pa.pauseAnimations)pa.pauseAnimations()}

// The quest isn't finished: an unreached last stop with a rocket on its launchpad, aimed at the moon
{
const svg=document.getElementById('trail'),sg=document.getElementById('stops');
if(svg&&sg){
  const [sx,sy]=[1050,135],[px,py]=[1130,104];
  const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.id='launch';
  g.innerHTML=`
  <path d="M${sx} ${sy} Q1092 150 ${px} ${py}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/>
  <path class="traj" d="M1129 30 C1108 -10 1050 -2 1022 66" fill="none" stroke="#ffd98a" stroke-opacity=".7" stroke-width="2" stroke-dasharray="3 9" stroke-linecap="round"/>
  <a href="#play" aria-label="Quest journey: still ahead">
    <circle cx="${px}" cy="${py}" r="17" fill="rgba(15,36,25,.55)" stroke="#fff" stroke-width="2.5" stroke-dasharray="4 4"/>
    <text x="${px-6}" y="${py+44}" text-anchor="middle">Quest journey</text>
  </a>
  <g class="pad">
    <rect x="1107" y="97" width="46" height="6" rx="2" fill="#3a4a44"/>
    <path d="M 1145 97 V 43 M 1151 97 V 43 M 1145 51 L 1151 59 M 1151 51 L 1145 59 M 1145 67 L 1151 75 M 1151 67 L 1145 75 M 1145 83 L 1151 91 M 1151 83 L 1145 91 M 1145 53 H 1135" stroke="#9aa8a2" stroke-width="2" fill="none"/>
    <g class="rocket">
      <path class="flame" d="M 1123 91 q 6 16 12 0 q -6 6 -12 0 z" fill="#ffb347"/>
      <path d="M 1129 37 C 1139 49 1139 69 1136 87 H 1122 C 1119 69 1119 49 1129 37 Z" fill="#f4f6f8" stroke="#c9d3d8" stroke-width="1"/>
      <path d="M 1129 37 C 1134 42 1137 48 1138 53 H 1120 C 1121 48 1124 42 1129 37 Z" fill="#ff9fcf"/>
      <circle cx="1129" cy="63" r="5" fill="#9fc4ff" stroke="#6f8fb8" stroke-width="1.5"/>
      <path d="M 1122 75 L 1114 91 L 1122 87 Z M 1136 75 L 1144 91 L 1136 87 Z" fill="#ff9fcf"/>
      <rect x="1125" y="83" width="8" height="5" rx="1" fill="#c9d3d8"/>
    </g>
  </g>
  `;
  svg.insertBefore(g,sg.nextSibling);
}
}

// Koi: each fish swims forward, head first, turning slowly; it bends away from the cursor and from the bank
{
const svg=document.querySelector('.pondart');
const fish=svg?[...svg.querySelectorAll('.koi')]:[];
if(fish.length){
  const CX=300,CY=235,RX=250,RY=150;
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ks=fish.map((el,i)=>{const m=/translate\(([\d.]+) ([\d.]+)\)/.exec(el.getAttribute('transform'));
    return{el,x:+m[1],y:+m[2],h:Math.random()*Math.PI*2,sp:9+i*.6,ph:Math.random()*100}});
  const draw=k=>k.el.setAttribute('transform',`translate(${k.x.toFixed(1)} ${k.y.toFixed(1)}) rotate(${(k.h*180/Math.PI).toFixed(1)})`);
  let cur=null,t=0,last=performance.now();
  const step=now=>{
    const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
    for(const k of ks){
      let turn=Math.sin(t*.3+k.ph)*.25;                       // lazy meander
      const ex=(k.x-CX)/RX,ey=(k.y-CY)/RY;
      if(ex*ex+ey*ey>.5){                                       // near the bank: turn toward the middle
        let d=Math.atan2(CY-k.y,CX-k.x)-k.h;d=Math.atan2(Math.sin(d),Math.cos(d));turn+=Math.sign(d)*.7}
      if(cur){const dx=k.x-cur.x,dy=k.y-cur.y,dist=Math.hypot(dx,dy);   // cursor close: turn away
        if(dist<90){let d=Math.atan2(dy,dx)-k.h;d=Math.atan2(Math.sin(d),Math.cos(d));turn+=Math.sign(d)*.8*(1-dist/90)}}
      k.h+=Math.max(-.9,Math.min(.9,turn))*dt;
      k.x+=Math.cos(k.h)*k.sp*dt;k.y+=Math.sin(k.h)*k.sp*dt;
      draw(k);
    }
    requestAnimationFrame(step);
  };
  ks.forEach(draw);
  if(!still){
    requestAnimationFrame(step);
    const box=svg.closest('.bestpond')||svg;
    const at=e=>{const m=svg.getScreenCTM();return m?new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse()):null};
    box.addEventListener('pointermove',e=>{cur=at(e)});
    box.addEventListener('pointerleave',()=>{cur=null});
  }
}
}
