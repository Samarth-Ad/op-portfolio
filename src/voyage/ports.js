import {portfolioProjects} from './projectDetails.js';

const [automl, coldChain, ultrasound] = portfolioProjects;

function projectExhibit(project) {
  const [primaryLink] = project.links;
  return '<h3>' + project.title + '</h3>'
    + '<p>' + project.summary + '</p>'
    + '<p>' + project.features[0] + ' ' + project.features[1] + '</p>'
    + '<p><strong>Stack:</strong> ' + project.stack.join(' · ') + '</p>'
    + '<a href="' + primaryLink.href + '">' + primaryLink.label + '</a>';
}

const [automlSource] = automl.links;
const automlExhibits = '<h3>' + automl.title + '</h3>'
  + '<p>' + automl.summary + '</p>'
  + '<p>With Kinnshuk Bhaduri, Ojas Godambe and Sarvesh Rakte at VESIT, under the guidance of Amit Singh.</p>'
  + '<h3>What the prototype checks</h3>'
  + automl.features.map(feature => '<p>' + feature + '</p>').join('')
  + '<p><strong>Stack:</strong> ' + automl.stack.join(' · ') + '</p>'
  + '<h3>Seven mismatches in running pipelines</h3>'
  + '<p>' + automl.result + ' The experiment covered six datasets, three prompt conditions, three models and five random seeds.</p>'
  + '<a href="' + automlSource.href + '">' + automlSource.label + '</a>';

export const stops=[
 {name:'Water Seven',x:-13.5,z:41,kind:'water',markerHeight:21,landing:10.8,footprint:[16.3,8.8],tag:'Engineering projects',html:projectExhibit(coldChain)+projectExhibit(ultrasound)},
 {name:'Dressrosa',x:26,z:22,kind:'rose',markerHeight:16.8,landing:10.1,footprint:[13.9,8.9],tag:'Experience',html:'<h3>Velorithm · Backend Developer Intern</h3><p>June–September 2026. I built production Go microservices with PostgreSQL, SQLC and Redis. I split the order-management domain into separate services and implemented a four-state checkout flow in PostgreSQL. My GitHub Actions pipeline built Docker images for arm64 and amd64 and rolled back deployments when a container failed its health check.</p>'},
 {name:'Zunesha',x:85,z:60,kind:'elephant',markerHeight:40,landing:14.5,footprint:[25.8,11.5],tag:'Education & toolkit',html:'<h3>VESIT, Mumbai</h3><p>I’m pursuing a B.E. in Artificial Intelligence and Data Science with a minor in Cybersecurity, expected May 2027. My SGPA through semester five was 8.5.</p><h3>On my workbench</h3><p>Go, Python, FastAPI, PostgreSQL, SQLC, Redis, Docker, GitHub Actions and TensorFlow/Keras.</p><a href="https://linkedin.com/in/samarth-adsare-564a6229b">Connect on LinkedIn</a>'},
 {name:'Thriller Bark',x:32,z:-43,kind:'bark',harborSide:-1,markerHeight:27,landing:14.0,footprint:[38,12.7],tag:'B.E. major project',html:automlExhibits}
];
stops.push({name:'Whole Cake Island',x:-32,z:-32,kind:'cake',harborSide:-1,markerHeight:25,landing:15.1,footprint:[26.5,13.6],tag:'Extracurricular Activities',html:'<h3>IEEE-VESIT · Junior Technical Head</h3><p>June 2025–April 2026. I mentored junior coordinators and helped plan the technical council’s workshop curriculum. At our MongoDB workshop, I gave live demos of indexing and aggregation for more than 60 participants.</p><h3>IEEE-VESIT · SE Coordinator</h3><p>September 2024–March 2025. I supported council workshops and taught CNNs and transfer learning at Machine Minds, a two-day workshop with over 50 participants each day.</p><h3>Machine Minds 2.0</h3><p>I built an ultrasound classification pipeline and taught the feature extraction, pseudo-labeling and CNN training steps in a two-day hands-on workshop.</p>'});
