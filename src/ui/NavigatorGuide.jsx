import React,{useState,useRef} from 'react';
const key='sunny-navigator-guide-v1';
const tips=[
 ['At the helm','Choose Plot course to sail to the displayed island automatically. Use the arrows beside its name to pick a different destination.'],
 ['Read the Log Pose','The top needle points to your selected harbor. The other two point to the nearest alternatives. Open the Log Pose to see their names and plot a course.'],
 ['Come ashore','Slow down between the harbor buoys. Once the ship settles, choose Go ashore to open the island’s story.']
];
export default function NavigatorGuide(){
 const [open,setOpen]=useState(()=>{try{return localStorage.getItem(key)!=='done'}catch{return true}});
 const [step,setStep]=useState(0);
 const reopen=useRef(null);
 function dismiss(){
  try{localStorage.setItem(key,'done')}catch{}
  setOpen(false);
  requestAnimationFrame(()=>reopen.current?.focus({preventScroll:true}));
 }
 if(!open)return <button ref={reopen} className="nami-reopen" onClick={()=>{setStep(0);setOpen(true)}} aria-label="Open Nami’s navigator guide"><img src="/nami.jpg" alt=""/> Nami’s guide</button>;
 return <aside className="nami-guide" aria-label="Nami’s navigator guide"><img src="/nami.jpg" alt="Portrait of Nami"/><div className="nami-note"><small>NAMI · NAVIGATOR</small><div aria-live="polite"><h2>{tips[step][0]}</h2><p>{tips[step][1]}</p></div><div className="nami-actions"><span>{step+1} / {tips.length}</span><button onClick={step===2?dismiss:()=>setStep(step+1)}>{step===2?'Got it':'Next tip'}</button></div></div><button className="nami-close" onClick={dismiss} aria-label="Dismiss navigator guide">×</button></aside>
}


