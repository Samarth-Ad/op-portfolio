const tau=2*Math.PI;
const slate=['#697083','#555c70','#707487'], iron='#464655', bone='#d6c6ac', lead='#474055';
const sheer=x=>3.05+1.32*(Math.abs(x)/19)**2;
const outline=[[-25.2,-.35],[-18.4,-3.65],[-11.7,-7.15],[-5.4,-8.50],[-2.5,-8.8],[2.5,-8.8],[8.45,-8.12],[14.1,-6.45],[18.25,-3.92],[19.45,-2.31],[19.5,2.24],[17.86,3.92],[13.5,6.53],[7.0,8.04],[-.35,8.55],[-8.25,7.77],[-15.34,5.25],[-19.60,2.52]];
function vessel(t){
 const {poly,rod,cyl,block}=t;
 for(let i=0;i<outline.length;i++){
  const a=outline[i],b=outline[(i+1)%outline.length],p=(v,r,h)=>[v[0]*r,h,v[1]*r],top=v=>sheer(v[0]);
  const belts=[[.84,-.6,.93,.44,'#49414a'],[.93,.44,.97,1.0,'#76594f'],[.97,1,1,1.56,'#815e51'],[1,1.56,1.012,1.72,'#ae8b75'],[1.012,1.72,1,2.17,'#684c47']];
  for(const [r,h,rr,hh,c] of belts)poly(c,p(a,r,h),p(b,r,h),p(b,rr,hh),p(a,rr,hh));
  poly('#806052',p(a,1,2.17),p(b,1,2.17),p(b,1,top(b)),p(a,1,top(a)));
  poly('#635c64',[0,3.12,0],p(a,1,top(a)),p(b,1,top(b)));
  if(i===4)continue;
  const len=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(len/.97);
  const rim=(u,h,scale=1)=>{const x=a[0]+(b[0]-a[0])*u,z=a[1]+(b[1]-a[1])*u;return [x*scale,sheer(x)+h,z*scale]};
  for(let j=0;j<n;j++){const u=j/n,v=(j+1)/n;
   poly(slate[(i+j)%3],rim(u,0),rim(v,0),rim(v,1.38),rim(u,1.38));
   poly('#8c8b99',rim(u,1.38),rim(v,1.38),rim(v,1.38,.965),rim(u,1.38,.965));
   const w=u+(v-u)*.53;
   poly('#737689',rim(u,1.38),rim(w,1.38),rim(w,1.84),rim(u,1.84));
   poly('#797786',rim(u,1.84),rim(w,1.84),rim(w,1.84,.965),rim(u,1.84,.965));
  }
  if(i%2===0){const [x,z]=a;cyl(x,top(a)-.12,z,.64,2.17,.61,9,slate);cyl(x,top(a)+2.02,z,.76,.27,.74,9,'#93909e');}
 }
 // Wale timbers run into the rising beakhead; ribs break up the long broadside.
 for(let i=0;i<outline.length;i++){
  const a=outline[i],b=outline[(i+1)%outline.length];
  if(i===4)continue;
  const point=(p,h,r)=>[p[0]*r,h,p[1]*r];
  for(const fraction of [.76,.93]){
   rod(point(a,sheer(a[0])*fraction,1.007),point(b,sheer(b[0])*fraction,1.007),.075,'#b49479',.075,6);
  }
  if(i%2===0)rod(point(a,.43,.93),point(a,sheer(a[0])-.23,1.014),.11,'#5b4340',.15,6);
 }
 // Raked stem and the layered galleries of the transom anchor the two distinct ends.
 rod([-23.4,2.5,0],[-26.85,8.1,0],.42,'#75574c',.14);
 rod([-24.5,5.38,0],[-29.4,8.87,.12],.21,'#836456',.06);
 for(let i=0;i<3;i++)block(17.4+i*.23,4.1+i*.64,.05,1.3-i*.17,.65,3.7-i*.35,i%2?'#706273':'#65566b');
 for(let j=-3;j<=3;j++)block(19.17,5.04,j*.8,.045,.47,.21,'#343447');
}
function gate({poly,block,rod,orb}){
 const z=-8.88;
 block(0,.24,z,2.68,4.65,.12,'#302634');
 for(const s of [-1,1]){
  const lip=[[0,5.38],[1.13,5.78],[2.43,4.93],[3.02,3.75],[2.93,2.06],[2.43,.78],[1.77,.45]];
  for(let i=0;i<lip.length-1;i++){const [x,y]=lip[i],[xx,yy]=lip[i+1];rod([s*x,y,z-.28],[s*xx,yy,z-.28],.40,'#9c5964',.32,8);}
  rod([s*2.55,4.87,z],[s*3.12,6.89,z+.2],.51,'#948492',.045);
  poly('#b67976',[s*.52,5.63,z-.42],[s*2.12,6.27,z-.25],[s*1.73,5.50,z-.45]);
  poly('#e7a978',[s*.83,5.68,z-.45],[s*1.78,5.93,z-.44],[s*1.46,5.55,z-.49]);
  for(let i=0;i<3;i++){
   const x=s*(.36+i*.72),y=5.28+(i===1?.22:0);
   rod([x,y,z-.4],[x*.94,y-(i===2?1.44:.73),z-.45],.24,bone,.012,5);
   rod([x,.77,z-.44],[x*.96,1.22+(i%2)*.27,z-.45],.18,bone,.01,5);
  }
 }
 block(0,.37,-10.05,1.14,.24,1.65,'#826556');
 for(const s of [-1,1])for(const zz of [-9.24,-11.39])rod([s*1.09,-.18,zz],[s*1.09,1.0,zz],.13,'#594949');
}
function cathedral(t){
 const {poly,cyl,block,rod}=t;
 function lancet(x,y,z,w,h){
  const shape=(r,hh,zz)=>[[x-r,y,zz],[x+r,y,zz],[x+r,y+hh*.58,zz],[x+r*.60,y+hh*.84,zz],[x,y+hh,zz],[x-r*.60,y+hh*.84,zz],[x-r,y+hh*.58,zz]];
  poly('#98909f',...shape(w,h,z));poly('#323344',...shape(w*.74,h*.87,z-.025));block(x,y,z-.037,.025,h*.73,.022,'#777284');
 }
 function spire(x,y,z,r,h){
  cyl(x,y,z,r,h,r*.89,8,slate);cyl(x,y+h-.31,z,r*1.15,.36,r*1.14,8,'#898596');
  cyl(x,y+h,z,r*1.29,h*.66,.065,8,[lead,'#524659','#63526b']);rod([x,y+h*1.65,z],[x,y+h*1.65+.69,z],.068,iron,.014);
  lancet(x,y+h*.45,z-r*.98,r*.27,h*.42);
 }
 block(0,3.12,1.82,3.58,4.50,2.33,slate);
 for(const s of [-1,1]){
  poly('#57475e',[s*3.75,7.60,-.72],[s*3.75,7.60,4.35],[0,10.26,4.35],[0,10.26,-.72]);
  poly('#858090',[0,7.6,-.72],[s*3.75,7.6,-.72],[0,10.26,-.72]);
  block(s*4.22,3.1,2.16,1.32,3.31,1.65,slate);spire(s*4.96,3.12,2.86,.87,4.89);
  spire(s*2.77,3.12,-.73,.77,5.57+(s===1?.45:0));
  for(let j=0;j<3;j++)rod([s*3.94,3.16,.27+j*1.53],[s*3.53,6.42,.27+j*1.53],.23,'#777482',.16,5);
 }
 for(const side of [-1,1]){
  for(let j=0;j<3;j++){
   const x=side*(3.42+j*.86),y=6.13-j*.39,z=.36;
   rod([x,y,z],[x+side*.84,y-.98,z-.31],.18,'#898295',.20,6);
   block(x+side*.84,3.15,z-.31,.18,y-3.86,.21,slate);
  }
  block(side*4.85,3.17,3.94,1.64,3.68,1.25,slate);
  for(let j=-1;j<=1;j++)lancet(side*4.85+j*.65,4.21,2.66,.22,1.83);
  spire(side*6.10,3.20,4.63,.57,4.04);
 }
 for(let i=-1;i<=1;i++)lancet(i*.92,4.12,-.79,.40,2.42);
 rod([0,8.12,-.74],[0,8.12,-.83],.75,'#a59bad',.75,16);
 rod([0,8.12,-.83],[0,8.12,-.85],.59,'#bc8c8d',.59,16);
 for(let k=0;k<8;k++){const a=k*tau/8;rod([0,8.12,-.88],[.59*Math.cos(a),8.12+.59*Math.sin(a),-.88],.054,'#ae8e92');}
 spire(.45,6.22,1.72,1.51,6.30);spire(-1.62,6.72,3.14,.71,4.83);
 rod([.47,9.8,1.7],[.47,19.65,1.7],.23,'#5f484a',.10);
 rod([-3.17,16.56,1.7],[4.11,16.56,1.7],.14,'#634f52',.11);
 for(let i=0;i<8;i++){
  const x=-2.98+i*.852,dy=[1.66,2.08,1.58,2.60,1.70,2.22,1.35,1.87][i];
  poly(i%2?'#725c75':'#816981',[x,16.5,1.7],[x+.86,16.5,1.7],[x+.73,16.5-dy,1.39],[x+.16,16.79-dy,1.38]);
 }
 poly('#9c677a',[.47,19.5,1.7],[2.99,19.10,1.66],[2.28,18.82,1.63],[2.85,18.53,1.61],[.47,18.82,1.7]);
}
function chain(t,start,end){
 const n=23;
 const at=u=>start.map((v,i)=>v+(end[i]-v)*u-(i===1?2.5*Math.sin(Math.PI*u):0));
 for(let k=0;k<n;k++){
  const a=at(k/n),b=at((k+1)/n),d=b.map((v,i)=>v-a[i]),l=Math.hypot(...d),v=d.map(x=>x/l);
  const cross=[-v[2],0,v[0]],len=Math.hypot(...cross),u=cross.map(x=>x/len);
  const w=k%2?u:[u[2]*v[1],u[0]*v[2]-u[2]*v[0],-u[0]*v[1]];
  const circle=(j,r)=>a.map((x,i)=>x+.5*d[i]+.62*d[i]*Math.cos(j*tau/8)*r+.25*w[i]*Math.sin(j*tau/8)*r);
  for(let j=0;j<8;j++)t.poly(k%2?'#51495e':'#aca4b3',circle(j,1),circle(j+1,1),circle(j+1,.51),circle(j,.51));
 }
}
function grounds(t){
 const {poly,rod,block,cyl}=t;let seed=891;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(let k=0;k<148;k++){
  const x=(rand()-.5)*29,z=(rand()-.5)*12.6;
  if((Math.abs(x)<5.8&&z> -2.1)||(Math.abs(x)<2.1&&z<0)||(x>6.5&&z< -2.6)||Math.hypot(x/16,z/7.3)>1)continue;
  const h=1.15+rand()*2.85,y=sheer(x)+.10,dx=(rand()-.5)*.8,dz=(rand()-.5)*.6,col=k%3?'#493f48':'#60505b';
  const root=[x,y,z],joint=[x+dx,y+h*.54,z+dz],top=[x+dx*.45,y+h,z+dz+.2];
  rod(root,joint,.17,col,.11,5);rod(joint,top,.12,col,.024,5);
  for(let j=0;j<4;j++){const a=j*2.4+k,tip=[joint[0]+Math.cos(a)*h*.30,joint[1]+h*.23,joint[2]+Math.sin(a)*h*.30];
   rod(joint,tip,.082,col,.049,5);rod(tip,[tip[0]+Math.cos(a+.8)*.34,tip[1]+h*.31,tip[2]+.1],.052,col,.009,5);}
 }
 for(let j=0;j<20;j++){const x=7.25+(j%5)*.83,z=-5.61+Math.floor(j/5)*.85,y=sheer(x)+.13;
  block(x,y,z,.20,.48,.09,'#878493');cyl(x,y+.47,z,.20,.18,.10,6,'#9894a0',.48);
  if(j%4===0)block(x,y+.34,z,.31,.10,.105,'#9992a0');}
 for(let s of [-1,1]){
  for(let j=0;j<4;j++)block(s*(2.7+j*1.08),3.25,-2.65,.51,.5+(j%3)*.26,.21,slate);
  cyl(s*2.04,3.15,-2.75,.48,1.62,.42,8,slate);
 }
 poly('#485667',[-6.7,3.41,-3.05],[5.3,3.41,-3.05],[6.4,3.41,-4.25],[-5.9,3.41,-4.65]);
 for(let j=0;j<13;j++)block(0,3.41+.22*Math.sin(j*Math.PI/12),-5.05+j*.22,.65,.12,.113,'#93909b');
 for(let i=0;i<10;i++)block(0,1.13+i*.23,-8.05+i*.31,.76,.21,.18,'#8d8390');
 for(const s of [-1,1])for(let j=0;j<6;j++)rod([s*.77,3.48,-5.02+j*.44],[s*.77,4.04,-5.02+j*.44],.033,iron,.014,5);
}
export function buildThrillerBark(t){
 vessel(t);gate(t);grounds(t);cathedral(t);
 for(const x of [-13.7,13.1])for(const z of [-5.48,5.34]){
  t.cyl(x,sheer(x),z,.64,2.74,.53,8,slate);
  chain(t,[x,sheer(x)+2.7,z],[.47,15.43,1.7]);
 }
}



