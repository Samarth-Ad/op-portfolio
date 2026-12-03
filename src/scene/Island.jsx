import {cityScale} from './waterSeven';
import {useFrame} from '@react-three/fiber';
import React,{useMemo,useRef} from 'react';
import {BufferGeometry,Float32BufferAttribute,Color,DoubleSide} from 'three';
import {islandFaces} from './islandGeometry';
function masonry(shader){
 shader.vertexShader='varying vec3 portP; varying vec3 portN;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n portP=position;portN=normal;');
 shader.fragmentShader='varying vec3 portP; varying vec3 portN;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 if(diffuseColor.r>diffuseColor.b*1.6&&diffuseColor.g>diffuseColor.b*1.2&&abs(portN.y)<.47){
   float h=portP.y*4.3,along=abs(portN.z)>.56?portP.x:portP.z;
   vec2 brick=fract(vec2(along*1.9+.5*mod(floor(h),2.),h));
   float mortar=min(min(brick.x,1.-brick.x),min(brick.y,1.-brick.y));
   float fade=1.-smoothstep(.04,.38,fwidth(h));
   diffuseColor.rgb*=1.-(1.-smoothstep(.016,.060,mortar))*.22*fade;
 }
 `);
}
function cityMasonry(shader){
 masonry(shader);
 shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
 #include <roughnessmap_fragment>
 vec3 wallNormal=abs(normalize(portN));
 float along=wallNormal.z>wallNormal.x?portP.x:portP.z;
 if(wallNormal.y<.56 && diffuseColor.g>.33 && diffuseColor.b>.26){
   vec2 cell=vec2(along*1.7+mod(floor(portP.y*3.4),2.)*.5,portP.y*3.4);
   vec2 edge=min(fract(cell),1.-fract(cell));float f=1.-smoothstep(.035,.36,fwidth(cell.y));
   float tile=fract(sin(dot(floor(cell),vec2(13.17,25.41)))*4121.);
   diffuseColor.rgb*=1.+f*((tile-.5)*.064-.18*(1.-smoothstep(.012,.055,min(edge.x,edge.y))));
 }
 if(wallNormal.y>.22 && diffuseColor.r>diffuseColor.g*1.6 && diffuseColor.g>diffuseColor.b*1.35){
   float tiles=portP.x*9.+portP.z*.5;
   diffuseColor.rgb*=1.-.10*pow(abs(sin(tiles)),6.)*(1.-smoothstep(.18,.85,fwidth(tiles)));
 }`);
}
function softenElephantHide(geometry){
 const p=geometry.attributes.position,n=geometry.attributes.normal;
 const groups=new Map(),keys=[];
 for(let i=0;i<p.count;i++){
  if(p.getY(i)>21.9||p.getY(i)<.3)continue;
  const key=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*1000)).join(',');
  const summed=groups.get(key)||[0,0,0];summed[0]+=n.getX(i);summed[1]+=n.getY(i);summed[2]+=n.getZ(i);groups.set(key,summed);keys[i]=key;
 }
 keys.forEach((key,i)=>{const s=groups.get(key),l=Math.hypot(...s)||1;
  n.setXYZ(i,.12*n.getX(i)+.88*s[0]/l,.12*n.getY(i)+.88*s[1]/l,.12*n.getZ(i)+.88*s[2]/l);});
}export default function Island({port,onCourse}){
 const time=useRef({value:0});useFrame(({clock})=>{if(port.kind==="elephant")time.current.value=clock.elapsedTime});
 const animateHide=useMemo(()=>shader=>{shader.uniforms.zouTime=time.current;shader.vertexShader="uniform float zouTime;\n"+shader.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nfloat trunk=(1.-smoothstep(-14.,-12.8,position.x))*(1.-smoothstep(7.,15.,position.y)); transformed.z+=.33*trunk*sin(zouTime*.47+position.y*.13); transformed.y+=.13*trunk*cos(zouTime*.47);");},[]);
 const geometry=useMemo(()=>{const pos=[],colors=[],rgb=new Color();for(const {points,color} of islandFaces(port)){rgb.set(color);for(let i=1;i<points.length-1;i++){for(const p of [points[0],points[i+1],points[i]]){pos.push(p[0],p[1],-p[2]);colors.push(rgb.r,rgb.g,rgb.b)}}}const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(pos,3));geo.setAttribute('color',new Float32BufferAttribute(colors,3));geo.computeVertexNormals();if(port.kind==="elephant")softenElephantHide(geo);return geo},[port]);
 return <mesh geometry={geometry} name={port.name} position={[port.x,0,-port.z]} rotation-y={port.kind==='elephant'?-.20:port.harborSide===-1?Math.PI:0} scale={port.kind==='water'?cityScale:port.kind==='elephant'?1.49:port.kind==='rose'?1.22:port.kind==='cake'?[1.72,1.52,1.46]:port.kind==='bark'?[1.49,1.34,1.20]:1} castShadow receiveShadow onClick={e=>{if(e.delta>5)return;e.stopPropagation();onCourse(port)}}><meshStandardMaterial onBeforeCompile={port.kind==="water"?cityMasonry:port.kind==="elephant"?animateHide:port.kind==="rose"?undefined:masonry} vertexColors side={DoubleSide} roughness={.82}/></mesh>
}










