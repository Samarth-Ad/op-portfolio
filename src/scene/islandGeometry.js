import {buildZunesha} from './zunesha';
import {buildWholeCake} from './wholeCake';
import {buildThrillerBark} from './thrillerBark';
import {buildDressrosa} from './dressrosa';
import {buildWaterSeven} from './waterSeven';
const TAU=Math.PI*2;
'use strict';
// Island-local coordinates are in metres, with Y up and the landing facing -Z.
function islandTools(origin) {
  const {face,ring,box}=origin.builder;
  const X=origin.x,Z=origin.z;
  const pt=p=>[p[0]+X,p[1],p[2]+Z];
  const poly=(color,...points)=>face(color,...points.map(pt));
  const palette=c=>Array.isArray(c)?c:[c,c,c];
  const cyl=(x,y,z,r,h,r2,n,c,deep=1)=>ring(x+X,y,z+Z,r,h,r2,n,palette(c),deep);
  const block=(x,y,z,w,h,d,c)=>box(x+X,y,z+Z,w,h,d,palette(c));
  function orb(x,y,z,w,h,d,c,n=12){
    const colors=palette(c),p=(u,v)=>[x+w*Math.cos(u)*Math.cos(v),y+h*Math.sin(v),z+d*Math.sin(u)*Math.cos(v)];
    for(let j=0;j<7;j++)for(let k=0;k<n;k++){const a=k*TAU/n,b=(k+1)*TAU/n,v=j*Math.PI/7-Math.PI/2,t=(j+1)*Math.PI/7-Math.PI/2;poly(colors[k%colors.length],p(a,v),p(b,v),p(b,t),p(a,t))}
  }
  function rod(a,b,r,c,r2=r,n=7){
    const delta=b.map((v,i)=>v-a[i]),len=Math.hypot(...delta),unit=delta.map(v=>v/len);
    const cross=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]];
    const raw=cross(unit,Math.abs(unit[1])>.8?[1,0,0]:[0,1,0]),u=raw.map(v=>v/Math.hypot(...raw)),v=cross(unit,u);
    const rim=(p,k,r)=>p.map((x,i)=>x+r*(u[i]*Math.cos(k*TAU/n)+v[i]*Math.sin(k*TAU/n)));
    for(let k=0;k<n;k++)poly(c,rim(a,k,r),rim(a,k+1,r),rim(b,k+1,r2),rim(b,k,r2));poly(c,...Array.from({length:n},(_,i)=>rim(b,i,r2)));
  }
  function cottage(x,y,z,size,wall,roof){
    block(x,y,z,size,size*1.8,size*.78,wall);
    for(const sign of [-1,1]){const v=sign*size*1.13;poly(roof,[x+v,y+size*1.72,z-size*.90],[x+v,y+size*1.72,z+size*.90],[x,y+size*2.53,z+size*.90],[x,y+size*2.53,z-size*.90]);poly(wall,[x+sign*size,y+size*1.79,z-size*.78],[x,y+size*2.5,z-size*.78],[x,y+size*1.79,z-size*.78])}
    for(const side of [-1,1])block(x+side*size*.49,y+size*.78,z-size*.8,size*.16,size*.5,.028,'#466879');
    block(x,y,z-size*.8,size*.17,size*.52,.03,'#855846');
    for(const side of [-1,1]){
      const wx=x+side*size*.49;
      block(wx,y+size*.76,z-size*.845,size*.21,size*.055,.042,'#d7b48b');
      block(wx,y+size*1.28,z-size*.84,size*.20,size*.055,.04,'#ede1bf');
      for(const edge of [-1,1])block(wx+edge*size*.20,y+size*.79,z-size*.83,size*.04,size*.44,.04,'#78938c')
    }
    block(x+size*.53,y+size*2.03,z+size*.23,size*.115,size*.52,size*.12,'#caa580');
  }
  function pier(){block(0,.36,-5.65,.66,.19,1.28,'#c39666');for(const x of [-.59,.59])for(const z of [-4.6,-6.6])cyl(x,-.15,z,.1,1,.09,6,'#855e42')}
  return {poly,cyl,block,orb,rod,cottage,pier};
}
function waterSeven(origin){ buildWaterSeven(islandTools(origin)) }
function thrillerBark(s){buildThrillerBark(islandTools(s))}
function wholeCake(s){buildWholeCake(islandTools(s))}
function dressrosa(s){buildDressrosa(islandTools(s))}
function zunesha(s){buildZunesha(islandTools(s))}
export const islandFactories={water:waterSeven,bark:thrillerBark,cake:wholeCake,rose:dressrosa,elephant:zunesha};


export function islandFaces(port){const mesh=[];
function face(color,...points){mesh.push({color,points})}
function ring(x,y,z,r,h,top,n,colors,depth=1){let low=[],high=[];for(let i=0;i<n;i++){const a=TAU*i/n;low.push([x+r*Math.cos(a),y,z+r*depth*Math.sin(a)]);high.push([x+top*Math.cos(a),y+h,z+top*depth*Math.sin(a)])}for(let i=0;i<n;i++){const j=(i+1)%n;face(colors[i%colors.length],low[i],low[j],high[j],high[i])}face(colors[0],...high)}
function box(x,y,z,dx,dy,dz,c){const a=[x-dx,y,z-dz],b=[x+dx,y,z-dz],d=[x-dx,y,z+dz],e=[x+dx,y,z+dz];const up=p=>[p[0],p[1]+dy,p[2]];face(c[0],a,b,up(b),up(a));face(c[1],b,e,up(e),up(b));face(c[0],e,d,up(d),up(e));face(c[1],d,a,up(a),up(d));face(c[2],up(a),up(b),up(e),up(d))}

islandFactories[port.kind]({...port,x:0,z:0,builder:{face,ring,box}});return mesh;}






