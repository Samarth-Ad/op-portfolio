import {stops} from './ports.js';
export const bottle={name:'Drifting bottle',x:1,z:29};
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
const approach=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt));
const wrapped=a=>Math.atan2(Math.sin(a),Math.cos(a));
export const berth=p=>({x:p.x,z:p.z-(p.harborSide??1)*((p.landing||6.8)+3.7)});
function contact(h,dx,dz){
 const startX=h.x,startZ=h.z;let x=startX+dx,z=startZ+dz;
 for(const p of stops){
  const s=p.kind==='elephant'?1.35:1,rx=(p.footprint?.[0]??6*s)+1.05+1.45*Math.abs(Math.sin(h.a)),rz=(p.footprint?.[1]??4.9*s)+1.05+1.45*Math.abs(Math.cos(h.a));
  const ox=(startX-p.x)/rx,oz=(startZ-p.z)/rz,ux=dx/rx,uz=dz/rz;
  if(((x-p.x)/rx)**2+((z-p.z)/rz)**2>=1)continue;
  const A=ux*ux+uz*uz,B=2*(ox*ux+oz*uz),C=ox*ox+oz*oz-1;
  if(A<1e-12||(C<0&&B>0))continue;
  const at=clamp((-B-Math.sqrt(Math.max(0,B*B-4*A*C)))/(2*A),0,1);
  const hitX=startX+dx*at,hitZ=startZ+dz*at;
  let nx=(hitX-p.x)/(rx*rx),nz=(hitZ-p.z)/(rz*rz);const norm=Math.hypot(nx,nz)||1;nx/=norm;nz/=norm;
  const into=Math.min(0,h.vx*nx+h.vz*nz);
  if(into<-.48&&h.contactTime<=0)h.contactTime=1.6;
  h.vx-=into*nx;h.vz-=into*nz;h.v-=Math.min(0,into)*(nx*Math.sin(h.a)+nz*Math.cos(h.a));
  const remain=1-at,slide=Math.min(0,dx*nx+dz*nz);
  x=hitX+(dx-slide*nx)*remain+nx*.0001;z=hitZ+(dz-slide*nz)*remain+nz*.0001;
 }
 h.x=clamp(x,-60,118);h.z=clamp(z,-58,80);
}
export function createVoyage(){
 const h={x:0,z:0,a:-2.40,v:0,vx:0,vz:0,yaw:0,rudder:0,throttle:0,contactTime:0,dockTime:0,approachPort:null,moored:null,keys:new Set(),route:null,near:null,started:false,paused:false};
 const listeners=new Set();let snapshot={route:null,near:null,started:false,approachPort:null,moored:null,contact:false};
 function sync(){const next={route:h.route,near:h.near,started:h.started,approachPort:h.approachPort,moored:h.moored,contact:h.contactTime>0};if(Object.keys(next).every(k=>snapshot[k]===next[k]))return;snapshot=next;listeners.forEach(f=>f())}
 function step(dt){
  const has=(a,b)=>h.keys.has(a)||h.keys.has(b);let steering=Number(has('d','arrowright'))-Number(has('a','arrowleft')),thrust=Number(has('w','arrowup'))-Number(has('s','arrowdown')),brake=h.keys.has(' ');
  if(h.moored)return;
  if(h.route){
   const b=berth(h.route),dx=b.x-h.x,dz=b.z-h.z,d=Math.hypot(dx,dz),ang=wrapped(Math.atan2(dx,dz)-h.a);
   steering=clamp(ang*2.1-h.yaw*.52,-1,1);
   const goal=d<1.35?0:Math.min(6.5,Math.sqrt(Math.max(0,d-1)*3.0))*Math.max(.10,Math.cos(ang));
   thrust=clamp((goal-h.v)*.85,-1,1);brake=goal<.12||h.v>goal+1;
  }
  h.throttle=approach(h.throttle,thrust,thrust===0?3.3:2.3,dt);
  h.rudder=approach(h.rudder,steering,4.0,dt);
  const opposing=h.throttle*h.v<0,force=(thrust===0?0:h.throttle)*(opposing?4.3:h.throttle<0?1.35:3.0);
  h.v=clamp(h.v+(force-h.v*(.105+.046*Math.abs(h.v)))*dt,-2.65,7.4);
  if(brake){h.v=approach(h.v,0,2.3,dt);h.vx=approach(h.vx,0,1.1,dt);h.vz=approach(h.vz,0,1.1,dt)}
  const authority=.20+1.14*(1-Math.exp(-Math.abs(h.v)*.53));
  h.yaw=approach(h.yaw,h.rudder*authority*(h.v<-.18?-1:1),2.5,dt);h.a=wrapped(h.a+h.yaw*dt);
  h.vx=approach(h.vx,Math.sin(h.a)*h.v,3.2,dt);h.vz=approach(h.vz,Math.cos(h.a)*h.v,3.2,dt);
  contact(h,h.vx*dt,h.vz*dt);h.contactTime=Math.max(0,h.contactTime-dt);
  let closest=null,range=Infinity;
  for(const p of stops){const b=berth(p),d=Math.hypot(h.x-b.x,h.z-b.z);if(d<range){range=d;closest=p}}
  h.approachPort=range<8.2?closest:null;
  const settled=range<2.15&&Math.hypot(h.vx,h.vz)<.95&&Math.abs(h.v)<.9&&Math.abs(h.yaw)<.54;
  h.dockTime=settled?h.dockTime+dt:0;
  if(h.dockTime>.38&&(!h.route||closest===h.route)){
   h.near=closest;h.moored=closest;h.route=null;h.v=h.vx=h.vz=h.yaw=h.throttle=h.rudder=0;
  }else h.near=Math.hypot(h.x-bottle.x,h.z-bottle.z)<4?bottle:null;
 }
 return Object.assign(h,{subscribe(fn){listeners.add(fn);return()=>listeners.delete(fn)},getSnapshot:()=>snapshot,
  begin(){h.started=true;sync()},cancel(){h.route=null;sync()},sail(port){h.route=port;h.moored=null;h.near=null;h.dockTime=0;h.started=true;h.keys.clear();sync()},
  manual(key,down){if(down){h.keys.add(key);h.route=null;h.started=true;if(h.moored){h.moored=null;h.near=null;h.dockTime=-1.0}}else h.keys.delete(key);sync()},
  tick(dt){if(h.paused)return;let left=Math.min(.25,dt);while(left>1e-8){const slice=Math.min(left,1/90);step(slice);left-=slice}sync()}
 });
}







