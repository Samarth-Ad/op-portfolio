'use strict';
// Island-local coordinates are in metres, with Y up and the landing facing -Z.
function islandTools(origin) {
  const X=origin.x,Z=origin.z;
  const pt=p=>[p[0]+X,p[1],p[2]+Z];
  const poly=(color,...points)=>face(color,...points.map(pt));
  const palette=c=>Array.isArray(c)?c:[c,c,c];
  const cyl=(x,y,z,r,h,r2,n,c,deep=1)=>ring(x+X,y,z+Z,r,h,r2,n,palette(c),deep);
  const block=(x,y,z,w,h,d,c)=>box(x+X,y,z+Z,w,h,d,palette(c));
  function orb(x,y,z,w,h,d,c,n=12){
    const colors=palette(c),p=(u,v)=>[x+w*Math.cos(u)*Math.cos(v),y+h*Math.sin(v),z+d*Math.sin(u)*Math.cos(v)];
    for(let j=0;j<7;j++)for(let k=0;k<n;k++){const a=k*TAU/n,b=(k+1)*TAU/n,v=j*Math.PI/7-Math.PI/2,t=(j+1)*Math.PI/7-Math.PI/2;poly(colors[k%colors.length],p(a,v),p(b,v),p(b,t),p(a,t))}
  }
  function rod(a,b,r,c,r2=r,n=7){
    const delta=b.map((v,i)=>v-a[i]),len=Math.hypot(...delta),unit=delta.map(v=>v/len);
    const cross=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]];
    const raw=cross(unit,Math.abs(unit[1])>.8?[1,0,0]:[0,1,0]),u=raw.map(v=>v/Math.hypot(...raw)),v=cross(unit,u);
    const rim=(p,k,r)=>p.map((x,i)=>x+r*(u[i]*Math.cos(k*TAU/n)+v[i]*Math.sin(k*TAU/n)));
    for(let k=0;k<n;k++)poly(c,rim(a,k,r),rim(a,k+1,r),rim(b,k+1,r2),rim(b,k,r2));poly(c,...Array.from({length:n},(_,i)=>rim(b,i,r2)));
  }
  function cottage(x,y,z,size,wall,roof){
    block(x,y,z,size,size*1.8,size*.78,wall);
    for(const sign of [-1,1]){const v=sign*size*1.13;poly(roof,[x+v,y+size*1.72,z-size*.90],[x+v,y+size*1.72,z+size*.90],[x,y+size*2.53,z+size*.90],[x,y+size*2.53,z-size*.90]);poly(wall,[x+sign*size,y+size*1.79,z-size*.78],[x,y+size*2.5,z-size*.78],[x,y+size*1.79,z-size*.78])}
    for(const side of [-1,1])block(x+side*size*.49,y+size*.78,z-size*.8,size*.16,size*.5,.028,'#466879');
    block(x,y,z-size*.8,size*.17,size*.52,.03,'#855846');
  }
  function pier(){block(0,.36,-5.65,.66,.19,1.28,'#c39666');for(const x of [-.59,.59])for(const z of [-4.6,-6.6])cyl(x,-.15,z,.1,1,.09,6,'#855e42')}
  return {poly,cyl,block,orb,rod,cottage,pier};
}
function waterSeven(s){
  const {cyl,block,cottage,rod,poly,pier}=islandTools(s);
  // Stacked masonry terraces, sluices and the dry-dock crane.
  for(const [y,r,h] of [[0,5.95,.92],[.92,4.7,1.35],[2.27,3.32,1.38],[3.65,1.87,1.15]]){
    cyl(0,y,0,r,h,r*.97,28,['#d6b993','#d1ac88','#d9c49e'],.80);cyl(0,y+h-.12,0,r*1.015,.14,r*1.015,28,'#f2d6a6',.8);
    for(let k=0;k<9;k++){let a=k*TAU/9;const x=r*.77*Math.cos(a),z=r*.59*Math.sin(a);if(z<0&&Math.abs(x)<1.3)continue;cottage(x,y+h,z,.40+(k%2)*.10,['#e6bc88','#cd926f','#edce99'][k%3],['#bd6653','#76a29b','#c17b55'][k%3])}
  }
  for(const x of [-.85,.85])for(const [y,z,h] of [[.12,-4.7,.83],[.97,-3.75,1.29],[2.28,-2.64,1.37],[3.66,-1.48,1.13]]){
    block(x,y,z,.30,h,.055,'#79d9dc');block(x-.15,y,z-.058,.035,h,.014,'#bde9e1');block(x,y-.04,z-.17,.41,.09,.27,'#a4e5da')
  }
  cyl(0,4.78,.05,1.06,.35,.89,16,'#d4a46f');cyl(0,5.13,.05,.84,1.32,.72,12,'#e9cba0');cyl(0,6.45,.05,.97,.84,.10,12,'#84b5b1');
  rod([-4.4,.9,-1.9],[-4.4,3.4,-1.9],.11,'#8b694a');rod([-4.4,3.3,-1.9],[-5.8,3.3,-2.9],.10,'#916f4f');rod([-5.75,3.29,-2.88],[-5.75,1.4,-2.88],.024,'#4e6261');
  for(const x of [-2.8,2.8]){block(x,1.02,-3.08,1.12,.18,.31,'#c38d62');for(const sign of [-1,1])block(x+sign*.88,.49,-3.08,.17,.6,.3,'#bb967a')}
  pier();
}
function thrillerBark(s){
  const {cyl,block,orb,rod,poly,pier}=islandTools(s);
  cyl(0,-.14,0,3.9,1.05,5.45,17,['#574b55','#67545c','#654754'],.81);cyl(0,.91,0,5.45,.34,5.5,17,'#897078',.81);cyl(0,1.25,0,5.29,.22,5.14,17,'#686378',.8);
  block(.3,1.47,.3,1.72,2.5,1.20,'#77717e');block(.3,3.85,.3,1.86,.27,1.3,'#575366');
  for(const [x,z,h,r] of [[-.35,.55,6.2,.9],[-1.65,-.8,3.2,.55],[2.05,-.7,3.65,.65],[1.9,1.35,4.25,.62]]){
    cyl(x,1.46,z,r,h,r*.90,9,['#88818e','#746b80']);cyl(x,1.46+h,z,r*1.38,h*.40,.025,9,['#514656','#68506a']);for(let i=0;i<3;i++)block(x,2.12+i*.84,z-r*.91,.13,.3,.06,'#e7bd76');
  }
  for(const [x,z] of [[-3,-1],[-3.8,.9],[3.5,.2],[2.95,-1.75]]){rod([x,1.35,z],[x-.16,3.4,z+.1],.17,'#544b51',.09);for(const side of [-1,1]){rod([x-.08,2.45,z],[x+side*.62,3.14,z],.095,'#544b51',.055);rod([x+side*.62,3.14,z],[x+side*.8,3.68,z+.18],.055,'#544b51',.014)}}
  for(let i=0;i<14;i++){const a=i*TAU/14;rod([5.3*Math.cos(a),1.23,4.18*Math.sin(a)],[5.49*Math.cos(a),2.03,4.3*Math.sin(a)],.16,'#645661',.02,5)}
  rod([-3.8,1.2,1.9],[-3.8,7.7,1.9],.085,'#655664');poly('#766077',[-3.8,7.55,1.9],[-1.7,7.21,1.9],[-2.2,6.93,1.9],[-3.8,6.65,1.9]);pier();
}
function wholeCake(s){
  const {cyl,orb,rod,pier}=islandTools(s);
  cyl(0,-.05,0,5.85,.68,5.65,28,'#e2ad78',.8);cyl(0,.63,0,5.68,.4,5.52,28,'#f6c9c0',.8);
  for(const [y,r,h] of [[1.01,3.72,1.62],[2.63,2.74,1.48],[4.11,1.65,1.28],[5.39,.86,.88]]){
    cyl(0,y,0,r,h,r,28,['#efb7ae','#e9a69f','#efb5a2'],.88);cyl(0,y+h*.44,0,r*1.008,.22,r*1.008,28,'#e68898',.88);cyl(0,y+h-.2,0,r*1.045,.23,r*1.04,28,'#fff0cf',.88);
    for(let i=0;i<14;i++){const a=i*TAU/14;orb(r*.98*Math.cos(a),y+h-.12,r*.86*Math.sin(a),.22,.19+(i%3)*.09,.21,'#ffebd2',7)}
    for(let i=0;i<7;i++){const a=i*TAU/7;orb(r*.79*Math.cos(a),y+h+.11,r*.69*Math.sin(a),.16,.21,.16,'#d95569',7)}
  }
  for(const [x,z,h] of [[-4,-.7,2.8],[4,.4,3.1],[2.85,-2.8,2.13],[-2.5,2.4,3.85]]){rod([x,1,z],[x,h,z],.095,'#f4deb4');orb(x,h+.43,z,.64,.68,.16,'#da8fbc');for(let k=0;k<18;k++){const a=k*.54,b=(k+1)*.54;rod([x+.046*k*Math.cos(a),h+.43+.046*k*Math.sin(a),z-.17],[x+.046*(k+1)*Math.cos(b),h+.43+.046*(k+1)*Math.sin(b),z-.17],.041,'#fff2d3',.041,5)}}
  orb(0,6.55,0,.36,.38,.35,'#d75161');pier();
}
function dressrosa(s){
  const {cyl,block,orb,rod,cottage,pier}=islandTools(s);
  cyl(0,-.10,0,5.95,.78,5.45,20,['#e3b57c','#d6ad79'],.81);cyl(0,.67,0,5.42,.45,5.04,20,'#9eaf64',.8);
  // The amphitheatre has two open arcades and a visible sand arena.
  const x=-.87,z=-.93;
  cyl(x,1.08,z,2.39,.22,2.46,26,'#ddb785',.75);cyl(x,1.29,z,1.86,.08,1.86,26,'#edd09c',.75);
  for(let k=0;k<20;k++){const a=k*TAU/20,b=(k+1)*TAU/20;const p=(t,h)=>[x+2.31*Math.cos(t),h,z+1.69*Math.sin(t)];rod(p(a,1.32),p(a,2.85),.14,'#d6ac7a');for(const h of [2.02,2.82]){rod(p(a,h),p(b,h),.16,'#edc993');rod(p(a,h-.21),p((a+b)/2,h-.045),.09,'#e1bb89');rod(p((a+b)/2,h-.045),p(b,h-.21),.09,'#e1bb89')}}
  for(let j=0;j<12;j++){const a=j*TAU/12;let xx=3.72*Math.cos(a),zz=2.75*Math.sin(a);if(zz<-1.0&&xx<1.5)continue;cottage(xx,1.12,zz,.52+(j%3)*.10,['#f1c588','#d99172','#e9c185','#dca0a6'][j%4],['#b96547','#c0794f','#6f9c9e'][j%3])}
  cyl(1.65,1.1,.8,.66,3.75,.61,8,'#ebc490');cyl(1.65,4.85,.8,.82,1.17,.04,8,'#ba704e');
  for(let j=0;j<34;j++){const a=j*2.39;let xx=4.38*Math.cos(a),zz=3.42*Math.sin(a);orb(xx,1.13,zz,.22,.23,.20,['#d87269','#efc567','#cc8495'][j%3],6)}pier();
}
function zunesha(s){
  const {orb,rod,cyl,cottage,block}=islandTools(s),hide='#829696',shadow='#758b8e';
  // Four tapered legs enter the sea independently. The settlement rests on the saddle.
  for(const x of [-1.68,1.68])for(const z of [-2.05,2.05]){rod([x,-1,z],[x*.86,5.12,z*.80],.72,shadow,1.01,12);for(let k=0;k<3;k++)orb(x+(k-1)*.27,.12,z-.55,.17,.15,.16,'#a0a49b',8)}
  orb(0,5.42,.35,2.82,2.35,4.18,hide,22);orb(0,5.55,-3.35,1.96,1.88,1.78,hide,18);
  for(const side of [-1,1]){orb(side*1.65,5.59,-2.84,.85,1.57,1.35,shadow,15);orb(side*1.26,5.9,-4.59,.24,.20,.22,'#e4d1a5');orb(side*1.29,5.9,-4.73,.115,.13,.10,'#3f5054');rod([side*.95,4.93,-4.38],[side*1.05,4.54,-5.25],.23,'#dfd3b2',.15);rod([side*1.05,4.54,-5.25],[side*1.10,4.85,-5.92],.15,'#e5dabc',.025)}
  const trunk=[[0,5.24,-4.51],[.02,4.26,-4.97],[.13,3.08,-5.18],[.32,2.1,-5.32],[.65,1.58,-5.72],[.9,1.86,-6.12]];
  for(let j=0;j<trunk.length-1;j++){rod(trunk[j],trunk[j+1],.64-j*.081,hide,.56-j*.081,12);orb(...trunk[j+1],.54-j*.073,.41-j*.04,.54-j*.073,hide,9)}
  cyl(0,7.45,.32,2.46,.39,2.4,16,'#aa9a74',1.25);cyl(0,7.82,.32,2.40,.23,2.32,16,'#8dad71',1.24);
  for(let k=0;k<10;k++){const a=k*TAU/10;cottage(1.57*Math.cos(a),8.06,.32+2.24*Math.sin(a),.31,['#dfc796','#deb997'][k%2],'#739693')}
  rod([0,8,.7],[0,10.8,.7],.36,'#947659',.19);for(let i=0;i<6;i++){const a=i*TAU/6;orb(.72*Math.cos(a),10.42+.33*(i%2),.7+.76*Math.sin(a),.87,.66,.87,'#63936a',9)}
}
const islandFactories={water:waterSeven,bark:thrillerBark,cake:wholeCake,rose:dressrosa,elephant:zunesha};

