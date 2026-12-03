import React,{useEffect,useRef} from 'react';
import {ArrowUpRight,ShipWheel,Navigation} from 'lucide-react';
import {stops} from '../voyage/ports';
import {portfolioProjects} from '../voyage/projectDetails.js';
import {resumeDownloadUrl,resumePreviewUrl} from '../config/resume';
const github='https://github.com/Samarth-Ad',linkedin='https://linkedin.com/in/samarth-adsare-564a6229b';
export default function Portfolio({available,returning,onContact,hash}){
 const heading=useRef();
 useEffect(()=>{document.title='Samarth Adsare · Backend & data engineering';heading.current.focus({preventScroll:true});return()=>{document.title='Sunny Seas · Samarth Adsare'}},[]);
 useEffect(()=>{
  const section=hash.startsWith('#portfolio/')&&document.getElementById(hash.slice('#portfolio/'.length));
  if(section){section.focus({preventScroll:true});section.scrollIntoView({block:'start'})}
 },[hash]);
 return <div className="portfolio-page">
 <header className="portfolio-bar"><span><ShipWheel aria-hidden="true"/> Sunny Seas</span><nav aria-label="Portfolio navigation"><button className="contact-link" onClick={onContact} aria-haspopup="dialog">Contact</button>{available&&<a href="#voyage"><Navigation size={16}/>{returning?'Back to voyage':'Explore the sea'}</a>}</nav></header>
 <main className="portfolio-main"><header className="portfolio-intro"><div><p>Backend &amp; data engineering</p><h1 tabIndex="-1" ref={heading}>Samarth Adsare</h1><p className="profile-about">I build backend services and data tools. At Velorithm, I worked on how orders move from checkout to payment. In my machine-learning projects, I investigate how models produce and explain their results.</p></div><div className="profile-links"><a className="resume-download" href={resumeDownloadUrl} download="Samarth-Adsare-Resume.pdf" target="_blank" rel="noopener noreferrer">Download resume (PDF)</a><a href={resumePreviewUrl} target="_blank" rel="noopener noreferrer">Preview resume <ArrowUpRight/></a><a href="mailto:samarthad950@gmail.com">samarthad950@gmail.com</a><a href={linkedin}>LinkedIn <ArrowUpRight/></a><a href={github}>GitHub <ArrowUpRight/></a></div></header>
 <nav className="portfolio-index" aria-label="Jump to section">{[['projects','Projects'],['experience','Experience'],['education','Education'],['activities','Activities'],['skills','Skills'],['certifications','Certifications']].map(([id,label])=><a key={id} href={'#portfolio/'+id} onClick={()=>{if(hash==='#portfolio/'+id){const section=document.getElementById(id);section.focus({preventScroll:true});section.scrollIntoView({block:'start'})}}}>{label}</a>)}</nav>
 <section className="project-section"><h2 id="projects" tabIndex="-1">Projects</h2><div className="work-projects">
 {portfolioProjects.map(project=><article key={project.id}><p className="work-tech">{project.stack.join(' · ')}</p><h3>{project.title}</h3><p>{project.summary}</p><details><summary>Implementation &amp; results</summary><ul>{project.features.map(feature=><li key={feature}>{feature}</li>)}</ul>{project.result&&<p>{project.result}</p>}</details><div>{project.links.map(link=><a href={link.href} key={link.href}>{link.label} <ArrowUpRight aria-hidden="true"/></a>)}</div></article>)}
 </div></section>
 {[[1,'Experience','experience'],[2,'Education & toolkit','education'],[4,'Extracurricular Activities','activities']].map(([i,title,id])=><section className="resume-section" key={title}><h2 id={id} tabIndex="-1">{title}</h2><div dangerouslySetInnerHTML={{__html:stops[i].html}}/></section>)}
 <section className="resume-section"><h2 id="skills" tabIndex="-1">Technical skills</h2><dl className="skills-grid">{Object.entries({
   Languages:'Go, Python, JavaScript, TypeScript',
   'Frameworks and libraries':'FastAPI, Flask, TensorFlow/Keras, scikit-learn, OpenCV',
   'Databases and retrieval':'PostgreSQL, SQL Server, MongoDB, Redis, Qdrant',
   'Developer tools':'Git, GitHub Actions, Docker Buildx, SQLC',
   'Cloud and platforms':'Azure Linux VMs, AWS SES, Oracle Cloud Infrastructure, Hugging Face Spaces',
   'Engineering concepts':'REST APIs, transactions, state machines, schema migrations, CI/CD'
 }).map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>
 <section className="resume-section">
  <h2 id="certifications" tabIndex="-1">Certifications</h2>
  <ul className="credentials">
   <li><a href="https://drive.google.com/file/d/1Iicsx3wnhi-JScm-K98UjT3ny3frzZbi/view?usp=sharing">AWS Academy Cloud Developer</a></li>
   <li><a href="https://learn.nvidia.com/certificates?id=99km76OfSeCEQ35CdtRVEQ">NVIDIA · Fundamentals of Deep Learning</a> (August 2025)</li>
   <li><a href="https://learn.nvidia.com/certificates?id=pH8P_KY4QC2Eh3R4DK3zxg">NVIDIA · Applications of AI for Predictive Maintenance</a> (April 2026)</li>
   <li><a href="https://drive.google.com/file/d/14jV4AELs3JN-K0w1YnGRPgHbPCAAn7mt/view?usp=drive_link">Oracle · Database Programming with SQL</a> (January 2026)</li>
   <li><a href="https://drive.google.com/file/d/1cc9DWMLZhY2lXV9rGOTcyr5slCTPaeRy/view?usp=sharing">Oracle · Database Design</a> (January 2026)</li>
  </ul>
 </section>

 </main></div>;
}
