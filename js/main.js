{
// Draws the trail illustration at the top of the page and the row of jump links.
// To add or rename a stop: edit the list below. Each entry is
//   ["section-id", "Label on the trail", [x, y]]
// where section-id matches the id="" of a <section> in index.html,
// and x, y place the dot on the 1200 x 520 drawing (x grows right, y grows down).
const stops=[
 ["statement","Purpose",[95,476]],
 ["values","Core values",[150,448]],
 ["typing","How I'm wired",[290,424]],
 ["critic","Critic & champion",[420,398]],
 ["best-self","Best self",[545,365]],
 ["strengths","Strengths",[660,330]],
 ["collaboration","Collaboration",[770,290]],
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
  const flag=last?`<path d="M${x} ${y} v-46 l30 10 -30 10" fill="var(--red)" stroke="#fff" stroke-width="2"/>`:'';
  return `<a href="#${id}">${flag}<circle cx="${x}" cy="${y}" r="11" fill="var(--red)" stroke="#fff" stroke-width="3"/><text x="${x}" y="${last?y-56:up?y+34:y-22}" text-anchor="middle">${label}</text></a>`;
}).join('');

// Jump links under the trail (also lists the photo section)
document.getElementById('jump').innerHTML=[...stops.slice(0,-1),["semester","Semester in pictures"],stops[stops.length-1]].map(([id,label])=>`<a href="#${id}">${label}</a>`).join('');

// Pause the looping videos for visitors who prefer reduced motion
if(matchMedia('(prefers-reduced-motion: reduce)').matches){
  for(const v of document.querySelectorAll('video')){v.pause();v.removeAttribute('autoplay');v.controls=true}
}
}
