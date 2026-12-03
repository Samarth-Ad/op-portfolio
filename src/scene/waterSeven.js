// Local +Z points inland from the arrival quay.
const tau=Math.PI*2;
export const cityScale=[1.23,.91,1.02];
export const falls=[
 {width:1.56,path:[[-1,15.05,2.2],[-1,15.00,.48],[-1,14.7,-.02],[-1,9.05,-.42],[-1.2,8.75,-1.05],[-2.15,8.74,-2.45],[-2.2,8.45,-2.82],[-2.2,4.38,-3.12],[-2,4.18,-3.66],[-1.8,4.16,-5.48],[-1.8,3.95,-5.82],[-1.8,.22,-6.18]]},
 {width:1.30,path:[[1.25,15.02,2.25],[1.43,14.93,.51],[1.63,14.62,.0],[1.7,9.05,-.36],[2.24,8.71,-.9],[3.48,8.70,-1.47],[3.62,8.42,-1.75],[3.68,3.12,-2.10],[4.0,2.90,-2.6],[5.72,2.88,-4.72],[5.84,2.52,-5.1],[5.90,.18,-5.61]]},
 {width:1.30,path:[[-1.7,14.9,2.32],[-2.68,14.82,1.83],[-2.98,14.50,1.50],[-3.08,8.72,1.24],[-3.7,8.38,.60],[-5.51,8.37,.05],[-5.83,8.08,-.37],[-5.95,2.31,-.82],[-6.4,2.08,-1.15],[-8.72,2.05,-2.1],[-8.99,1.84,-2.43],[-9.06,.18,-2.75]]}
];
export const inclinedCanals=[
 {width:1.28,path:[[-3.48,8.53,-.44],[-4.12,8.44,-1.08],[-5.54,6.12,-2.48],[-6.35,4.48,-3.36],[-7.38,2.4,-4.42],[-7.6,1.85,-4.88]]},
 {width:1.56,path:[[3.39,8.53,-.31],[3.95,8.43,-.84],[5.40,6.28,-2.11],[6.48,4.64,-3.19],[7.63,2.48,-4.54],[7.9,1.85,-4.91]]}
];
export function buildWaterSeven({block,poly,cyl,rod,orb}){
 const white='#e7dfc7',cream='#dad3bf',stone='#c4ceca',shadow='#698288',rail='#f1e7cf',roof=['#bd5c42','#b95b43','#cb7250','#ac563e','#ce8058'],walls=['#ded7c6','#e7d8b8','#d9c4a8','#c6d5ce','#d3dada','#e1ceb8'];
 let seed=732;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function slab(outline,y,h,wall=stone){const center=outline.reduce((p,q)=>[p[0]+q[0]/outline.length,p[1]+q[1]/outline.length],[0,0]);for(let i=0;i<outline.length;i++){const [a,b]=outline[i],[c,d]=outline[(i+1)%outline.length];poly(wall,[a,y,b],[c,y,d],[c,y+h,d],[a,y+h,b]);poly(white,[center[0],y+h,center[1]],[a,y+h,b],[c,y+h,d]);}}
 function arc(x,y,z,w,h,depth,angle=0){
  const tr=(u,v,d)=>[x+u*Math.cos(angle)+d*Math.sin(angle),y+v,z-u*Math.sin(angle)+d*Math.cos(angle)];
  for(let i=0;i<9;i++){const a=Math.PI*i/9,b=Math.PI*(i+1)/9;
   const rim=(t,k,d)=>tr(Math.cos(t)*(w+k),Math.sin(t)*(h+k),d);
   poly(rail,rim(a,0,0),rim(b,0,0),rim(b,.18,0),rim(a,.18,0));poly(cream,rim(a,0,0),rim(a,0,depth),rim(b,0,depth),rim(b,0,0));
   poly(i%2?white:cream,rim(a,.18,0),rim(b,.18,0),tr(Math.cos(b)*(w+.18),h+.28,0),tr(Math.cos(a)*(w+.18),h+.28,0));
  }
 }
 function bridge(x,y,z,span,d=.42){
  arc(x,y,z,span,.65,d*2);arc(x,y,z+d*2,span,.65,-d*2);
  block(x,y+.88,z+d,span+.23,.11,d+.04,white);
  for(const side of [0,d*2]){block(x,y+1.29,z+side,span+.18,.065,.07,rail);for(let i=-3;i<=3;i++)block(x+i*span/3.5,y+.97,z+side,.047,.34,.06,cream)}
 }
 function palazzo(x,y,z,w,d,h,a,wall,tiles,style){
  for(const canal of inclinedCanals){
    for(let n=1;n<canal.path.length;n++){const p=canal.path[n-1],q=canal.path[n],dx=q[0]-p[0],dz=q[2]-p[2],t=Math.max(0,Math.min(1,((x-p[0])*dx+(z-p[2])*dz)/(dx*dx+dz*dz))),elevation=p[1]+t*(q[1]-p[1]);
      if(Math.hypot(x-p[0]-t*dx,z-p[2]-t*dz)<canal.width*.42+Math.min(w,d)*.72&&y<elevation+.1&&y+h>elevation-.5)return;
    }
  }
  const ca=Math.cos(a),sa=Math.sin(a),at=(u,v,k)=>[x+u*ca+k*sa,y+v,z-u*sa+k*ca];
  function quad(c,...pts){poly(c,...pts.map(p=>at(...p)))}
  const e=.10;
  quad(wall,[-w,0,-d],[w,0,-d],[w,h,-d],[-w,h,-d]);quad(wall,[w,0,-d],[w,0,d],[w,h,d],[w,h,-d]);quad(wall,[-w,0,d],[-w,0,-d],[-w,h,-d],[-w,h,d]);quad(wall,[w,0,d],[-w,0,d],[-w,h,d],[w,h,d]);
  const peak=h+.52+style*.1, ridge=w*.56;
  quad(tiles,[-w-e,h,-d-e],[w+e,h,-d-e],[ridge,peak,0],[-ridge,peak,0]);quad(tiles,[w+e,h,d+e],[-w-e,h,d+e],[-ridge,peak,0],[ridge,peak,0]);quad(tiles,[w+e,h,-d-e],[w+e,h,d+e],[ridge,peak,0]);quad(tiles,[-w-e,h,d+e],[-w-e,h,-d-e],[-ridge,peak,0]);
  if(style===1){ // Barrel-tiled terraces and round gables among the pitched roofs.
    for(let j=0;j<9;j++){const t=j*Math.PI/9,u=(j+1)*Math.PI/9;
      const p=(angle,k)=>at(w*1.04*Math.cos(angle),h+.63*Math.sin(angle),k);
      poly(tiles,p(t,-d-.11),p(t,d+.11),p(u,d+.11),p(u,-d-.11));
      poly(tiles,p(t,-d-.11),p(u,-d-.11),at(0,h,-d-.11));}
  }
  const bays=w>.76?3:2, floors=h>1.95?3:2;
  for(const side of [-1,1]){const front=(d+.018)*side;
   for(let j=0;j<floors;j++){const base=.22+j*(h-.21)/floors;
    for(let i=0;i<bays;i++){const u=(i+.5)*2*w/bays-w,hw=Math.min(.145,w/bays*.49),v=base+.35;quad(shadow,[u-hw,base,front],[u+hw,base,front],[u+hw,v,front],[u,v+.10,front],[u-hw,v,front]);}
    quad(cream,[-w,base-.055,front],[w,base-.055,front],[w,base+.007,front],[-w,base+.007,front]);
   }
  }
  if(style===0&&w>.54){
    const lip=at(0,h*.53,-d-.08);block(lip[0],lip[1],lip[2],w*.62,.065,.16,rail);
    const top=at(0,h*.53+.23,-d-.22);block(top[0],top[1],top[2],w*.62,.037,.035,cream);
    for(let n=-2;n<=2;n++){const q=at(n*w*.26,h*.53-.01,-d-.22);rod(q,[q[0],q[1]+.23,q[2]],.023,white,.022,4)}
  }
  if(style===2){const c=at(w*.41,peak-.31,d*.25);block(c[0],c[1],c[2],.12,.62,.13,'#bc9277')}
 }
 function campanile(x,y,z,w,h,dome=false){
  block(x,y,z,w,h,w,cream);block(x,y+h-.31,z,w*1.17,.24,w*1.17,white);
  for(const side of [-1,1])for(const u of [-.40,.40])block(x+u*w,y+h-.96,z+side*(w+.012),w*.12,.54,.025,shadow);
  if(dome){cyl(x,y+h,z,w*1.35,.42,w*1.27,12,white);orb(x,y+h+.41,z,w*1.30,w*1.41,w*1.30,'#78a4a5',16)}
  else cyl(x,y+h,z,w*1.55,1.47,w*.09,4,'#ad6449');
  rod([x,y+h+1.1,z],[x,y+h+1.9,z],.044,'#9f8052',.015)
 }
 // Separate wharves leave open water between the lower neighborhoods.
 const districts=[
  {outline:[[-12,-2],[-10,-5.6],[-7,-7.1],[-3.4,-7.3],[-3,-4.2],[-5,-.5],[-8.9,1.2]],h:1.12},
  {outline:[[.2,-7.4],[3.1,-8.4],[7,-7.6],[9.1,-5.2],[7,-3.65],[2.4,-3.6]],h:1.18},
  {outline:[[7.5,-3.5],[10.6,-4.3],[12.2,-1.3],[10.7,2.45],[7.65,2.65]],h:1.58},
  {outline:[[-10,1.1],[-6.1,-.12],[-2.3,2.3],[-1.2,4.2],[-6,6.3],[-10.5,4.3]],h:2.18},
  {outline:[[.2,1.0],[5,-.4],[8.55,2.5],[7.0,5.45],[2.7,6.55],[-.1,4.0]],h:2.72}
 ];
 for(const [i,q] of districts.entries()){slab(q.outline,-.33,q.h+.33,i%2?cream:stone);slab(q.outline,q.h,.14,white)}
 // Hillside districts rise asymmetrically behind the split shipyard harbor.
 slab([[-7.8,.25],[-6.3,-3.5],[-3.15,-4.82],[.15,-3.42],[1,1.15],[-2.6,4.85],[-6.45,3.65]],.05,4.10,stone);
 slab([[-1.5,.33],[1.8,-3.21],[5.72,-2.82],[7.78,-.42],[7.03,2.97],[3.64,5.5],[.95,4.82]],.1,4.65,cream);
 slab([[-6.34,.65],[-4.73,-1.5],[-1.5,-2.55],[1.54,-1.9],[4.2,-.65],[5.05,2.67],[2.39,5.03],[-2.15,5.3],[-5.33,3.55]],3.8,4.62,'#d8dacf');
 const rows=[
 [-8.86,1.28,-3.25,4,1.51,.18],[-6.56,1.28,-5.90,4,1.48,-.12],[2.27,1.32,-6.57,4,1.55,.08],
 [8.61,1.72,-2.27,2,1.40,.61],[-8.43,2.32,2.06,4,1.42,-.20],[2.3,2.86,4.94,4,1.43,-.1],
 [-5.94,4.15,-2.13,3,1.44,.16],[-5.25,4.15,-3.45,3,1.38,.17],[1.52,4.75,-2.15,4,1.35,.04],
 [-4.30,8.42,-.88,3,1.26,.12],[.62,8.42,-.95,3,1.24,-.06],[-3.89,8.42,2.55,6,1.29,.03]
 ];
 for(const [sx,y,sz,count,gap,a] of rows)for(let i=0;i<count;i++){const x=sx+i*gap,z=sz+Math.sin(a)*i*gap;if(falls.some(f=>f.path.some(v=>Math.abs(v[0]-x)<.62&&Math.abs(v[2]-z)<.66&&Math.abs(v[1]-y)<.85)))continue;palazzo(x,y,z,.54+rand()*.17,.44+rand()*.21,1.20+rand()*1.28,a+(rand()-.5)*.13,walls[Math.floor(rand()*walls.length)],roof[Math.floor(rand()*roof.length)],i%3)}
 // The monumental civic reservoir dominates the roofscape, with a flared basin and a turquoise crown.
 const cx=-.8,cz=2.22;
 cyl(cx,8.41,cz,2.52,.48,2.36,20,white,.87);cyl(cx,8.88,cz,2.22,4.24,1.95,20,['#d6dad3','#e4e0d2','#d9ded9'],.86);
 for(let i=0;i<18;i++){const a=i*tau/18,x=cx+2.14*Math.cos(a),z=cz+1.86*Math.sin(a);cyl(x,8.91,z,.13,4.28,.12,6,white);cyl(x,12.94,z,.22,.22,.25,7,rail)}
 cyl(cx,13.10,cz,2.03,1.11,3.16,24,['#d8e1da','#cbd9d4'],.84);cyl(cx,14.19,cz,3.18,.41,3.24,28,white,.84);cyl(cx,14.58,cz,3.23,.46,3.03,28,'#b4ced0',.84);cyl(cx,15.00,cz,2.96,.08,2.96,28,'#67c3c6',.84);
 cyl(cx,15.08,cz,.96,.75,.85,14,rail);orb(cx,15.82,cz,.97,.88,.97,'#75a9ac',16);rod([cx,16.52,cz],[cx,17.53,cz],.105,'#a67d3e',.018);
 // Two raised fountain dishes and a needle complete the city's unmistakable open skyline.
 cyl(cx,16.30,cz,.72,1.35,.42,18,white);cyl(cx,17.64,cz,.43,.59,1.88,22,cream,.90);cyl(cx,18.22,cz,1.9,.21,1.89,24,white,.90);cyl(cx,18.43,cz,1.80,.035,1.8,24,'#76c9da',.90);
 cyl(cx,18.45,cz,.52,1.15,.29,16,rail);cyl(cx,19.60,cz,.28,.40,1.01,20,cream);cyl(cx,19.98,cz,1.01,.13,1.04,20,white);cyl(cx,20.1,cz,.36,.40,.24,12,cream);cyl(cx,20.5,cz,.24,1.0,.022,12,'#83a2aa');
 // Lower seawall runs in a shallow crescent. Its arched portals are cut through the masonry.
 for(const [gx,gz,num,angle] of [[-7.6,-5.15,1,-.25],[-2.85,-7.05,2,-.08],[3.1,-6.92,3,.12],[7.9,-5.32,4,.27]]){
   const c=Math.cos(angle),s=Math.sin(angle),q=(u,v,k)=>[gx+u*c+k*s,v,gz-u*s+k*c];
   for(const side of [-1,1]){const p=q(side*1.64,0,.05);block(p[0],0,p[2],.55,3.55,.53,'#c5d2d4');const edge=q(side*2.10,0,-.47);cyl(edge[0],.03,edge[2],.14,3.66,.12,8,rail);}
   arc(gx,2.24,gz-.48,1.05,1.05,1.01,angle);
   const back=q(0,0,.69);block(back[0],.1,back[2],1.12,3.14,.06,'#334f63');
   const panel=q(-1.65,0,-.505);block(panel[0],1.78,panel[2],.42,1.13,.055,'#8ca6ac');
   const segs=[[-.15,.39,.15,.39],[.15,.39,.15,.0],[.15,.0,.15,-.39],[-.15,-.39,.15,-.39],[-.15,.0,-.15,-.39],[-.15,.39,-.15,.0],[-.15,0,.15,0]];
   for(const j of [[1,2],[0,1,6,4,3],[0,1,6,2,3],[5,6,1,2]][num-1]){const [x1,y1,x2,y2]=segs[j];rod([panel[0]+x1,2.32+y1,panel[2]-.066],[panel[0]+x2,2.32+y2,panel[2]-.066],.045,'#244654',.045,5);}
 }
 for(const side of [-1,1])for(let i=0;i<7;i++){const x=side*(9.6+(i%4)*1.12),z=-1.56+Math.floor(i/4)*1.64+.3*Math.sin(i);
   block(x,-.25,z,.71,.89,.83,stone);palazzo(x,.64,z,.60,.61,1.27+.34*(i%3),side*.12,walls[i%6],roof[i%5],i%3);
 }
 campanile(-5.7,4.15,.9,.54,4.24);campanile(5.35,4.76,.03,.64,4.98,true);campanile(8.53,1.71,.3,.44,3.8);campanile(-8.85,1.28,-2,.48,3.10,true);
 // Small street blocks crowd the flanks of the upper cascade without filling the canals.
 for(const [x,y,z] of [[-4.8,8.42,.58],[-3.5,8.42,1.05],[2.72,8.42,.75],[3.86,8.42,1.21],[-5.87,4.15,1.34],[-4.41,4.15,1.69],[5.3,4.75,1.47],[6.56,4.75,.65],[-8.55,1.28,-4.49],[-7.21,1.28,-4.54],[2.84,1.32,-5.35],[4.24,1.32,-5.56]]){
  palazzo(x,y,z,.59,.53,1.6+rand()*1.04,.12*rand(),walls[Math.floor(rand()*6)],roof[Math.floor(rand()*5)],1);
 }
 // A residential slope climbs between the broad spillways. Its retaining galleries carry entire streets.
 const lanes=[
  [-5.55,2.12,-4.72,3,1.05],[-.79,2.20,-5.21,4,1.12],
  [-5.25,5.56,-2.98,3,1.09],[-.91,5.65,-3.15,4,1.05],
  [-4.72,6.96,-2.21,2,1.0],[-.86,7.0,-2.13,3,1.00]
 ];
 for(const [sx,y,sz,n,gap] of lanes){const center=sx+(n-1)*gap*.5;
   block(center,y-.42,sz+.21,n*gap*.52,.42,.61,'#c3caca');
   block(center,y-.10,sz+.13,n*gap*.54,.10,.70,white);
   for(let i=0;i<n;i++){const xx=sx+i*gap;palazzo(xx,y,sz,.49+rand()*.095,.48,1.20+rand()*.95,.06*(i%3-1),walls[(i+Math.floor(y))%6],roof[(i+Math.floor(y))%5],i%3)}
 }
 for(const [xx,yy,zz,ww,hh] of [[-3.2,4.18,-4.2,.69,3.12],[.75,4.46,-4.04,.60,2.91],[4.73,3.2,-3.85,.68,3.52],[-8.1,1.21,-4.88,.48,2.51],[1.1,8.42,1.95,.45,2.55]]){
  palazzo(xx,yy,zz,ww,.56,hh,.04,white,roof[1],0);orb(xx,yy+hh+.24,zz,ww*.83,.63,.54,'#b9664f',12);
 }
 // A continuous arched civic hall fronts the floodgates, echoing the reference waterfront.
 for(let i=0;i<9;i++){const x=-1.47+i*.37;arc(x,.46,-8.05,.135,.43,.25);block(x-.166,.21,-7.95,.044,.70,.16,white)}
 block(0,1.17,-7.86,1.77,.16,.38,rail);poly(cream,[-.78,1.3,-8.27],[0,1.78,-8.27],[.78,1.3,-8.27]);
 for(const canal of inclinedCanals){
   for(let i=1;i<canal.path.length;i++){const p=canal.path[i-1],q=canal.path[i],dx=q[0]-p[0],dz=q[2]-p[2],l=Math.hypot(dx,dz);
     for(const side of [-1,1]){const ex=side*dz/l*canal.width*.55,ez=-side*dx/l*canal.width*.55;
       const a=[p[0]+ex,p[1]+.04,p[2]+ez],b=[q[0]+ex,q[1]+.04,q[2]+ez];
       rod(a,b,.105,rail,.105,5);poly(cream,a,b,[b[0],b[1]-.47,b[2]],[a[0],a[1]-.47,a[2]]);
     }
   }
   const [x,y,z]=canal.path[3];bridge(x,y+.16,z-.16,1.00,.19);
 }
 // Three arched crossings span the wet gaps between buildings.
 bridge(-1.50,.65,-6.15,1.68);bridge(3.06,2.15,-3.48,1.22);bridge(-6.7,2.15,-.72,1.24);
 for(let j=0;j<9;j++){const x=-7.9+j*1.5;arc(x,1.45,-4.06,.51,.59,.39);block(x-.62,1.10,-3.84,.13,1.0,.26,cream)}
 // Shipyard gantries, roofed sheds, piers, mooring piles, and flights of quay stairs.
 for(const x of [-9.70,8.40]){const z=x<0?-4.2:-4.65;rod([x,.62,z],[x,4.55,z],.12,'#866c51');rod([x,4.49,z],[x-1.6,4.49,z-.5],.10,'#8f7556');rod([x,3.17,z],[x-1.15,4.48,z-.36],.066,'#987954');rod([x-1.56,4.49,z-.49],[x-1.56,2.24,z-.49],.022,'#526568')}
 for(const [x,z,len] of [[0,-8.65,1.88],[-7.7,-7.68,1.28],[7,-7.04,1.08]]){block(x,.42,z,.72,.22,len,'#ab8762');for(const side of [-1,1])for(const end of [-1,1])cyl(x+side*.65,-.12,z+end*(len-.08),.11,1.02,.10,7,'#826a51')}
 for(let j=0;j<8;j++)block(1.12,1.09-j*.11,-7.39-j*.21,.60,.14,.16,white);
}




