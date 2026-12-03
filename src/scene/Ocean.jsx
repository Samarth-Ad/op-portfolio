import {swellGLSL} from '../voyage/swell';
import React,{useMemo,useEffect} from 'react';
import {useFrame} from '@react-three/fiber';
import {Water} from 'three/addons/objects/Water.js';
import {PlaneGeometry,Vector3,Vector4,DataTexture,RepeatWrapping,LinearMipmapLinearFilter,LinearFilter,RGBAFormat,Color} from 'three';
function waveTexture(){
 const n=256,data=new Uint8Array(n*n*4);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n*6.283185,v=y/n*6.283185;let dx=0,dy=0;for(const [a,b,h,p] of [[3,2,.19,1.7],[-2,5,.13,.8],[7,-3,.11,2],[9,7,.064,0],[15,-5,.033,3],[-9,17,.029,1]]){const c=Math.cos(a*u+b*v+p+Math.sin(2*u-v)*.64);dx+=a*h*c*.43;dy+=b*h*c*.43}const l=Math.hypot(dx,dy,1),i=(y*n+x)*4;data[i]=128+126*dx/l;data[i+1]=128+126*dy/l;data[i+2]=128+126/l;data[i+3]=255}
 const tex=new DataTexture(data,n,n,RGBAFormat);tex.wrapS=tex.wrapT=RepeatWrapping;tex.magFilter=LinearFilter;tex.minFilter=LinearMipmapLinearFilter;tex.generateMipmaps=true;tex.needsUpdate=true;return tex;
}
export default function Ocean({helm,quality,focus}){
 const sea=useMemo(()=>{const normal=waveTexture(),w=new Water(new PlaneGeometry(560,560,144,144),{textureWidth:256,textureHeight:256,waterNormals:normal,sunDirection:new Vector3(-.37,.58,-.72).normalize(),sunColor:0xffebc3,waterColor:0x138791,distortionScale:2.1,fog:true});w.rotation.x=-Math.PI/2;w.receiveShadow=true;w.userData.normal=normal;
 const m=w.material;m.uniforms.size.value=6.5;m.uniforms.vessel={value:new Vector4()};m.uniforms.harborMist={value:0};m.uniforms.turnRate={value:0};m.vertexShader=m.vertexShader.replace('mirrorCoord = modelMatrix * vec4( position, 1.0 );','vec3 seaPos=position;vec2 p=position.xy;float t=time;seaPos.z='+swellGLSL+';mirrorCoord = modelMatrix * vec4(seaPos, 1.0);').replace('modelViewMatrix * vec4( position, 1.0 )','modelViewMatrix * vec4(seaPos, 1.0)');
 m.fragmentShader='uniform vec4 vessel; uniform float harborMist; uniform float turnRate;\n'+m.fragmentShader.replace('vec3 outgoingLight = albedo;',`
 vec2 p=worldPosition.xz;
 float fresnel=.065+.54*pow(1.-theta,3.);
 float deepWave=.5+.5*sin(p.x*.34+p.y*.16+time*.7+noise.y*3.);
 vec3 body=mix(vec3(.006,.14,.19),vec3(.012,.27,.28),deepWave*.42+.16);
 float barkMist=harborMist;
 body=mix(body,vec3(.09,.105,.16),barkMist*.68);
 albedo=mix(body*(.87+.13*getShadowMask()),reflectionSample,fresnel);
 float shallow=100.;shallow=min(shallow,length((p-vec2(-13.5,-41.))/vec2(16.3,8.8)));shallow=min(shallow,length((p-vec2(26.,-22.))/vec2(13.9,8.9)));shallow=min(shallow,length((p-vec2(-32.,32.))/vec2(24.5,13.0)));
 albedo=mix(albedo,vec3(.17,.65,.47),.64*(1.-smoothstep(.96,1.63,shallow)));
 float foam=abs(shallow-1.02-.025*sin(time*1.4+p.x*2.2)-.025*noise.x);
 albedo=mix(albedo,vec3(.77,.89,.72),(1.-smoothstep(.008,.038,foam))*.78);
 vec2 delta=p-vessel.xy;vec2 heading=vec2(sin(vessel.z),-cos(vessel.z));float aft=-dot(delta,heading);float across=abs(dot(delta,vec2(-heading.y,heading.x))-clamp(turnRate,-1.,1.)*.065*max(0.,aft)*max(0.,aft));
 float wake=abs(across-(.79+.21*aft+.19*sin(aft*2.8-time*2.2)+.44*noise.x));
 float wash=(1.-smoothstep(.045,.43,wake))*smoothstep(.8,2.5,aft)*(1.-smoothstep(3.,12.,aft))*smoothstep(.15,4.,abs(vessel.w));
 albedo=mix(albedo,vec3(.82,.94,.86),wash*.88);
 vec3 outgoingLight=albedo+sunColor*specularLight*.075;`);return w},[]);
 useEffect(()=>{const target=sea.material.uniforms.mirrorSampler.value.renderTarget;const size=quality?768:256;target.setSize(size,size)},[sea,quality]);
 useEffect(()=>()=>{sea.material.uniforms.mirrorSampler.value.renderTarget?.dispose();sea.geometry.dispose();sea.userData.normal.dispose();sea.material.dispose();sea.dispose?.()},[sea]);
 useFrame(({clock})=>{sea.material.uniforms.time.value=clock.elapsedTime;sea.material.uniforms.turnRate.value=helm.yaw;sea.material.uniforms.vessel.value.set(helm.x,-helm.z,helm.a,helm.v);const bark=Math.min(1,Math.max(0,(35-Math.hypot((focus?.x??helm.x)-32,(focus?.z??helm.z)+43))/19));sea.material.uniforms.harborMist.value=bark;sea.material.uniforms.waterColor.value.setRGB(.008+.05*bark,.28-.15*bark,.31-.10*bark)});
 return <primitive object={sea}/>
}













