import React,{useMemo,useRef,useEffect} from 'react';
import {useFrame} from '@react-three/fiber';
import {BufferGeometry,Float32BufferAttribute,DoubleSide} from 'three';
import {falls,cityScale,inclinedCanals} from './waterSeven';
import {stops} from '../voyage/ports';
const port=stops.find(p=>p.kind==='water');
function jet(a,height,reach,radius,width){
 const path=[];
 for(let i=0;i<=12;i++){const t=i/12,r=radius+reach*t;path.push([-.8+r*Math.cos(a),height+.35*Math.sin(t*Math.PI)-t*t*3.28,2.22+r*Math.sin(a)])}
 return {width,path};
}
const channels=[...falls,...inclinedCanals,...[-1.52,-.32,1.02,2.69].flatMap(a=>[jet(a,20.18,.99,.91,.15),jet(a,18.48,1.32,1.69,.25)]),
 ...[[-7.6,-5.15,1.18],[-2.85,-7.05,1.72],[3.1,-6.92,1.64],[7.9,-5.32,1.22]].map(([x,z,width])=>({width,path:[[x,1.83,z+.43],[x,1.82,z-.42],[x,1.61,z-.82],[x,.95,z-1.10],[x,.17,z-1.32],[x,.09,z-1.86]]}))];
function ribbonGeometry(){const positions=[],uv=[],ids=[];
 for(const {path,width} of channels){let length=0,last=null;
 for(let i=0;i<path.length;i++){const [x,y,z]=path[i],before=path[Math.max(0,i-1)],after=path[Math.min(i+1,path.length-1)],dx=after[0]-before[0],dz=after[2]-before[2],l=Math.hypot(dx,dz)||1;
 if(i)length+=Math.hypot(x-before[0],y-before[1],z-before[2]);const start=positions.length/3;
 for(let j=0;j<=4;j++){const u=j/4-.5;positions.push(x+dz/l*width*u,y+.03*Math.cos(Math.PI*u*2),-(z-dx/l*width*u));uv.push(j/4,length);}
 if(last!==null)for(let j=0;j<4;j++)ids.push(last+j,start+j,last+j+1,last+j+1,start+j,start+j+1);
 last=start;}}
 const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(positions,3));g.setAttribute('uv',new Float32BufferAttribute(uv,2));g.setIndex(ids);return g}
const fragment=`varying vec2 flow;uniform float t;void main(){float u=flow.x,v=flow.y-t*1.65;
 float streak=sin(u*67.+sin(v*1.64+u*8.)*1.12)*.5+.5;float bands=pow(.5+.5*sin(v*3.1+sin(u*14.+v*.7)),5.);
 float edges=1.-smoothstep(.015,.105,min(u,1.-u));
 vec3 c=mix(vec3(.27,.61,.81),vec3(.43,.78,.92),streak*.22+bands*.21);c=mix(c,vec3(.85,.96,.96),edges*.72+bands*.23);
 gl_FragColor=vec4(c,1.);}`;
export default function WaterSevenFalls(){const geo=useMemo(ribbonGeometry,[]),ref=useRef();useEffect(()=>()=>geo.dispose(),[geo]);useFrame(({clock})=>{ref.current.uniforms.t.value=clock.elapsedTime});return <group scale={cityScale} position={[port.x,0,-port.z]}><mesh geometry={geo}><shaderMaterial ref={ref} uniforms={useMemo(()=>({t:{value:0}}),[])} vertexShader="varying vec2 flow;void main(){flow=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}" fragmentShader={fragment} side={DoubleSide} toneMapped={false}/></mesh>{channels.slice(-4).map(({path,width},i)=>{const [x,y,z]=path.at(-1);return <mesh key={i} position={[x,.13,-z]} scale={[width*.74,.105,.66]}><icosahedronGeometry args={[1,1]}/><meshBasicMaterial color="#d2e8de"/></mesh>})}</group>}



