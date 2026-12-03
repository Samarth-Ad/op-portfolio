import JuiceStream from './JuiceStream';
import BarkMist from './BarkMist';
import WaterSevenFalls from './WaterSevenFalls';
import React,{useMemo,useRef,useLayoutEffect} from 'react';
import {useFrame} from '@react-three/fiber';
import {Color,Object3D,Vector3,CanvasTexture,SRGBColorSpace,DoubleSide,BufferGeometry,Float32BufferAttribute} from 'three';
import {stops} from '../voyage/ports';
function Instances({items,shape}){
 const ref=useRef();useLayoutEffect(()=>{const dummy=new Object3D(),color=new Color();items.forEach(([x,y,z,sx,sy,sz,ry,tint],i)=>{dummy.position.set(x,y,z);dummy.rotation.set(0,ry,0);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();ref.current.setMatrixAt(i,dummy.matrix);ref.current.setColorAt(i,color.set(tint))});ref.current.instanceMatrix.needsUpdate=true;if(ref.current.instanceColor)ref.current.instanceColor.needsUpdate=true;ref.current.computeBoundingSphere()},[items]);
 return <instancedMesh ref={ref} args={[undefined,undefined,items.length]} castShadow={shape==='tree'} receiveShadow>{shape==='cloud'?<icosahedronGeometry args={[1,2]}/>:shape==='tree'?<icosahedronGeometry args={[1,1]}/>:<dodecahedronGeometry args={[1,0]}/>}<meshStandardMaterial flatShading={shape!=='cloud'} roughness={1}/></instancedMesh>
}
function landscape(){
 let seed=25;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);const clouds=[],hills=[],trees=[];
 for(const [cx,cy,cz,w] of [[-29,14,-52,1],[23,16,-68,1.4],[45,11,-38,.8],[-58,12,-28,1.5],[3,13,-88,1.3],[-35,15,62,1]]){
  for(let i=0;i<22;i++){const dx=(rand()-.5)*14*w,dy=rand()*2.3*w;clouds.push([cx+dx,cy+dy,cz+(rand()-.5)*3,2.3*w+rand()*2,1.15*w+rand()*1.6,2*w,rand(),'#fff9e9'])}
 }
 for(let i=0;i<110;i++){const a=i/110*Math.PI*2,range=80+rand()*28;const h=1.5+rand()*4.8+Math.pow(Math.max(0,Math.sin(a*5+.54)),3)*5;hills.push([Math.cos(a)*range,-1.9,Math.sin(a)*range,4+rand()*6,h,3+rand()*5,rand()*3,['#638f96','#729ca1','#82a29c'][i%3]])}
 for(const p of stops){if(p.kind==='elephant'||p.kind==='cake'||p.kind==='bark')continue;
  for(let i=0;i<28;i++){const a=rand()*Math.PI*2,r=4+rand()*.66;let x=p.x+Math.cos(a)*r,z=-p.z+Math.sin(a)*r*.75;if(Math.abs(x-p.x)<.95&&z>-p.z)continue;const h=.25+rand()*.4;trees.push([x,1.06+h*.38,z,h*.62,h,h*.67,rand()*3,p.kind==='bark'?'#615a69':['#638e62','#91a563','#7e9f61'][i%3]])}
 }
 const zou=stops.find(p=>p.kind==="elephant");return {clouds,hills:hills.filter(([x,,z])=>Math.hypot((x-zou.x)/1.5,z+zou.z)>27),trees}
}
function signTexture(label){const c=document.createElement('canvas');c.width=768;c.height=144;const ctx=c.getContext('2d');ctx.fillStyle='#f4dfac';ctx.fillRect(0,0,768,144);ctx.strokeStyle='#866644';ctx.lineWidth=4;ctx.strokeRect(8,8,752,128);ctx.fillStyle='#263f3b';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 61px Georgia';ctx.fillText(label,384,76,720);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;return t}
function Sign({port}){const tex=useMemo(()=>signTexture(port.name),[port]);if(port.kind==='elephant')return null;return <group position={[port.x-1.07,1.18,-port.z+(port.kind==='water'?9.55:port.kind==='bark'?-12.9:port.kind==='cake'?-13.4:5.62)]} rotation-y={port.harborSide===-1?Math.PI-.13:-.13}><mesh position-y={.43}><boxGeometry args={[.095,1.58,.095]}/><meshStandardMaterial color="#96683e"/></mesh><mesh position-y={.99}><boxGeometry args={[2.45,.46,.12]}/><meshStandardMaterial color="#775740"/></mesh><mesh position={[0,.99,.065]}><planeGeometry args={[2.42,.455]}/><meshStandardMaterial map={tex} roughness={1}/></mesh></group>}
export default function Scenery({focus}){const {clouds,hills,trees}=useMemo(landscape,[]);return <><Instances items={hills} shape="cliff"/><Instances items={clouds} shape="cloud"/><Instances items={trees} shape="tree"/><WaterSevenFalls/><BarkMist/><JuiceStream/>{stops.filter(p=>p!==focus).map(p=><Sign key={p.kind} port={p}/>)}</>}










