import HarborApproach from './HarborApproach';
import React,{Suspense,useMemo,useRef,useEffect} from 'react';
import {Canvas,useFrame,useThree} from '@react-three/fiber';
import {BackSide,Color,Vector3,ACESFilmicToneMapping,PCFSoftShadowMap,DoubleSide} from 'three';
import HarborExhibits from './HarborExhibits';import Scenery from './Scenery';import Ship from './Ship';import Ocean from './Ocean';import Island from './Island';import {stops} from '../voyage/ports';
const moonTint=new Color('#c6c4ff');
const skyVertex='varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const skyFragment=`varying vec3 direction;uniform float t;uniform float mist;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 float fbm(vec2 p){return .53*noise(p)+.27*noise(p*2.03)+.13*noise(p*4.07)+.07*noise(p*8.09);}
 void main(){vec3 d=normalize(direction);float y=max(.0,d.y);
 vec3 color=mix(vec3(.78,.88,.82),vec3(.25,.67,.85),smoothstep(-.02,.43,y));color=mix(color,vec3(.12,.49,.76),smoothstep(.38,1.,y));
 vec3 sun=normalize(vec3(.34,.22,-1.));float spot=max(dot(d,sun),0.);color+=vec3(.21,.11,.00)*pow(spot,25.);color=mix(color,vec3(1.,.92,.67),smoothstep(.99915,.99935,spot));
 vec2 p=d.xz/(y+.15)*1.15+vec2(t*.005,0.);float c=fbm(p*1.45);float shape=smoothstep(.48,.64,c)*smoothstep(.015,.115,y);
 vec3 cloud=mix(vec3(.73,.81,.83),vec3(1.,.98,.90),smoothstep(.45,.71,c));color=mix(color,cloud,shape*.94);
 vec3 night=mix(vec3(.48,.37,.57),vec3(.16,.12,.29),smoothstep(-.04,.48,y))+.085*fbm(p);float moon=max(dot(d,normalize(vec3(-.46,.24,1.))),0.);night+=vec3(.11,.10,.16)*pow(moon,62.);night=mix(night,vec3(.84,.83,.94),smoothstep(.99855,.99888,moon));color=mix(color,night,mist);gl_FragColor=vec4(color,1.);}`;
function Environment({helm,focus}){
 const sky=useRef(),sun=useRef(),target=useRef(),{scene}=useThree();const uniforms=useMemo(()=>({t:{value:0},mist:{value:0}}),[]);
 useFrame(({clock})=>{const m=Math.min(1,Math.max(0,(35-Math.hypot((focus?.x??helm.x)-32,(focus?.z??helm.z)+43))/19));sky.current.material.uniforms.t.value=clock.elapsedTime;sky.current.material.uniforms.mist.value=m;scene.fog.color.setRGB(.36-.01*m,.63-.36*m,.66-.20*m);scene.fog.near=33+6*m;const nearZou=Math.max(0,1-Math.hypot((focus?.x??helm.x)-85,(focus?.z??helm.z)-60)/46);scene.fog.far=122-10*m+75*nearZou;sun.current.color.set('#fff0cd').lerp(moonTint,m);sun.current.intensity=2.6-m*.90;sun.current.position.set((focus?.x??helm.x)-19,32,-(focus?.z??helm.z)-12);target.current.position.set(focus?.x??helm.x,0,-(focus?.z??helm.z));sun.current.target=target.current});
 return <><fog attach="fog" args={['#c0ded8',33,122]}/><mesh ref={sky} renderOrder={-5}><sphereGeometry args={[280,40,20]}/><shaderMaterial uniforms={uniforms} vertexShader={skyVertex} fragmentShader={skyFragment} side={BackSide} depthWrite={false} toneMapped={false}/></mesh><hemisphereLight args={['#dbf3ff','#92ad89',1.85]}/><directionalLight ref={sun} color="#fff0cd" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-camera-left={-32} shadow-camera-right={32} shadow-camera-top={32} shadow-camera-bottom={-32} shadow-camera-far={95} shadow-normalBias={.034}/><object3D ref={target}/></>
}
function Gulls(){
 const flock=useRef();useFrame(({clock})=>{flock.current.children.forEach((bird,i)=>{const t=clock.elapsedTime*.15+i*2.18;bird.position.set(-7+Math.sin(t)*8,7.3+Math.sin(t*1.8)*.59+i*.34,-20+Math.cos(t)*5);bird.rotation.y=t;bird.rotation.z=.18*Math.sin(t)})});
 return <group ref={flock}>{Array.from({length:5},(_,i)=><group key={i} scale={.34+i*.035}>{[-1,1].map(s=><mesh key={s} position={[s*.53,0,0]} rotation={[0,.2*s,.22*s]} scale={[1.05,.07,.24]}><octahedronGeometry/><meshStandardMaterial color="#f1eee2" roughness={1}/></mesh>)}</group>)}</group>
}
function CameraRig({helm,view,quality,focus}){
 const {camera,size}=useThree(),goal=useRef(new Vector3()),look=useRef(new Vector3()),first=useRef(true),orbit=useRef(0),drag=useRef(null),barkAngle=useRef(0),{gl}=useThree();
 useEffect(()=>{const el=gl.domElement;const down=e=>{drag.current={x:e.clientX,a:orbit.current}};const move=e=>{if(drag.current)orbit.current=drag.current.a+(e.clientX-drag.current.x)*.006};const up=()=>{drag.current=null};el.addEventListener('pointerdown',down);window.addEventListener('pointermove',move);window.addEventListener('pointerup',up);return()=>{el.removeEventListener('pointerdown',down);window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up)}},[gl]);
 useFrame((_,dt)=>{helm.tick(Math.min(dt,.08));const mobile=size.width<700,chart=view==='chart';const fov=mobile?67:49;if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix()}const barkView=helm.route?.kind==="bark"||helm.approachPort?.kind==="bark";const cakeView=helm.route?.kind==="cake"||helm.approachPort?.kind==="cake";barkAngle.current+=((cakeView?Math.PI-.64:barkView?Math.PI-.41:0)-barkAngle.current)*(1-Math.exp(-dt*1.4));const pan=helm.started||mobile?0:-2.9;const h=chart?(mobile?40:34):(mobile?9.5:7.6),radius=chart?5:(mobile?25.2:17.4),a=orbit.current+barkAngle.current;
 const aim=new Vector3(helm.x+pan,chart?0:3.65,-helm.z-(mobile?1.3:1.8));goal.current.set(helm.x+pan+Math.sin(a)*radius,h,-helm.z+Math.cos(a)*radius);
 if((barkView||cakeView)&&!focus&&!chart){
   const port=helm.route||helm.approachPort,blend=Math.max(0,Math.min(1,(37-Math.hypot(helm.x-port.x,helm.z-port.z))/19));
   goal.current.x+=Math.sin(a)*blend*(mobile?13:12);goal.current.z+=Math.cos(a)*blend*(mobile?13:12);goal.current.y+=blend*6;
   aim.x+=(port.x-helm.x)*blend*.40;aim.z+=(-port.z-aim.z)*blend*.40;aim.y+=blend*5.7;
 }
 const zou=helm.route?.kind==="elephant"?helm.route:helm.approachPort?.kind==="elephant"?helm.approachPort:null;
 if(zou&&!focus&&!chart){
   const blend=Math.max(0,Math.min(1,(56-Math.hypot(helm.x-zou.x,helm.z-zou.z))/35));
   goal.current.x+=blend*Math.sin(a)*(mobile?37:32);goal.current.z+=blend*Math.cos(a)*(mobile?37:32);goal.current.y+=blend*(mobile?20:17);
   aim.x+=(zou.x-aim.x)*blend*.35;aim.y+=blend*(mobile?13:14);aim.z+=(-zou.z-aim.z)*blend*.4;
 }
 if(focus){
   const giant=focus.kind==='elephant',city=focus.kind==='water'||focus.kind==='rose',distance=city?(mobile?52:34):giant?25:15.5;
   const offset=mobile?0:city?-5.5:-2.85;
   goal.current.set(focus.x+offset+(city?5.2:3.5),city?9.3:giant?9.4:5.6,-focus.z+distance);
   aim.set(focus.x+offset,city?(mobile?1.8:8.15):mobile?(giant?7.0:3.45):(giant?7.9:3.1),-focus.z+.85);
   if(giant){
    goal.current.set(focus.x-(mobile?37:30),mobile?34:32,-focus.z+(mobile?75:57));
    aim.set(focus.x+(mobile?-3:-8),mobile?3:16,-focus.z+3);
   }
   if(focus.kind==="cake"){
    goal.current.set(focus.x+18,mobile?30:21,-focus.z-(mobile?68:42));
    aim.set(focus.x+(mobile?0:6.5),mobile?-.3:8.3,-focus.z);
   }
   if(focus.kind==="bark"){
    goal.current.set(focus.x+29,mobile?26:17,-focus.z-(mobile?75:44));
    aim.set(focus.x+(mobile?0:8),mobile?-1:10.8,-focus.z);
   }
   if(focus.kind==="rose"){
    goal.current.set(focus.x-7.8,mobile?15:15.2,-focus.z+(mobile?47:29));
    aim.set(focus.x+(mobile?0:-5.6),mobile?-.45:6.5,-focus.z);
   }
 }
 const speed=first.current?1:1-Math.exp(-dt*4.7);camera.position.lerp(goal.current,speed);look.current.lerp(aim,speed);camera.lookAt(look.current);first.current=false},-2);
 return null;
}
function SceneReady({onReady}){useEffect(()=>{onReady()},[onReady]);return null}
export default function World({guide,helm,view,quality,onCourse,onReady,onFailure,focus,exhibit,onExhibit}){
 const [supported]=React.useState(()=>{try{const context=document.createElement('canvas').getContext('webgl2');if(!context)return false;context.getExtension('WEBGL_lose_context')?.loseContext();return true}catch{return false}});if(!supported)return <Unavailable fail={onFailure}/>;return <Canvas shadows={quality?{type:PCFSoftShadowMap}:false} dpr={quality?[1,1.5]:[.8,1]} camera={{fov:49,near:.15,far:420}} gl={{antialias:quality,powerPreference:'high-performance',toneMapping:ACESFilmicToneMapping}}><Environment helm={helm} focus={focus}/><CameraRig focus={focus} helm={helm} view={view} quality={quality}/><Suspense fallback={null}><Ocean helm={helm} quality={quality} focus={focus}/>{stops.map(p=><Island key={p.kind} port={p} onCourse={focus?()=>{}:onCourse}/>)}{(!focus||focus.kind==="elephant"||focus.kind==="bark"||focus.kind==="cake")&&<Ship helm={helm}/>}{!focus&&<HarborApproach port={guide}/>}<Gulls/><Scenery focus={focus}/>{focus&&<HarborExhibits port={focus} index={exhibit} onSelect={onExhibit}/>}<group position={[1,.19,-29]} rotation-z={-.32}><mesh><capsuleGeometry args={[.16,.38,4,10]}/><meshPhysicalMaterial color="#52a69a" transparent opacity={.86} roughness={.16}/></mesh><mesh position-y={.37}><cylinderGeometry args={[.067,.069,.16]}/><meshStandardMaterial color="#957248"/></mesh></group><SceneReady onReady={onReady}/></Suspense></Canvas>
}
function Unavailable({fail}){useEffect(()=>{fail()},[fail]);return null}




























