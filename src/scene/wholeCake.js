const tau=Math.PI*2;
const icing='#fff1d1',choc='#805143',berry='#c15b79',mint='#8bc5ad';
const walls=['#f6b7bc','#f3d29a','#a8cfc2','#d4b5d2','#efad94'];
const caps=['#d97e94','#b88062','#82b8b0','#d499b2','#ac736c'];
function icingBank(t,border,top,fill){
 const ctr=border.reduce((a,p)=>[a[0]+p[0]/border.length,a[1]+p[1]/border.length],[0,0]);
 const point=(p,r,y)=>[ctr[0]+(p[0]-ctr[0])*r,y,ctr[1]+(p[1]-ctr[1])*r];
 for(let j=0;j<border.length;j++){
  const a=border[j],b=border[(j+1)%border.length];
  for(const [r,y,s,h,c] of [[.88,-.5,.99,.55,'#cd9b72'],[.99,.55,1,.92,'#ecba91'],[1,.92,1,.99,'#b97772'],[1,.99,.99,top-.13,'#e7b187'],[.99,top-.13,.985,top,fill]])
   t.poly(c,point(a,r,y),point(b,r,y),point(b,s,h),point(a,s,h));
  t.poly(fill,[ctr[0],top,ctr[1]],point(a,.985,top),point(b,.985,top));
 }
}
function lancet(t,x,y,z,r,h,c){
 const p=[[x-r,y,z],[x+r,y,z]];
 for(let j=0;j<=8;j++){const a=Math.PI*j/8;p.push([x+r*Math.cos(a),y+h-r+r*Math.sin(a),z]);}
 t.poly(c,...p);
}
function sweetShop(t,x,y,z,w,h,k){
 const {block,cyl,orb,poly}=t,wall=walls[k%5],roof=caps[k%5],d=w*.83,front=z-d;
 if(k%4===0){cyl(x,y,z,w,h,w,12,wall,.86);cyl(x,y+h,z,w*1.13,.20,w*1.1,12,icing,.86);orb(x,y+h+.13,z,w*1.06,w*.70,d,roof,10);}
 else{
  block(x,y,z,w,h,d,wall);block(x,y+h-.10,z,w+.05,.12,d+.055,icing);
  if(k%4===1){
   for(const s of [-1,1])poly(roof,[x+s*(w+.13),y+h,front-.09],[x+s*(w+.13),y+h,z+d+.09],[x,y+h+w*.79,z+d+.09],[x,y+h+w*.79,front-.09]);
   poly(wall,[x-w,y+h,front],[x,y+h+w*.80,front],[x+w,y+h,front]);
  }else if(k%4===2){cyl(x,y+h,z,w*1.14,.22,w*1.10,12,roof,.88);orb(x,y+h+.22,z,w*.90,.32,d*.88,icing,10);orb(x,y+h+.54,z,.19,.23,.19,berry,7);}
  else{block(x,y+h,z,w+.10,.21,d+.09,roof);block(x+w*.37,y+h+.2,z,.23,.58,.22,wall);cyl(x+w*.37,y+h+.78,z,.32,.49,.05,8,roof);}
 }
 lancet(t,x,y,front-.09,w*.29,h*.66,icing);lancet(t,x,y,front-.11,w*.21,h*.56,'#735a66');
 for(const s of [-1,1]){block(x+s*w*.64,y+h*.35,front-.035,w*.16,h*.30,.06,'#719b9d');block(x+s*w*.64,y+h*.33,front-.06,w*.20,.07,.09,icing);}
 for(let j=0;j<4;j++)poly(j%2?icing:roof,[x-w+j*w/2,y+h*.76,front-.09],[x-w+(j+1)*w/2,y+h*.76,front-.09],[x-w+(j+1)*w/2,y+h*.64,front-.39],[x-w+j*w/2,y+h*.64,front-.39]);
}
function chateau(t){
 const {cyl,orb,poly,rod,block}=t,x=3.12,z=2.16,y0=2.25;
 // Round galleries carry alternating cream cornices, recessed windows and piped icing.
 for(const [index,[y,r,h]] of [[y0,4.38,3.15],[5.40,3.48,2.96],[8.36,2.53,2.66],[11.02,1.51,2.07]].entries()){
  const depth=.81,n=32;
  cyl(x,y,z,r,h,r*.99,n,index%2?'#f0b2bb':'#f3c5ae',depth);
  cyl(x,y+.19,z,r*1.025,.18,r*1.03,n,'#cf8794',depth);
  cyl(x,y+h-.30,z,r*1.06,.31,r*1.08,n,icing,depth);
  for(let i=0;i<Math.max(10,24-index*4);i++){
   const a=tau*i/Math.max(10,24-index*4),ca=Math.cos(a),sa=Math.sin(a);
   const p=(u,v,rr)=>[x+rr*ca-u*sa,y+v,z+rr*depth*sa+u*depth*ca];
   const window=(w,b,h,rr,c)=>poly(c,p(-w,b,rr),p(w,b,rr),p(w,b+h*.66,rr),p(w*.65,b+h*.89,rr),p(0,b+h,rr),p(-w*.65,b+h*.89,rr),p(-w,b+h*.66,rr));
   window(.25,.62,h*.56,r*1.012,icing);window(.17,.67,h*.48,r*1.022,'#805f71');
   orb(x+r*ca,y+h-.28,z+r*depth*sa,.26,.27+.11*(i%3),.23,icing,7);
  }
  for(let i=0;i<12;i++){
   const a=i*tau/12;
   cyl(x+r*.94*Math.cos(a),y+h,z+r*.94*depth*Math.sin(a),.065,.34,.065,6,'#c49483');
   rod([x+r*.94*Math.cos(a),y+h+.33,z+r*.94*depth*Math.sin(a)],[x+r*.94*Math.cos(a+tau/12),y+h+.33,z+r*.94*depth*Math.sin(a+tau/12)],.049,'#b98283',.049,5);
  }
 }
 for(const [dx,dz,r,h] of [[-3.8,-1.2,.82,4.36],[3.81,-1.13,.86,4.72],[-3.37,1.53,.76,5.84],[3.26,1.50,.77,5.56],[0,.04,1.01,.88]]){
  const y=dx===0?13.09:y0;
  cyl(x+dx,y,z+dz,r,h,r*.90,12,'#e9b7bb');cyl(x+dx,y+h-.19,z+dz,r*1.14,.22,r*1.15,12,icing);orb(x+dx,y+h+.16,z+dz,r*1.07,r*.90,r*1.07,berry,12);
 }
 for(let i=0;i<7;i++){
  const a=i*tau/7,xx=x+1.12*Math.cos(a),zz=z+.88*Math.sin(a);
  cyl(xx,13.05,zz,.13,.86,.13,9,icing);
  for(let j=0;j<3;j++)cyl(xx,13.16+j*.22,zz,.136,.065,.136,9,'#d27c91');
  orb(xx,14.01,zz,.11,.20,.11,'#f4ab4e',7);
 }
 for(let j=0;j<4;j++)orb(x+.23*Math.cos(j*tau/4),14.64,z+.22*Math.sin(j*tau/4),.37,.46,.37,'#c44f6b',9);
 rod([x,14.91,z],[x+.26,15.59,z],.065,'#7b8661',.037,7);
 poly('#8eb18a',[x+.12,15.15,z],[x+.47,15.49,z],[x+.86,15.42,z],[x+.56,15.20,z]);
 for(let i=0;i<9;i++){
  const a=i*tau/9,r=i%2?2.11:3.01,y=i%2?11.01:8.36,xx=x+r*Math.cos(a),zz=z+.82*r*Math.sin(a);
  cyl(xx,y,zz,.12,1.04,.12,9,icing);for(let j=0;j<3;j++)cyl(xx,y+.19+j*.27,zz,.125,.07,.125,9,berry);
  orb(xx,y+1.20,zz,.10,.21,.10,'#f6af4c',7);
 }
 block(x,y0,z-3.33,1.03,2.27,.57,'#edb4ac');lancet(t,x,y0,z-3.92,.76,2.20,icing);lancet(t,x,y0,z-3.94,.59,1.95,'#855767');
 for(let j=0;j<9;j++)block(x,1.44+j*.098,z-5.68+j*.20,1.17-j*.025,.115,.14,'#ebc6af');
}
function homie(t,x,z,h,k,face){
 const {orb,rod,poly}=t,y=1.85,lean=.36*Math.sin(k),c=['#a57c63','#ab806d','#937465'][k%3];
 rod([x,y-.12,z],[x+lean,y+h*.52,z],h*.15,c,h*.12,9);
 for(const s of [-1,1]){
  const tip=[x+lean+s*h*.37,y+h*.79,z+.2*s];
  rod([x+lean,y+h*.45,z],tip,.17,c,.065,7);
  orb(...tip,h*.31,h*.32,h*.28,caps[(k+(s+1))%5],10);
 }
 orb(x+lean,y+h*.79,z,h*.43,h*.43,h*.35,['#9fc6b1','#d29ab2','#b69fc0'][k%3],12);
 if(!face)return;
 const front=z-h*.34;
 for(const s of [-1,1]){orb(x+lean+s*h*.16,y+h*.83,front,.14,.20,.075,icing,8);orb(x+lean+s*h*.16,y+h*.82,front-.06,.074,.097,.047,choc,8);}
 poly(choc,[x+lean-h*.17,y+h*.68,front],[x+lean+h*.17,y+h*.70,front],[x+lean+h*.06,y+h*.59,front],[x+lean-h*.075,y+h*.60,front]);
}
export function buildWholeCake(t){
 const {poly,cyl,block,rod}=t;
 // These two continuous land parcels form the ravine from ridge to sea.
 icingBank(t,[[-2.45,-7.18],[-1.54,-7.56],[1.6,-8.9],[4.8,-7.81],[6.2,-8.48],[8.81,-8.12],[9.35,-7.06],[12.4,-4.25],[13.61,.15],[12,4.72],[8.3,6.42],[1.5,7.25],[-5.9,6.35],[-5.0,2.9],[-5.6,.44],[-3.37,-2.53]],1.48,'#eacdaa');
 icingBank(t,[[-5.53,-8.46],[-8.4,-7.25],[-12.58,-4.92],[-15.04,-.52],[-13.93,3.62],[-11.08,6.25],[-7.2,6.51],[-6.08,2.91],[-6.77,.4],[-5.53,-2.65]],1.86,'#a9b997');
 for(let i=0;i<13;i++)t.orb(-5.45+i*.25,.14,-8.15+.03*Math.cos(i),.22,.095,.23,'#f8bac5',6);
 cyl(3.12,1.45,2.16,5.02,.82,4.82,28,'#d2a17d',.83);chateau(t);
 let k=0;for(const [x,z,n,step] of [[-2.45,-6.71,7,1.76],[-2.89,-4.45,4,1.49],[5.65,-4.53,4,1.66],[8.7,-1.99,3,1.46],[8.45,.46,3,1.43],[-3.69,.68,2,1.31],[-3.81,3.18,2,1.44]]){
  for(let i=0;i<n;i++,k++){const xx=x+i*step;if(z< -6&&Math.abs(xx)<1.25)continue;sweetShop(t,xx,1.49,z+.18*Math.sin(i),.57+.07*(k%4),1.32+.29*(k%4),k);}
 }
 // Raised neighborhoods wrap the palace terrace, exposing rear rooftops from the sea.
 for(const [x,z,w,d,y,count] of [[9.8,2.47,2.45,1.35,2.73,4],[8.21,4.65,2.45,1.0,3.68,4],[-2.96,4.45,1.78,1.0,2.92,3],[-2.70,1.54,1.36,.77,2.28,2]]){
  block(x,1.44,z,w,y-1.44,d,'#cd9b82');block(x,y-.14,z,w+.08,.16,d+.08,'#edc6ad');
  for(let i=0;i<count;i++)sweetShop(t,x+(i-(count-1)/2)*1.10,y+.03,z,.49+(i%2)*.09,1.28+(i%3)*.31,++k);
 }
 for(const [x,z,r] of [[11.5,-4.7,1.44],[12.6,-3.23,1.15],[13.75,-2.17,.80],[-13.4,-3.38,1.30],[-14.7,-2.48,.97],[-7.49,-7.15,1.03]]){
  cyl(x,-.36,z,r*.78,.67,r,8,'#c89170',.83);cyl(x,.31,z,r,.22,r*.92,8,'#e6ac86',.83);cyl(x,.53,z,r*.92,.13,r*.87,8,'#ffdbb4',.83);
 }
 for(let j=0;j<22;j++){const x=-8.25-(j%4)*1.38+.41*Math.sin(j*2.1),z=-4.43+Math.floor(j/4)*1.64+.27*Math.cos(j);
  if(Math.hypot((x+10)/4.7,z/6)>1)continue;homie(t,x,z,2.55+.50*(j%3),j,j<9);}
 homie(t,-9.14,-4.92,4.62,2,true);
 for(let j=0;j<13;j++){const z=-5.36+j*.77,x=-7.27+.62*Math.sin(j*.62);cyl(x,1.87,z,.42,.025,.43,8,'#d6b0a0',1.1);}
 for(let j=0;j<17;j++){const x=-6.67+j*.24,y=1.75+.63*Math.sin(Math.PI*j/16);block(x,y,-3.85,.13,.16,.48,'#c79979');for(const s of [-1,1]){block(x,y+.13,-3.85+s*.44,.13,.17,.05,icing);if(j%4===0){rod([x,y+.13,-3.85+s*.44],[x,y+.59,-3.85+s*.44],.055,choc,.055,6);}}}
 block(0,.34,-9.2,.76,.22,1.49,'#c59775');for(const x of [-.70,.70])for(const z of [-10.49,-8.01])cyl(x,-.25,z,.11,1.16,.11,8,choc);
 for(let j=0;j<6;j++)block(0,.53+j*.16,-8.52+j*.22,.77,.16,.14,'#dfbf9f');
}


