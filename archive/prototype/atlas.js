'use strict';
const stops=[
 {name:'Water Seven',x:-17,z:13,kind:'water',markerHeight:8.4,tag:'Engineering projects',html:'<h3>Cold Chain Logistics Assistant</h3><p>I built four typed MCP tools to explore 32,065 historical temperature and GPS readings. The assistant pairs read-only SQL Server queries with operating procedures retrieved from Qdrant.</p><a href="https://github.com/Samarth-Ad/cold-chain-logistics">Source code</a> · <a href="https://ccl-samarth-demo.centralindia.cloudapp.azure.com/">Live demo</a><h3>Fetal Brain Ultrasound Classification</h3><p>I combined VGG16 feature extraction, K-Means pseudo-labeling and a custom CNN to classify ultrasound images into three groups.</p><a href="https://huggingface.co/spaces/JetoDo/FetalBrainModel">Try the model</a>'},
 {name:'Dressrosa',x:17,z:17,kind:'rose',markerHeight:7.0,tag:'Experience',html:'<h3>Velorithm · Backend Developer Intern</h3><p>June–September 2026. I built production Go microservices with PostgreSQL, SQLC and Redis. My work included transactional checkout, an order-management refactor, and multi-architecture deployments with automatic rollback.</p>'},
 {name:'Zunesha',x:6,z:58,kind:'elephant',markerHeight:17.8,landing:10,tag:'Education & toolkit',html:'<h3>VESIT, Mumbai</h3><p>I’m pursuing a B.E. in Artificial Intelligence and Data Science with a minor in Cybersecurity, expected May 2027.</p><h3>On my workbench</h3><p>Go, Python, FastAPI, PostgreSQL, SQLC, Redis, Docker, GitHub Actions and TensorFlow/Keras.</p><a href="https://linkedin.com/in/samarth-adsare-564a6229b">Connect on LinkedIn</a>'},
 {name:'Thriller Bark',x:21,z:-28,kind:'bark',markerHeight:10.5,tag:'Personal journal',html:'<h3>Where the voyage began</h3><p>I grew up watching Indian cartoons. In ninth grade, Dragon Ball Z and Dragon Ball Super drew me into anime. Death Note changed what I thought a story could do.</p><p>Then came Naruto, One Piece, Haikyuu, Jujutsu Kaisen and Attack on Titan. My favorite part of setting out is the chance of finding something unexpected.</p>'}
];
stops.push({name:'Whole Cake Island',x:-24,z:-27,kind:'cake',markerHeight:8.0,tag:'Teaching & workshops',html:'<h3>IEEE-VESIT · Junior Technical Head</h3><p>I mentored junior coordinators and helped plan the technical council’s workshop curriculum. At our MongoDB workshop, I gave live demos of indexing and aggregation for more than 60 participants.</p><h3>Machine Minds 2.0</h3><p>I built an ultrasound classification pipeline and taught the feature extraction, pseudo-labeling and CNN training steps in a two-day hands-on workshop.</p>'});
const canvas=document.querySelector('canvas'),dialog=document.querySelector('dialog'),pages=document.querySelector('#pages');
const btn=id=>document.getElementById(id);
const visited=new Set();try{for(const n of JSON.parse(localStorage.getItem('samarth-voyage-places')||'[]'))if(stops.some(s=>s.name===n))visited.add(n)}catch{}
const ship={x:0,z:0,a:-2.39,v:0},keys=new Set();let route=null,near=null,topView=false,W,H,f,pitch,cp,sp,cx,cz,dist,clock=0;
function refresh(){btn('count').textContent=visited.size+'/'+stops.length}refresh();
function openPage(html){pages.innerHTML=html;if(!dialog.open)dialog.showModal();keys.clear()}
function story(s){visited.add(s.name);try{localStorage.setItem('samarth-voyage-places',JSON.stringify([...visited]))}catch{}refresh();openPage('<small class="page-tag">'+s.tag+'</small><h2>'+s.name+'</h2>'+s.html)}
function sail(s){document.body.classList.add("underway");if(dialog.open)dialog.close();route=s}
function log(){openPage('<small class="page-tag">Island directory</small><h2>Voyage log</h2><p>Set a course to sail automatically, or open an island’s story here.</p>'+stops.map((s,i)=>'<div class="row"><button data-read="'+i+'">'+(visited.has(s.name)?'✓ ':'')+s.name+'<br><small>'+s.tag+'</small></button><button data-sail="'+i+'">Set course</button></div>').join(''))}
btn('log').onclick=log;btn('close').onclick=()=>dialog.close();pages.onclick=e=>{let b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-read'))story(stops[+b.dataset.read]);if(b.hasAttribute('data-sail'))sail(stops[+b.dataset.sail])};
btn('help').onclick=()=>openPage('<small class="page-tag">At the helm</small><h2>How to sail</h2><p>Hold W or ↑ to sail ahead, S or ↓ to reverse, and A/D or ←/→ to turn. On touchscreens use the four helm controls.</p><p>Select an island marker to sail there automatically. When you reach shore, choose <b>Go ashore</b> or press E. The camera button switches between elevated and overhead views.</p>');
btn('camera').onclick=()=>{topView=!topView;document.body.classList.toggle('overhead',topView);btn('camera').setAttribute('aria-pressed',String(topView))};function enter(){if(near===bottle){openPage('<small class="page-tag">A message at sea</small><h2>Between islands</h2><p>Some stories begin before the first page of a résumé. Mine started with Indian cartoons, then a ninth-grade introduction to Dragon Ball. Thriller Bark holds the rest of the story.</p><button class="primary" data-sail="3">Set course for Thriller Bark</button>')}else if(near)story(near)}btn('dock').onclick=enter;
for(const s of stops){s.marker=document.createElement('button');s.marker.className='marker';s.marker.hidden=true;s.marker.textContent=s.name;s.marker.title='Set course for '+s.name;s.marker.onclick=()=>sail(s);btn('markers').append(s.marker)}
const control=['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'];
onkeydown=e=>{if(dialog.open||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase();if(control.includes(k)){e.preventDefault();keys.add(k);document.body.classList.add("underway");route=null}if(k==='e'&&near)enter()};onkeyup=e=>keys.delete(e.key.toLowerCase());onblur=()=>keys.clear();
document.querySelectorAll('[data-key]').forEach(b=>{b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys.add(b.dataset.key);document.body.classList.add("underway");route=null};b.onlostpointercapture=()=>keys.delete(b.dataset.key)});
const TAU=Math.PI*2,world=[];let mesh=world;
function face(color,...points){mesh.push({color,points})}
function ring(x,y,z,r,h,top,n,colors,depth=1){let low=[],high=[];for(let i=0;i<n;i++){const a=TAU*i/n;low.push([x+r*Math.cos(a),y,z+r*depth*Math.sin(a)]);high.push([x+top*Math.cos(a),y+h,z+top*depth*Math.sin(a)])}for(let i=0;i<n;i++){const j=(i+1)%n;face(colors[i%colors.length],low[i],low[j],high[j],high[i])}face(colors[0],...high)}
function box(x,y,z,dx,dy,dz,c){const a=[x-dx,y,z-dz],b=[x+dx,y,z-dz],d=[x-dx,y,z+dz],e=[x+dx,y,z+dz];const up=p=>[p[0],p[1]+dy,p[2]];face(c[0],a,b,up(b),up(a));face(c[1],b,e,up(e),up(b));face(c[0],e,d,up(d),up(e));face(c[1],d,a,up(a),up(d));face(c[2],up(a),up(b),up(e),up(d))}
for(const stop of stops){
 const start=world.length;islandFactories[stop.kind](stop);
 if(stop.kind==='elephant'){
  const angle=1.06,co=Math.cos(angle),si=Math.sin(angle);
  // Shared vertex arrays occur across faces. Rotate each position just once.
  const points=new Set(world.slice(start).flatMap(f=>f.points));
  for(const p of points){const x=p[0]-stop.x,z=p[2]-stop.z;p[0]=stop.x+1.48*(co*x+si*z);p[1]*=1.48;p[2]=stop.z+1.48*(-si*x+co*z)}
 }
}
const bottle={x:1,z:29,name:'Drifting bottle'};
ring(bottle.x,.03,bottle.z,.37,.77,.32,8,['#4faaa3','#82c3ac','#4f9389']);ring(bottle.x,.8,bottle.z,.16,.27,.14,8,['#62ad9e']);ring(bottle.x,1.07,bottle.z,.15,.13,.15,8,['#b5814d']);
let renderer,worldMesh,shipModel;
function fallback(){document.body.classList.add('no-webgl');canvas.hidden=true;document.querySelector('.masthead p').textContent='Explore the five destinations in the voyage log.';btn('markers').hidden=true;document.querySelector('.touch').hidden=true;document.querySelector('.tools').hidden=true;document.querySelector('.hud').hidden=true;btn('log').focus();log()}
function resize(){const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.65);W=r.width;H=r.height;canvas.width=Math.round(W*d);canvas.height=Math.round(H*d)}
new ResizeObserver(resize).observe(canvas);resize();
function project(x,y,z){let dz=z-cz,dy=y-.9;const depth=dist+dz*cp-dy*sp;return [(x-cx)*f/depth+W/2,H*.57-(dy*cp+dz*sp)*f/depth,depth]}
function render(){
 cx=ship.x;cz=ship.z;pitch=topView?1.29:.44;cp=Math.cos(pitch);sp=Math.sin(pitch);dist=W<720?24:19;f=Math.min(H*.91,W*(W<720?.98:.85));
 renderer.draw([cx,cz,dist,pitch],[W,H,f],worldMesh,ship,shipModel,clock);
 for(const stop of stops){const p=project(stop.x,stop.markerHeight,stop.z);const safe=W<720?48:70;stop.marker.hidden=(Math.hypot(stop.x-ship.x,stop.z-ship.z)>42&&stop!==route)||p[2]<4||p[0]<-12||p[0]>W+12||p[1]<70||p[1]>H-95;if(!stop.marker.hidden){stop.marker.style.left=Math.max(safe,Math.min(W-safe,p[0]))+'px';const blocked=!topView&&!document.body.classList.contains('underway')&&p[0]<Math.min(W*.44,480);const titleBottom=W<720?126:Math.min(192,H*.28);stop.marker.style.top=(blocked?Math.max(titleBottom,p[1]):p[1])+'px'}}
}
function update(dt){const left=keys.has('a')||keys.has('arrowleft'),right=keys.has('d')||keys.has('arrowright'),forward=keys.has('w')||keys.has('arrowup'),back=keys.has('s')||keys.has('arrowdown');let target=forward?7:back?-3:0;
if(route){const tx=route.x,tz=route.z-(route.landing||6.8),dx=tx-ship.x,dz=tz-ship.z,delta=Math.atan2(Math.sin(Math.atan2(dx,dz)-ship.a),Math.cos(Math.atan2(dx,dz)-ship.a));ship.a+=Math.max(-dt*2.7,Math.min(dt*2.7,delta));target=Math.min(8,Math.hypot(dx,dz)*2)*Math.max(.12,Math.cos(delta));if(Math.hypot(dx,dz)<.6){target=0;ship.v=0;route=null}}else ship.a+=(Number(right)-Number(left))*dt*1.8;
ship.v+=(target-ship.v)*(1-Math.exp(-dt*3));ship.x=Math.max(-60,Math.min(60,ship.x+Math.sin(ship.a)*ship.v*dt));ship.z=Math.max(-58,Math.min(66,ship.z+Math.cos(ship.a)*ship.v*dt));
for(const s of stops){let dx=ship.x-s.x,dz=ship.z-s.z;const size=s.kind==="elephant"?1.35:1;const r=Math.hypot(dx/(6*size),dz/(4.9*size));if(r<1&&r>0){ship.x=s.x+dx/r;ship.z=s.z+dz/r}}
near=stops.find(s=>Math.hypot(s.x-ship.x,s.z-ship.z)<(s.landing||6.8)+1.4)||(Math.hypot(ship.x-bottle.x,ship.z-bottle.z)<4?bottle:null);btn('dock').textContent=near===bottle?'Read message':'Go ashore';btn('dock').hidden=!near;const text=route?'Sailing to '+route.name:near?near.name:'Free sailing';if(btn('status').textContent!==text)btn('status').textContent=text}
let last=0;function frame(t){const dt=Math.min(.06,(t-last)/1000);last=t;if(!dialog.open){clock+=dt;update(dt);render()}requestAnimationFrame(frame)}
async function start(){try{renderer=new SeaRenderer(canvas);worldMesh=renderer.islands(world);shipModel=await renderer.loadShip('sunny.glb');resize();render();document.body.classList.add('sea-ready');requestAnimationFrame(frame)}catch(error){console.error(error);fallback()}}start();










