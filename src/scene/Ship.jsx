import {waterPose} from '../voyage/swell';
import React,{useLayoutEffect,useRef} from 'react';
import {useGLTF} from '@react-three/drei';
import {useFrame,useThree} from '@react-three/fiber';
import {DoubleSide} from 'three';
import asset from '../../sunny.glb?url';
export default function Ship({helm}){
 const {size}=useThree();const {scene}=useGLTF(asset,false,false),group=useRef();
 useLayoutEffect(()=>{scene.traverse(o=>{if(!o.isMesh)return;o.castShadow=true;o.receiveShadow=true;const m=o.material;m.side=DoubleSide;m.roughness=.78;const c=m.color;
 // Object-space grain follows the hull even when the ship changes heading.
 if(c.r>c.g*1.23&&c.g>c.b*1.2&&c.r<.64){
 m.onBeforeCompile=s=>{s.vertexShader='varying vec3 grainPos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n grainPos=position;');s.fragmentShader='varying vec3 grainPos;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n float grain=sin(grainPos.y*107.+sin(grainPos.z*4.+grainPos.x*5.)*2.3);diffuseColor.rgb*=.96+.04*grain;')};m.customProgramCacheKey=()=> 'woodgrain';m.needsUpdate=true}})},[scene]);
 useFrame(({clock})=>{const pose=waterPose(helm,clock.elapsedTime);group.current.position.set(helm.x,.08+pose.height,-helm.z);group.current.rotation.set(pose.pitch,Math.PI-helm.a,pose.roll,'YXZ')});
 return <group ref={group} scale={size.width<700?1.45:1.15}><primitive object={scene}/></group>
}


