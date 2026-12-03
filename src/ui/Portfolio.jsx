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
 <main className="portfolio-main"><header className="portfolio-intro"><div><p>Backend &amp; data engineering</p><h1 tabIndex="-1" ref={heading}>Samarth Adsare.</h1><p className="profile-about">I build backend services and data tools. At Velorithm, I worked on how orders move from checkout to payment. In my machine-learning projects, I investigate how models produce and explain their results.</p></div><div className="profile-links"><a className="resume-download" href="/Samarth-Adsare-Resume.pdf" download>Download résumé (PDF)</a><a href="mailto:samarthad950@gmail.com">samarthad950@gmail.com</a><a href={linkedin}>LinkedIn <ArrowUpRight/></a><a href={github}>GitHub <ArrowUpRight/></a></div></header>
 <section className="project-section"><h2>Projects</h2><div className="work-projects">
 <article className="major-project"><p className="work-tech">B.E. major project · VESIT</p><h3>{majorProject[0].title}</h3><div className="project-intro" dangerouslySetInnerHTML={{__html:majorProject[0].html}}/><details><summary>Approach and results</summary>{majorProject.slice(1).map(item=><section key={item.title}><h4>{item.title}</h4><div dangerouslySetInnerHTML={{__html:item.html.split('<a ')[0]}}/></section>)}</details><div><a href="https://github.com/Major-Proj-AutoML">Team source repositories <ArrowUpRight/></a></div></article>
 <article><p className="work-tech">SQL Server · Qdrant · MCP</p><h3>Cold Chain Logistics Assistant</h3><p>I built four tools that combine queries over 32,065 temperature and GPS readings with retrieval of operating procedures.</p><details><summary>How the assistant works</summary><p>Operators can ask which shipments crossed a temperature threshold or passed near a location. I replaced free-form SQL generation with four typed MCP tools and parameterized queries against a read-only view. A custom embedding adapter retrieves relevant operating procedures from Qdrant.</p><p className="workflow">Question → telemetry queries and procedure retrieval → Streamlit answer</p><p>I deployed the services on an Azure Linux VM with Docker Compose. The repository includes the setup instructions.</p></details><div><a href="https://github.com/Samarth-Ad/cold-chain-logistics">Source code <ArrowUpRight/></a></div></article>
 <article><p className="work-tech">VGG16 · K-Means · CNN</p><h3>Fetal Brain Ultrasound Classification</h3><p>I combined feature extraction, pseudo-labeling and a custom neural network to classify ultrasound images into three groups.</p><details><summary>How the classifier works</summary><p>I enhanced ultrasound contrast with CLAHE, clustered VGG16 image features to create training labels, and addressed class imbalance by oversampling. I trained a three-block CNN and demonstrated the process at a two-day IEEE-VESIT workshop.</p><p className="workflow">Ultrasound → image features → cluster labels → CNN predictions</p><p>The three output groups reflect those training labels.</p></details><div><a href="https://huggingface.co/spaces/JetoDo/FetalBrainModel">Try the model <ArrowUpRight/></a></div></article>
 </div></section>
 {[[1,'Experience'],[2,'Education & toolkit'],[4,'Teaching']].map(([i,title])=><section className="resume-section" key={title}><h2>{title}</h2><div dangerouslySetInnerHTML={{__html:stops[i].html}}/></section>)}
 <section className="resume-section"><h2>Technical skills</h2><dl className="skills-grid">{Object.entries({
   Languages:'Go, Python, JavaScript, TypeScript',
   'Frameworks and libraries':'FastAPI, Flask, TensorFlow/Keras, scikit-learn, OpenCV',
   'Databases and retrieval':'PostgreSQL, SQL Server, MongoDB, Redis, Qdrant',
   'Developer tools':'Git, GitHub Actions, Docker Buildx, SQLC',
   'Cloud and platforms':'Azure Linux VMs, AWS SES, Oracle Cloud Infrastructure, Hugging Face Spaces',
   'Engineering concepts':'REST APIs, transactions, state machines, schema migrations, CI/CD'
 }).map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>
 <section className="resume-section"><h2>Certifications</h2><ul className="credentials"><li>NVIDIA · Fundamentals of Deep Learning (August 2025)</li><li>NVIDIA · Applications of AI for Predictive Maintenance (April 2026)</li><li>Oracle · Database Programming with SQL (January 2026)</li><li>Oracle · Database Design (January 2026)</li></ul></section>
 </main></div>;
}
