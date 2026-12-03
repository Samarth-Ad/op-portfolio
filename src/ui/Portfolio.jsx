import React,{useEffect,useRef} from 'react';
import {ArrowUpRight,ShipWheel,Navigation} from 'lucide-react';
import {stops} from '../voyage/ports';
import {exhibitsFor} from '../voyage/exhibits';
const majorProject=exhibitsFor(stops.find(port=>port.kind==='bark'));
const github='https://github.com/Samarth-Ad',linkedin='https://linkedin.com/in/samarth-adsare-564a6229b';
export default function Portfolio({available,returning}){
 const heading=useRef();
 useEffect(()=>{document.title='Samarth Adsare · Backend & data engineering';heading.current.focus({preventScroll:true});return()=>{document.title='Sunny Seas · Samarth Adsare'}},[]);
 return <div className="portfolio-page">
 <header className="portfolio-bar"><span><ShipWheel aria-hidden="true"/> Sunny Seas.</span>{available&&<a href="#voyage"><Navigation size={16}/>{returning?'Back to voyage':'Explore the sea'}</a>}</header>
 <main className="portfolio-main"><header className="portfolio-intro"><div><p>Backend &amp; data engineering</p><h1 tabIndex="-1" ref={heading}>Samarth Adsare.</h1></div><div className="profile-links"><a href={linkedin}>Contact on LinkedIn <ArrowUpRight/></a><a href={github}>GitHub <ArrowUpRight/></a></div></header>
 <section className="project-section"><h2>Projects</h2><div className="work-projects">
 <article className="major-project"><p className="work-tech">B.E. major project · VESIT</p><h3>{majorProject[0].title}</h3><div className="project-intro" dangerouslySetInnerHTML={{__html:majorProject[0].html}}/><details><summary>Approach and results</summary>{majorProject.slice(1).map(item=><section key={item.title}><h4>{item.title}</h4><div dangerouslySetInnerHTML={{__html:item.html.split('<a ')[0]}}/></section>)}</details><div><a href="https://github.com/Major-Proj-AutoML">Team source repositories <ArrowUpRight/></a></div></article>
 <article><p className="work-tech">SQL Server · Qdrant · MCP</p><h3>Cold Chain Logistics Assistant</h3><p>I built four tools that combine queries over 32,065 temperature and GPS readings with retrieval of operating procedures.</p><div><a href="https://ccl-samarth-demo.centralindia.cloudapp.azure.com/">Live demo <ArrowUpRight/></a><a href="https://github.com/Samarth-Ad/cold-chain-logistics">Source code <ArrowUpRight/></a></div></article>
 <article><p className="work-tech">VGG16 · K-Means · CNN</p><h3>Fetal Brain Ultrasound Classification</h3><p>I combined feature extraction, pseudo-labeling and a custom neural network to classify ultrasound images into three groups.</p><div><a href="https://huggingface.co/spaces/JetoDo/FetalBrainModel">Try the model <ArrowUpRight/></a></div></article>
 </div></section>
 {[[1,'Experience'],[2,'Education & toolkit'],[4,'Teaching']].map(([i,title])=><section className="resume-section" key={title}><h2>{title}</h2><div dangerouslySetInnerHTML={{__html:stops[i].html}}/></section>)}
 </main></div>;
}
