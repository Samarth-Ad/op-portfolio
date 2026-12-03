const tau=Math.PI*2;
const skin=['#879a9c','#899c9d','#8da1a0','#869a9b'],ivory='#ece0bb';
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
const unit=a=>a.map(v=>v/(Math.hypot(...a)||1));
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
// Elliptical cross-sections stay perpendicular to the curve through each joint.
function sweep(t,sections,n,colors){
 const rings=sections.map(([x,y,z,w,d],i)=>{
  const prev=sections[Math.max(0,i-1)],next=sections[Math.min(sections.length-1,i+1)];
  const axis=unit(sub(next.slice(0,3),prev.slice(0,3))),u=unit(cross(axis,Math.abs(axis[2])>.86?[0,1,0]:[0,0,1])),v=cross(axis,u);
  return Array.from({length:n},(_,k)=>[x,y,z].map((a,j)=>a+w*u[j]*Math.cos(k*tau/n)+d*v[j]*Math.sin(k*tau/n)));
 });
 for(let i=1;i<rings.length;i++)for(let k=0;k<n;k++){const b=(k+1)%n;t.poly(colors[k%colors.length],rings[i-1][k],rings[i-1][b],rings[i][b],rings[i][k]);}
 t.poly(colors[0],...rings[0]);t.poly(colors[0],...rings.at(-1));
}
function elephant(t){
 // Longitudinal sections unite the forehead, neck, shoulder, belly and hindquarters.
 const profile=[[-13.6,17.2,1.12,1.05],[-13.08,17.9,2.78,2.14],[-12.18,18.34,3.13,2.74],[-10.96,18.51,3.18,2.96],[-9.6,18.10,3.03,3.07],[-8.5,17.86,3.40,3.5],[-6.9,17.93,4.12,4.14],[-4.6,17.86,4.43,4.64],[-1.35,17.54,4.46,4.84],[2.22,17.49,4.44,4.81],[5.55,17.70,4.26,4.62],[8.35,17.83,3.92,4.25],[10.40,17.84,3.26,3.58],[11.63,17.78,2.36,2.57],[12.09,17.85,.83,1.02]];
 sweep(t,profile.map(([x,y,h,w])=>[x,y,0,h,w]),24,skin);
 for(const side of [-1,1])for(const front of [true,false]){
  const x=front?-6.50:7.50,z=side*(front?2.65:2.85),shift=side*.50;
  const leg=[[x,17.22,z,2.60,2.01],[x+(front?-.20:.41),15.20,z,2.03,1.78],[x+(front?-.08:1.02),12.40,z+side*.25,1.62,1.50],[x+(front?.27:1.37),9.31,z+side*.43,1.38,1.30],[x+(front?.15:1.10),8.36,z+side*.46,1.48,1.36],[x+(front?-.18:.43)+shift,5.51,z+side*.61,1.10,1.16],[x+(front?-.62:.15)+shift,2.62,z+side*.77,1.04,1.04],[x+(front?-.87:.02)+shift,.55,z+side*.90,1.19,1.17],[x+(front?-1.06:-.16)+shift,-.75,z+side*.94,1.36,1.22]];
  sweep(t,leg,16,skin);
  const foot=leg.at(-1);
  for(let j=0;j<3;j++){const a=(j-1)*.54;t.orb(foot[0]-1.07*Math.cos(a),.14,foot[2]+1.08*Math.sin(a),.24,.20,.27,'#b1b4a6',7);}
  // Broken white water arcs leave the deep water visible between all four feet.
  for(let j=0;j<17;j++){
   const a=j*tau/17+.24*side,b=a+.24,r=1.56+.23*Math.sin(a*3);
   const p=(ang,rr)=>[foot[0]+rr*Math.cos(ang),.19+.03*Math.sin(3*ang),foot[2]+rr*.76*Math.sin(ang)];
   t.poly(j%3?'#d8ece2':'#a7d8cc',p(a,r),p(b,r+.05),p(b,r+.20),p(a,r+.16));
  }
 }
 const trunk=[[-12.85,17.89,0,1.65,1.60],[-13.44,17.13,-.04,1.55,1.52],[-13.88,16.17,-.10,1.42,1.39],[-14.42,14.60,-.29,1.22,1.21],[-14.96,12.24,-.67,1.03,1.07],[-15.16,9.37,-.94,.88,.90],[-14.99,6.61,-.93,.72,.77],[-15.28,4.32,-.81,.58,.62],[-16.10,3.15,-.69,.48,.50],[-17.16,3.32,-.76,.39,.40],[-17.76,4.08,-.82,.29,.31],[-17.72,4.78,-.88,.19,.22]];
 sweep(t,trunk,18,skin);
 for(const s of [-1,1]){
  sweep(t,[[-12.28,16.41,s*1.81,.51,.53],[-13.57,15.87,s*2.08,.49,.49],[-15.03,15.49,s*2.63,.39,.37],[-16.33,15.65,s*3.06,.26,.25],[-17.42,16.33,s*3.29,.14,.13],[-18.08,17.18,s*3.31,.018,.020]],14,[ivory,'#eee2c1']);
  // Folded fan: the hanging lobe tapers behind the jaw and away from the neck.
  const boundary=[[-11.45,19.58,2.46],[-10.46,20.26,2.75],[-9.28,20.16,3.48],[-8.39,19.43,3.96],[-8.03,18.27,4.17],[-8.28,16.63,4.04],[-8.70,15.42,3.78],[-9.33,14.82,3.51],[-10.03,15.18,3.28],[-10.79,16.13,2.99],[-11.33,17.41,2.66]];
  const outer=boundary.map(([x,y,z])=>[x,y,z*s]),mid=boundary.map(([x,y,z])=>[(x-10.21)*.5,(y+18.23)*.5,s*(z+4.02)*.50]);
  for(let i=0;i<outer.length;i++){const j=(i+1)%outer.length,c=['#899b9b','#899c9b','#829597'][i%3];t.poly(c,outer[i],outer[j],mid[j],mid[i]);t.poly('#85999a',mid[i],mid[j],[-10.21,18.23,s*4.11]);}
  t.orb(-12.36,18.55,s*2.70,.41,.23,.15,'#64777d',12);t.orb(-12.46,18.53,s*2.81,.16,.16,.075,'#414c51',10);t.orb(-12.50,18.58,s*2.87,.052,.047,.021,'#e7d8b4',7);
  sweep(t,[[-12.94,18.79,s*2.52,.06,.07],[-12.41,18.91,s*2.73,.14,.12],[-11.81,18.88,s*2.83,.05,.06]],7,['#849295']);
 }
 sweep(t,[[11.27,18.52,.35,.37,.35],[12.40,16.55,.49,.24,.25],[12.68,13.24,.58,.16,.17],[12.81,10.49,.86,.14,.15],[13.34,8.86,1.06,.12,.13]],10,skin);
 t.orb(13.37,8.61,1.09,.32,.59,.31,'#626e70',8);
}
function pavilion(t,x,y,z,w,d,h,levels){
 const {block,poly,rod}=t;
 for(let l=0;l<levels;l++){
  const floor=y+l*h*.86,ww=w*(1-.19*l),dd=d*(1-.16*l),base=floor+h*.69;
  block(x,floor,z,ww*.82,h*.70,dd*.81,'#ddc89f');
  for(const s of [-1,1])for(const q of [-1,1])block(x+s*ww*.78,floor,z+q*dd*.78,.068,h*.73,.065,'#855e45');
  for(let j=-1;j<=1;j++)block(x+j*ww*.45,floor+.13,z-dd*.82,.085,h*.39,.02,'#756d5c');
  const ring=(r,yy)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([s,q])=>[x+s*ww*r,yy,z+q*dd*r]);
  const outer=ring(1.16,base+.16),inner=ring(.46,base+.58);
  for(let j=0;j<4;j++){const k=(j+1)%4;const dip=outer[j].map((v,i)=>(v+outer[k][i])*.5-(i===1?.22:0));
   poly('#4f7876',outer[j],dip,inner[j]);poly('#4a706f',dip,inner[k],inner[j]);poly('#567d79',dip,outer[k],inner[k]);
   rod(outer[j],dip,.065,'#a78864',.065,6);rod(dip,outer[k],.065,'#a78864',.065,6);}
  block(x,base+.56,z,ww*.46,.11,dd*.46,'#46716e');
 }
}
function mokomo(t){
 const {poly,block,rod,orb}=t;
 const edge=[[-6.6,-1.48],[-5.40,-2.99],[-2.15,-3.54],[1.80,-3.67],[5.95,-3.12],[8.46,-2.12],[9.37,-.45],[8.55,1.86],[5.91,2.96],[2.29,3.37],[-1.8,3.42],[-5.35,2.64],[-6.85,1.13]];
 const deck=22.10;
 for(let i=0;i<edge.length;i++){const a=edge[i],b=edge[(i+1)%edge.length],p=(v,y,r)=>[1+(v[0]-1)*r,y,v[1]*r];
  const skirt=(v,j)=>p(v,20.48+.49*Math.cos(j*2.32),1.02+.055*Math.sin(j*1.93));
  const mid=(v,j)=>p(v,21.52+.24*Math.sin(j*1.4),1.025);
  const j=(i+1)%edge.length;
  poly(i%2?'#94a399':'#8d9e94',skirt(a,i),skirt(b,j),mid(b,j),mid(a,i));
  poly(i%3?'#94a488':'#8f9f82',mid(a,i),mid(b,j),p(b,deck,1),p(a,deck,1));
  poly('#93ab77',[1,deck,0],p(a,deck,1),p(b,deck,1));
  for(let k=0;k<4;k++){
   const u=(k+.38)/4,v=[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
   const q=p(v,21.56+.30*Math.sin(i*2.2+k),1.035);
   orb(...q,.64,.33+.22*((i+k)%3),.55,['#819676','#94a584','#879c7c'][(i+k)%3],8);
  }
  if(i>0&&i<6){rod(p(a,deck+.43,.96),p(b,deck+.43,.96),.066,'#ac8658');rod(p(a,deck,.96),p(a,deck+.65,.96),.077,'#937047');}
 }
 t.cyl(1.75,deck,.72,1.94,.42,1.82,10,'#8d9677',.76);
 pavilion(t,1.75,deck+.42,.72,1.68,1.13,1.83,3);
 pavilion(t,-3.29,deck,.57,1.10,.71,1.12,2);
 for(const [x,z,w] of [[-4.95,-1.18,.65],[-3.12,-1.49,.59],[-1.48,-1.63,.65],[.11,-1.62,.57],[3.56,-1.68,.63],[5.17,-1.72,.62],[6.60,-1.28,.58],[5.31,.79,.70],[-.56,2.05,.62]])pavilion(t,x,deck,z,w,.54,.96,1);
 for(const x of [-1.03,.17])block(x,deck,-2.65,.091,1.52,.085,'#ac614a');
 block(-.43,deck+1.27,-2.65,.85,.095,.11,'#b46a4e');block(-.43,deck+1.57,-2.65,.91,.12,.14,'#65594a');
 for(let i=0;i<32;i++){const a=i*2.39996,r=Math.sqrt((i+.3)/32),x=1.27+7.25*r*Math.cos(a),z=2.86*r*Math.sin(a);
  if(Math.abs(z)<1.73&&x>-5.66&&x<6.82)continue;
  const h=1.05+(i%4)*.33;rod([x,deck,z],[x+.13,deck+h,z],.16,'#8c7255',.10);
  for(let j=0;j<3;j++)orb(x+.41*Math.cos(j*2.1),deck+h+.26*j,z+.38*Math.sin(j*2.1),.69,.54,.65,['#628f73','#749d76','#84a978'][i%3],8);
 }
}
export function buildZunesha(t){elephant(t);mokomo(t);}


