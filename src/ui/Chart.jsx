import React,{useId} from 'react';import {stops} from '../voyage/ports';
export default function Chart({onSail,active,ship,large=false}){const lattice=useId();const px=x=>66+x*1.27,py=z=>69-z*.87;return <svg viewBox="0 0 190 124" className={large?'chart large':'chart'} aria-label="Map of the five destinations">
<defs><pattern id={lattice} width="15" height="15" patternUnits="userSpaceOnUse"><path d="M15 0H0V15" fill="none" stroke="#89a9a2" strokeWidth=".38"/></pattern></defs><rect width="190" height="124" fill={`url(#${lattice})`}/><g fill="none" stroke="#aabbb1" strokeWidth=".55"><circle cx="94" cy="69" r="22"/><circle cx="94" cy="69" r="42"/><circle cx="94" cy="69" r="61"/></g><path d={stops.map((p,i)=>(i?'L':'M')+px(p.x)+' '+py(p.z)).join(' ')} fill="none" stroke="#9baca1" strokeDasharray="2.3 3"/>
{stops.map((p,i)=><g key={p.kind} role="button" tabIndex={0} aria-label={p.name+' · '+p.tag} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();onSail(p)}}} transform={'translate('+px(p.x)+' '+py(p.z)+')'} onClick={()=>onSail(p)} style={{cursor:'pointer'}}><title>{p.name}</title><circle r="9" fill="transparent"/><path d="M-5 0l2-4 4-1 4 4-2 4-6 1z" fill={active===p?'#e66f38':'#62876c'} stroke="#f7f3e3" strokeWidth="1"/>{large&&<text y={i%2?12:-9} textAnchor="middle">{p.name}</text>}</g>)}<path transform={'translate('+px(ship.x)+' '+py(ship.z)+') rotate('+ship.a*180/Math.PI+')'} d="M0-6L4 4 0 2-4 4z" fill="#cc5431" stroke="#fff4d9" strokeWidth=".9"/><text x="177" y="13">N</text></svg>}




