import React,{useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import {berth} from '../voyage/navigation';
import {waterHeight} from '../voyage/swell';
function Buoy({x,z,portSide}){
 const mark=useRef();
 useFrame(({clock})=>{mark.current.position.y=waterHeight(x,z,clock.elapsedTime);mark.current.rotation.z=.055*Math.sin(clock.elapsedTime+x)});
 return <group ref={mark} position={[x,0,-z]}><mesh position-y={.22}><cylinderGeometry args={[.17,.27,.52,12]}/><meshStandardMaterial color={portSide?'#d65337':'#337e69'}/></mesh><mesh position-y={.55}><cylinderGeometry args={[.06,.08,.27,8]}/><meshStandardMaterial color="#f9e4b4"/></mesh><mesh position-y={.76}><octahedronGeometry args={[.14]}/><meshStandardMaterial emissive="#eab15e" emissiveIntensity={.65} color="#ffdb8c"/></mesh></group>
}
export default function HarborApproach({port}){if(!port)return null;const b=berth(port);return <group>{[-1,1].map(s=><Buoy key={s} x={b.x+s*1.6} z={b.z-(port.harborSide??1)*1.7} portSide={s<0}/>)}</group>}


