import React,{useMemo,useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import {DoubleSide} from 'three';

// Horizontal banks sit below the ramparts. The soft ends leave their silhouette clear.
export default function BarkMist(){
 const ref=useRef(),uniforms=useMemo(()=>({time:{value:0}}),[]);
 useFrame(({clock})=>{uniforms.time.value=clock.elapsedTime});
 const vertex='varying vec2 uvFog; void main(){uvFog=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
 const fragment='varying vec2 uvFog;uniform float time;void main(){vec2 q=uvFog*2.-1.;float wave=.21*sin(q.x*6.+time*.16)+.13*sin(q.x*14.-time*.10);float veil=1.-smoothstep(.08,1.,q.x*q.x+pow((q.y-wave)*1.3,2.));gl_FragColor=vec4(.69,.61,.82,.17*veil);}';
 return <group ref={ref} position={[32,0,43]} scale={[1.49,1.34,1.2]}>{[[-10,.90,-8.7,14],[8,1.13,-10,17],[-9,3.5,2,16],[6,3.9,4.9,13]].map(([x,y,z,w])=><mesh key={x} position={[x,y,z]} renderOrder={3}><planeGeometry args={[w,2.15]}/><shaderMaterial uniforms={uniforms} vertexShader={vertex} fragmentShader={fragment} transparent depthWrite={false} side={DoubleSide}/></mesh>)}</group>
}


