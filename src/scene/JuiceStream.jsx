import React,{useMemo,useEffect} from 'react';
import {useFrame} from '@react-three/fiber';
import {BufferGeometry,Float32BufferAttribute,DoubleSide} from 'three';
import {stops} from '../voyage/ports';
const port=stops.find(p=>p.kind==='cake');
// UV distance continues from the river surface over the lip to the sea.
const sections=[[-6.55,6.40,.65,1.185],[-5.55,2.94,.61,1.185],[-6.18,.42,.72,1.185],[-4.45,-2.60,1.12,1.185],[-4.17,-5.1,1.23,1.185],[-3.98,-7.56,1.60,1.185],[-3.98,-7.86,1.59,1.07],[-3.98,-8.01,1.59,.68],[-3.98,-8.12,1.55,.12]];
const vert='varying vec2 stream;void main(){stream=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const frag='varying vec2 stream;uniform float t;void main(){float v=stream.y;float u=stream.x;float w=sin(u*31.+.6*sin(v*1.4-t*.6));float ripple=sin(v*5.5-t*3.5+u*7.+.7*sin(u*29.));float glint=smoothstep(.73,.99,ripple)*smoothstep(.2,.9,w);vec3 c=mix(vec3(.78,.23,.39),vec3(.98,.48,.60),.42+.21*w);c=mix(c,vec3(1.,.83,.82),glint*.68);gl_FragColor=vec4(c,1.);}';
export default function JuiceStream(){
 const geometry=useMemo(()=>{const positions=[],uv=[];let distance=0;for(let i=0;i<sections.length;i++){const [x,z,w,y]=sections[i];if(i){const prev=sections[i-1];distance+=Math.hypot(x-prev[0],z-prev[1],y-prev[3]);}for(const s of [-1,1]){positions.push(x+s*w,y,-z);uv.push((s+1)/2,distance);}}const indices=[];for(let i=0;i<sections.length-1;i++){const j=i*2;indices.push(j,j+1,j+2,j+1,j+3,j+2);}const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(positions,3));g.setAttribute('uv',new Float32BufferAttribute(uv,2));g.setIndex(indices);return g;},[]);
 const uniforms=useMemo(()=>({t:{value:0}}),[]);useFrame(({clock})=>{uniforms.t.value=clock.elapsedTime;});useEffect(()=>()=>geometry.dispose(),[geometry]);
 return <mesh geometry={geometry} position={[port.x,0,-port.z]} rotation-y={Math.PI} scale={[1.72,1.52,1.46]}><shaderMaterial vertexShader={vert} fragmentShader={frag} uniforms={uniforms} side={DoubleSide} toneMapped={false}/></mesh>;
}
