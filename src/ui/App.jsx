import portraitUrl from '../assets/samarth-adsare-portrait.png';
import React,{Component,lazy,Suspense,useCallback,useEffect,useRef,useState,useSyncExternalStore} from 'react';
import {Anchor,ArrowDown,ArrowLeft,ArrowRight,ArrowUp,ArrowUpRight,BookOpen,Compass,Eye,Flag,Globe2,HelpCircle,Layers,Map as MapIcon,Navigation,ShipWheel,Sun,Volume2,Waves} from 'lucide-react';
import NavigatorGuide from './NavigatorGuide';
import {LogPose,BearingList} from './LogPose';
import {logPoseReadings,describeBearing} from '../voyage/logPose';
import ContactForm from './ContactForm';
import Portfolio from './Portfolio';
import {resumeDownloadUrl,resumePreviewUrl} from '../config/resume';
import HarborStory from './HarborStory';import {createVoyage,bottle} from '../voyage/navigation';import {stops} from '../voyage/ports';import Chart from './Chart';import Logbook from './Logbook';
const World=lazy(()=>import('../scene/World'));
class SceneBoundary extends Component{state={failed:false};static getDerivedStateFromError(){return {failed:true}}componentDidCatch(error){console.error(error);this.props.fail()}render(){return this.state.failed?null:this.props.children}}
function HelmButton({control,label,helm,children}){return <button aria-label={label} onPointerDown={e=>{e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId);helm.manual(control,true)}} onLostPointerCapture={()=>helm.manual(control,false)}>{children}</button>}
const navKeys=[' ','w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'];
export default function App(){
 const dialog=useRef();
 const [contactOpen,setContactOpen]=useState(false);
 function openContact(){dialog.current.showModal();setContactOpen(true)}
 const contactDialog=<dialog className="contact-dialog" ref={dialog} aria-labelledby="contact-heading" onClose={()=>setContactOpen(false)}>
  <div className="contact-dialog-bar"><ShipWheel aria-hidden="true" size={19}/><span>Sunny Seas</span><button type="button" onClick={()=>dialog.current.close()}>Close</button></div>
  <ContactForm/>
 </dialog>;
 const [hash,setHash]=useState(()=>location.hash);
 const [reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
 const returnFocus=useRef(false),workLink=useRef(),chartRef=useRef(),wasVoyaging=useRef(false);
 useEffect(()=>{const media=matchMedia('(prefers-reduced-motion: reduce)');const change=()=>setReduced(media.matches),route=()=>setHash(location.hash);window.addEventListener('hashchange',route);media.addEventListener('change',change);return()=>{window.removeEventListener('hashchange',route);media.removeEventListener('change',change)}},[]);
 const [exhibit,setExhibit]=useState(0);const [helm]=useState(createVoyage),state=useSyncExternalStore(helm.subscribe,helm.getSnapshot),[view,setView]=useState('sea'),[quality,setQuality]=useState(()=>innerWidth>760),[ready,setReady]=useState(false),[failed,setFailed]=useState(false),[entry,setEntry]=useState(()=>location.hash==='#log'?'log':null),[map,setMap]=useState(false),[selected,setSelected]=useState(0),[position,setPosition]=useState({x:0,z:0,a:helm.a,v:0}),[visited,setVisited]=useState(()=>{try{return JSON.parse(localStorage.getItem('samarth-voyage-places')||'[]')}catch{return []}});
 const portfolio=failed||(hash==='#portfolio'||hash.startsWith('#portfolio/'))||(reduced&&hash!=='#voyage');
 useEffect(()=>{if(portfolio){returnFocus.current=true;setReady(false)}else{wasVoyaging.current=true;if(returnFocus.current){workLink.current?.focus();returnFocus.current=false}}},[portfolio]);
 const [stamps,setStamps]=useState(()=>{try{const saved=JSON.parse(localStorage.getItem('sunny-harbor-stamps')||'[]');return Array.isArray(saved)?saved:[]}catch{return []}});
 useEffect(()=>{if(!state.moored)return;setStamps(previous=>{if(previous.includes(state.moored.name))return previous;const next=[...previous,state.moored.name];try{localStorage.setItem('sunny-harbor-stamps',JSON.stringify(next))}catch{}return next})},[state.moored]);
 const readyScene=useCallback(()=>setReady(true),[]),failScene=useCallback(()=>{setFailed(true);setEntry(null)},[]),close=useCallback(()=>setEntry(null),[]);
 const read=useCallback(p=>{setExhibit(0);setEntry(p===bottle?'bottle':p);if(p===bottle)return;setVisited(prev=>{const next=[...new Set([...prev,p.name])];try{localStorage.setItem('samarth-voyage-places',JSON.stringify(next))}catch{}return next})},[]);
 const sail=useCallback(p=>{if(failed){read(p);return}helm.sail(p);setEntry(null);setMap(false);setSelected(stops.indexOf(p))},[helm,failed,read]);
 useEffect(()=>{helm.paused=Boolean(entry)||portfolio||contactOpen;helm.keys.clear()},[entry,helm,portfolio,contactOpen]);
 useEffect(()=>{if(portfolio)return;const tick=setInterval(()=>{if(!helm.paused)setPosition({x:helm.x,z:helm.z,a:helm.a,v:helm.v})},220);return()=>clearInterval(tick)},[helm,portfolio]);
 useEffect(()=>{const press=e=>{if(contactOpen||!state.started||portfolio||entry||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase();if(navKeys.includes(k)&&!(k===' '&&e.target.closest?.('button,a,input'))){e.preventDefault();helm.manual(k,true)}if(k==='e'&&helm.near)read(helm.near)};const release=e=>helm.manual(e.key.toLowerCase(),false);const blur=()=>helm.keys.clear();window.addEventListener('keydown',press);window.addEventListener('keyup',release);window.addEventListener('blur',blur);return()=>{window.removeEventListener('keydown',press);window.removeEventListener('keyup',release);window.removeEventListener('blur',blur)}},[portfolio,entry,helm,read,contactOpen,state.started]);
 useEffect(()=>{if(map&&!entry&&!portfolio)chartRef.current?.querySelector('[role=button]')?.focus()},[map,entry,portfolio]);
 const focus=typeof entry==='object'&&entry&&!failed?entry:null;const port=stops[selected],mode=state.started||view==='chart'||focus,course=state.route,near=state.near;
 const readings=logPoseReadings(position,course||(near?.kind?near:port));
 return <>{portfolio?<Portfolio available={!failed} returning={wasVoyaging.current} onContact={openContact} hash={hash}/>:<div className={'app '+(mode?'underway ':'')+(ready?'ready ':'')+(failed?'failed ':'')+(focus?'at-port':'')}>
 <header className="mast"><span className="wordmark"><ShipWheel strokeWidth={1.8}/><span>Sunny Seas</span></span><div className="mast-meta"><span className="edition">An interactive portfolio</span><button className="contact-link" onClick={openContact} aria-haspopup="dialog">Contact</button></div><nav aria-label="Portfolio navigation"><a className="work-nav" ref={workLink} href="#portfolio">One-page portfolio</a>{mode&&<button onClick={()=>setEntry('log')}><BookOpen size={16}/> Voyage log</button>}</nav></header>
 <main className="stage" aria-label="Interactive Grand Line sailing world"><div className="world"><SceneBoundary fail={failScene}><Suspense fallback={null}><World guide={course||state.approachPort} focus={focus} exhibit={exhibit} onExhibit={setExhibit} helm={helm} view={view} quality={quality} onCourse={sail} onReady={readyScene} onFailure={failScene}/></Suspense></SceneBoundary></div>
 {!mode&&<section className="intro"><div className="eyebrow"><span/> BACKEND &amp; DATA ENGINEERING</div><h1><img className="intro-portrait" src={portraitUrl} alt="Samarth Adsare" width="2048" height="2048" /></h1><p>Read about my projects and experience on one page, or sail the Grand Line to explore them island by island.</p><div className="intro-actions"><a className="action" href="#portfolio">Read one-page portfolio <ArrowRight size={16}/></a><button className="sea-start" onClick={()=>{helm.begin();setMap(false)}}>Start sailing <Navigation size={15}/></button></div><div className="resume-actions"><a className="voyage-resume" href={resumeDownloadUrl} download="Samarth-Adsare-Resume.pdf" target="_blank" rel="noopener noreferrer">Download resume</a><a className="voyage-resume" href={resumePreviewUrl} target="_blank" rel="noopener noreferrer">Preview resume</a></div></section>}
 <aside className="tools"><button title="Change camera" aria-label="Change camera" aria-pressed={view==='chart'} onClick={()=>setView(v=>v==='sea'?'chart':'sea')}><Layers/></button><button title="Toggle high detail" aria-label="Toggle high detail" aria-pressed={quality} onClick={()=>setQuality(v=>!v)}><Sun/></button><button title="Sailing guide" aria-label="Sailing guide" onClick={()=>setEntry('help')}><HelpCircle/></button></aside>
 {(!ready&&!failed)&&<span className="loading" role="status">Preparing the sea…</span>}
 {mode&&!focus&&<div className="sailing-status" role="status"><Anchor size={15}/><span>{state.contact?'Shallows · Steer away from shore':state.moored?'Moored at '+state.moored.name:state.approachPort?'Harbor approach · Slow between the buoys':course?'On course for '+course.name:'Free sailing'}</span><small>{stamps.length===5?'Grand Line charted':stamps.length+'/5 harbor stamps'}</small></div>}
 {state.started&&!entry&&<NavigatorGuide/>}
 <div className="course-panel"><div className="port-selector"><span className="port-icon"><Flag size={18}/></span><div><small>{course?'COURSE SET':near?'IN PORT':'DESTINATION'}</small><strong aria-live="polite">{course?.name||near?.name||port.name}</strong><span className="port-subject">{(course||near||port).tag}</span></div>{!course&&!near&&<div className="cycle"><button aria-label="Previous destination" onClick={()=>setSelected(i=>(i+4)%5)}><ArrowLeft/></button><button aria-label="Next destination" onClick={()=>setSelected(i=>(i+1)%5)}><ArrowRight/></button></div>}</div>
 <button className="course-action" onClick={()=>near?read(near):course?helm.cancel():sail(port)}>{near?(near===bottle?'Read message':'Go ashore'):course?'Take the helm':'Plot course'} {near?<Anchor size={15}/>:<Navigation size={15}/>}</button></div>
 <div ref={chartRef} onKeyDown={e=>{if(e.key==='Escape'&&map){setMap(false);chartRef.current.querySelector('.map-toggle')?.focus()}}} className={'mapbox '+(map?'expanded':'')}><button className="map-toggle" aria-label={`Log Pose and sea chart. ${readings[0].port.name}: ${describeBearing(readings[0])}`} onClick={()=>setMap(v=>!v)} aria-expanded={map}><LogPose readings={readings}/><span className="pose-label"><strong>Log Pose</strong><span>{readings[0].port.name}</span></span><small>{map?'−':'+'}</small></button>{map&&<><BearingList readings={readings}/><p className="chart-hint">Choose a port to sail there.</p><Chart large ship={position} active={course} onSail={sail}/></>}</div>
 <div className="touch"><HelmButton control="a" label="Turn left" helm={helm}><ArrowLeft/></HelmButton><HelmButton control="w" label="Sail forward" helm={helm}><ArrowUp/></HelmButton><HelmButton control="d" label="Turn right" helm={helm}><ArrowRight/></HelmButton><HelmButton control=" " label="Brake" helm={helm}><Anchor/></HelmButton><HelmButton control="s" label="Reverse" helm={helm}><ArrowDown/></HelmButton></div>
 </main><footer><span><Waves size={17}/> GRAND LINE</span><span className="desktop-help"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> sail <i/><kbd>Space</kbd> brake <i/> Drag to orbit</span><span><Navigation size={13}/> {Math.round((position.a*180/Math.PI+360)%360)}° <i/> {Math.abs(position.v).toFixed(1)} kn</span></footer>
 {focus&&<HarborStory port={focus} index={exhibit} onSelect={setExhibit} onLeave={close}/>}
 {entry&&!focus&&<Logbook stamps={stamps} entry={entry} close={close} helm={helm} onRead={read} onSail={sail} visited={visited} unavailable={failed}/>}</div>}{contactDialog}</>
}









