const tau=Math.PI*2;
const stone=['#ac795c','#c49373','#b48369','#dab28a','#9c735d'];
const stucco=['#f3b7a4','#edca87','#a4c9c7','#efadae','#f4dbb5','#e9a283'];
const roofs=['#a95142','#c76749','#c47959','#ad5258'];
const cream='#ffe6b9',shadow='#57556a';

// Stacked, offset outlines keep the surf line, cliff breaks and summit independent.
function mesa({poly},x,z,rx,rz,layers,n,seed,clearArena=false){
 const rings=layers.map(([y,r,relief],j)=>Array.from({length:n},(_,i)=>{
  const a=i*tau/n,off=1+.11*Math.sin(3*a+seed)+.074*Math.cos(5*a-seed)+.052*Math.sin(7*a+seed);
  let px=x+rx*r*off*Math.cos(a)+.15*j,pz=z+rz*r*off*Math.sin(a);
  if(clearArena){
   const dx=px+4.65,dz=pz+2.18,d=Math.hypot(dx/4.55,dz/3.85);
   if(d<1){px=-4.65+dx/d;pz=-2.18+dz/d;}
  }
  return [px,y+relief*(.55*Math.sin(3*a+seed)+.45*Math.cos(5*a)),pz];
 }));
 for(let j=1;j<rings.length;j++)for(let i=0;i<n;i++){
  const k=(i+1)%n,a=rings[j-1],b=rings[j];
  poly(stone[(i+j)%5],a[i],a[k],b[k]);poly(stone[(i+2*j)%5],a[i],b[k],b[i]);
 }
 const cap=rings.at(-1);for(let i=0;i<n;i++)poly('#96aa6a',[x,layers.at(-1)[0],z],cap[i],cap[(i+1)%n]);
}
function arch({poly},x,y,z,w,h,color){
 const pts=[[x-w,y,z],[x+w,y,z]];
 for(let i=0;i<=8;i++){const a=i*Math.PI/8;pts.push([x+w*Math.cos(a),y+h-w+w*Math.sin(a),z]);}
 poly(color,...pts);
}
function townhouse(t,x,y,z,w,h,d,k){
 const {block,cyl,poly}=t,c=stucco[k%stucco.length],roof=roofs[k%4],f=z-d;
 block(x,y,z,w,h,d,c);block(x,y+h-.12,z,w+.055,.13,d+.045,cream);
 const top=y+h;
 if(k%4===0){
  block(x,top,z,w+.04,.12,d+.04,roof);
  cyl(x+.23*w,top+.1,z,.52*w,.33,.52*w,10,c);
  cyl(x+.23*w,top+.43,z,.59*w,.48,.07,10,roof);
 }else{
  const corners=[[x-w-.07,top,f-.07],[x+w+.07,top,f-.07],[x+w+.07,top,z+d+.07],[x-w-.07,top,z+d+.07]];
  const ridge=[[x-w*.65,top+.41,z],[x+w*.65,top+.41,z]];
  poly(roof,corners[0],corners[1],ridge[1],ridge[0]);poly(roof,corners[2],corners[3],ridge[0],ridge[1]);
  poly(roof,corners[1],corners[2],ridge[1]);poly(roof,corners[3],corners[0],ridge[0]);
  if(k%4===1)for(let i=0;i<6;i+=2){
   const p=(u,v)=>[x+(u-.5)*2*(w+.07)*(1-v*.36),top+.41*v+.011,f-.07+(d+.07)*v];
   for(let j=0;j<3;j++){const a=(i+j%2)/6,b=a+1/6;poly('#f6d3b1',p(a,j/3),p(b,j/3),p(b,(j+1)/3),p(a,(j+1)/3));}
  }
 }
 arch(t,x,y,f-.014,w*.25,.71,cream);arch(t,x,y,f-.023,w*.17,.60,shadow);
 for(const side of [-1,1]){
  const xx=x+side*w*.49;
  arch(t,xx,y+h*.52,f-.02,w*.21,h*.37,cream);arch(t,xx,y+h*.54,f-.032,w*.145,h*.29,shadow);
  cyl(xx,y+h*.48,f,.255,.08,.28,8,'#ddac89',.73);
  block(xx,y+h*.54,f-.16,.20,.09,.036,'#7e665d');
 }
}
function amphitheatre(t){
 const {cyl,poly,block}=t,x=-4.65,z=-2.18,y=1.21,r=3.92,n=24;
 const p=(a,h,rr)=>[x+rr*Math.cos(a),y+h,z+.83*rr*Math.sin(a)];
 cyl(x,y,z,r,.16,r,n,'#cf9b73',.83);cyl(x,y+.17,z,1.75,.035,1.75,n,'#efc38a',.83);
 for(let i=0;i<n;i++){
  const a=i*tau/n,b=(i+1)*tau/n;
  for(let j=0;j<8;j++){const rr=1.61+j*.267,h=.21+j*.314;
   poly('#e8ba8c',p(a,h,rr),p(b,h,rr),p(b,h,rr+.267),p(a,h,rr+.267));
   poly('#bf9278',p(a,h,rr+.267),p(b,h,rr+.267),p(b,h+.314,rr+.267),p(a,h+.314,rr+.267));}
  for(let j=0;j<3;j++){
   const base=.15+j*.91,rr=r+.045*j,top=base+.91;
   for(let k=0;k<8;k++){
    const u=k/8,v=(k+1)/8;
    const soffit=s=>base+.32+.45*Math.sqrt(Math.max(0,1-((s-.5)/.39)**2));
    const low=s=>s<=.125||s>=.875?base:soffit(s);
    const l=a+(b-a)*u,g=a+(b-a)*v;
    poly('#ebc398',p(l,low(u),rr),p(g,low(v),rr),p(g,top,rr),p(l,top,rr));
    poly('#ac7c61',p(l,low(u),rr),p(g,low(v),rr),p(g,low(v),rr-.23),p(l,low(u),rr-.23));
   }
   poly(cream,p(a,top,rr+.075),p(b,top,rr+.075),p(b,top+.09,rr+.075),p(a,top+.09,rr+.075));
   poly('#d6a87a',p(a,top+.09,rr+.075),p(b,top+.09,rr+.075),p(b,top+.09,rr-.34),p(a,top+.09,rr-.34));
  }
 }
 for(const side of [-1,1])block(x+side*.7,y,z-3.02,.22,1.58,.3,'#e1ae85');
 block(x,y+1.5,z-3.1,.98,.22,.29,cream);
}
function palace(t){
 const {cyl,block,orb,rod}=t,x=.75,z=1.65,y=8.08;
 block(x,y,z,1.55,1.62,1.02,'#f5dab2');block(x,y+1.52,z,1.67,.2,1.11,cream);
 for(let j=-2;j<=2;j++)arch(t,x+j*.52,y+.3,z-1.031,.18,.85,shadow);
 for(const [dx,dz,r,h] of [[0,.14,.87,1.98],[-1.46,-.82,.37,1.59],[1.46,-.82,.37,1.59],[-1.38,.85,.40,1.91],[1.38,.85,.40,1.91]]){
  const base=y+(dx===0?1.6:0);
  cyl(x+dx,base,z+dz,r,h,r,12,'#f6dfbc');if(dx===0)for(let i=0;i<12;i++){const a=i*tau/12;
   const p=(u,v,rr)=>[x+dx+rr*Math.cos(a+u),base+v,z+dz+rr*Math.sin(a+u)];
   t.poly('#a68472',p(-.14,.3,r*1.015),p(.14,.3,r*1.015),p(.14,1.33,r*1.015),p(0,1.51,r*1.022),p(-.14,1.33,r*1.015));
  }
  cyl(x+dx,base+h-.13,z+dz,r*1.16,.19,r*1.16,12,cream);
  orb(x+dx,base+h+.12,z+dz,r*1.18,r*.79,r*1.18,dx===0?'#cb7789':'#8ea99b',12);
  rod([x+dx,base+h+.5*r,z+dz],[x+dx,base+h+1.5*r,z+dz],.065,'#e9bb62',.013);
 }
}
function palm({rod,poly},x,y,z,h){
 const tip=[x+.22,y+h,z];rod([x,y,z],tip,.10,'#a58357',.064);
 for(let k=0;k<7;k++){const a=k*tau/7,dx=Math.cos(a),dz=Math.sin(a);
  const left=[tip[0]+.42*dx-.15*dz,tip[1]+.20,tip[2]+.42*dz+.15*dx],right=[tip[0]+.42*dx+.15*dz,tip[1]+.20,tip[2]+.42*dz-.15*dx];
  poly(k%2?'#548958':'#689859',tip,left,[tip[0]+.98*dx,tip[1]-.21,tip[2]+.98*dz],right);}
}
export function buildDressrosa(t){
 const {cyl,block,poly,rod}=t;
 mesa(t,0,0,10.4,6.85,[[-.45,.92,.12],[.18,1,.22],[.79,.98,.32],[1.25,.91,.08]],27,.86);
 // Limestone crown: fluted rocky shoulders interrupt a sheer central escarpment.
 mesa(t,.3,1.48,3.95,2.65,[[1.12,1.08,.22],[2.7,1,.65],[3.38,.86,.44],[5.85,.72,.84],[6.9,.84,.57],[8.12,.66,.12]],18,1.51,true);
 for(let i=0;i<9;i++){
  const a=i*tau/9;const xx=.55+3.1*Math.cos(a),zz=1.62+1.96*Math.sin(a);
  if(Math.hypot((xx+4.65)/4.8,(zz+2.18)/4.06)<1)continue;
  mesa(t,xx,zz,.72,.65,[[2.2,1,.3],[4.8,.82,.4],[6.15,.94,.42],[7.12+.75*(i%3),.42,.28]],7,i*.9,true);
 }
 // A switchback procession climbs the exposed southeast escarpment between landings.
 const ascent=[[3.35,1.46,-1.14],[1.08,3.42,-1.26],[3.24,5.28,-.89],[1.18,7.03,-.60],[2.18,8.03,-.08]];
 for(let i=0;i<ascent.length-1;i++){
  const start=ascent[i],end=ascent[i+1],steps=13;
  for(let j=0;j<steps;j++){
   const u=j/steps,x=start[0]+(end[0]-start[0])*u,y=start[1]+(end[1]-start[1])*u,z=start[2]+(end[2]-start[2])*u;
   block(x,y-.19,z,.12,.19,.23,'#e2c299');
   block(x,y,z-.22,.12,.11,.045,'#edce9c');
  }
  block(end[0],end[1]-.19,end[2],.26,.19,.26,'#d8b68c');
 }
 // The palace precinct steps down from a central audience hall onto twin residential wings.
 palace(t);
 for(const side of [-1,1]){
  const x=.8+side*1.87,z=1.39;
  block(x,7.93,z,.78,1.53,.76,'#f4d7b2');
  block(x,9.42,z,.87,.17,.83,cream);
  for(let i=-1;i<=1;i++)arch(t,x+i*.43,8.32,z-.77,.13,.68,shadow);
  cyl(x,9.58,z,.60,.64,.58,12,'#efcda6');
  t.orb(x,10.23,z,.69,.48,.69,side===1?'#ab7188':'#89a899',12);
  rod([x,10.57,z],[x,11.10,z],.052,'#e5b65e',.017);
 }
 block(.8,8.04,2.37,1.88,2.44,.66,'#e9c5a7');
 block(.8,10.46,2.37,1.96,.16,.72,cream);
 for(const x of [-.98,2.59]){
  cyl(x,8.20,2.57,.41,3.63,.36,10,'#edd7b8');
  cyl(x,11.77,2.57,.47,.13,.49,10,cream);
  cyl(x,11.9,2.57,.48,.82,.06,10,'#af7085');
 }
 amphitheatre(t);
 // Three distinct street fronts enclose Acacia quay, the east plaza and north port.
 const streets=[[-7.1,1.15,4,1.17],[-7.55,3,4,1.27],[.13,-4.45,6,1.31],[1.08,-2.72,6,1.25],[4.85,.7,4,1.12],[-2.3,4.17,6,1.2],[-6.5,4.48,3,1.26],[1.74,-5.59,4,1.28],[6.36,-2.75,2,1.22],[-7.93,-3.55,2,1.1]];
 let k=0;for(const [x,z,count,step] of streets)for(let i=0;i<count;i++,k++){
  const w=.47+.08*(k%3),h=1.00+.27*(k%4);
  const hx=x+i*step,hz=z+.19*Math.sin(i*1.7);
  if(Math.hypot((hx+4.65)/(4.07+w),(hz+2.18)/3.89)>1)
   townhouse(t,hx,1.28,hz,w,h,.44+.065*(k%3),k);
 }
 // A stepped residential barrio climbs the eastern shoulder above the plaza.
 for(let row=0;row<2;row++){
  const z=.03+row*1.05,x=4.27-row*.69,y=1.55+row*.75;
  block(x,1.24,z,1.46,y-1.24,.56,'#cda57e');
  for(let i=0;i<3;i++)townhouse(t,x+(i-1)*.92,y,z,.43,1.03+.23*((i+row)%2),.36,16+i+row*3);
 }
 for(let i=0;i<5;i++){
  const x=-2.18+i*.92,z=-5.5;
  block(x,1.26,z,.42,.75,.32,stucco[(i+1)%6]);
  for(let j=0;j<4;j++)poly(j%2?'#fbdbad':'#ca7161',[x-.42+j*.21,2.01,z-.31],[x-.21+j*.21,2.01,z-.31],[x-.21+j*.21,1.85,z-.67],[x-.42+j*.21,1.85,z-.67]);
 }
 mesa(t,5.93,2.97,2.35,1.56,[[1.17,1,.15],[1.88,.88,.16],[2.33,.72,.12]],13,1.8);
 for(let j=0;j<55;j++){
  const a=j*2.39996,r=Math.sqrt((j+.3)/55);
  const x=6.17+1.38*r*Math.cos(a),z=2.97+.92*r*Math.sin(a),y=2.38;
  rod([x,y-.03,z],[x,y+.29,z],.019,'#65834a',.017,4);
  cyl(x,y+.27,z,.105,.045,.11,7,'#f5bd38');cyl(x,y+.312,z,.046,.014,.046,6,'#935939');
 }
 const px=3.53,pz=-.8;cyl(px,1.27,pz,1.16,.07,1.16,12,'#d6a880');
 cyl(px,1.35,pz,.57,.22,.68,12,cream);cyl(px,1.57,pz,.55,.024,.55,12,'#79bbad');
 cyl(px,1.59,pz,.08,.42,.16,8,'#d4aa80');cyl(px,2,pz,.30,.11,.35,10,cream);
 for(const [x,z] of [[-.6,-5],[1.65,-5.4],[5,-1],[6.7,-1],[7,1.6],[-7.4,2.1],[-8,-.45],[-2,3.4]])palm(t,x,1.28,z,1.55);
 block(0,.37,-6.95,.65,.20,1.26,'#b9865f');
 for(const s of [-1,1])for(const z of [-5.9,-7.97])cyl(s*.61,-.21,z,.09,1.13,.09,7,'#815e47');
 for(let j=0;j<6;j++)block(0,.52+j*.125,-6.27+j*.18,.65,.14,.14,'#d3ac82');
}




