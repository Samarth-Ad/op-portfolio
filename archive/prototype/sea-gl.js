'use strict';
// The camera space is shared with the HTML island-marker projection.
class SeaRenderer {
  constructor(canvas) {
    const gl=canvas.getContext('webgl',{alpha:false,antialias:true,depth:true});
    if(!gl) throw Error('WebGL unavailable');
    this.gl=gl;
    const projection=`
      uniform vec4 camera; // x, z, distance, pitch
      uniform vec3 viewport; // CSS width, height, focal length
      uniform float time;
    `;
    const vertex=`
      attribute vec3 position,normal,color;
      uniform vec4 model; // translation x,z, heading, scale
      uniform float bob; uniform vec2 tilt;
      varying vec3 pigment,lightNormal;
      varying float range;
      `+projection+`
      void main(){
        float s=sin(model.z),c=cos(model.z);
        mat3 turn=mat3(c,0.,-s,0.,1.,0.,s,0.,c);
        mat3 rock=mat3(cos(tilt.x),sin(tilt.x),0.,-sin(tilt.x)*cos(tilt.y),cos(tilt.x)*cos(tilt.y),sin(tilt.y),sin(tilt.x)*sin(tilt.y),-cos(tilt.x)*sin(tilt.y),cos(tilt.y)); vec3 p=turn*rock*position*model.w+vec3(model.x,bob,model.y);
        vec3 d=p-vec3(camera.x,.9,camera.y);
        float co=cos(camera.w),si=sin(camera.w);
        float depth=camera.z+d.z*co-d.y*si;
        float y=d.y*co+d.z*si;
        gl_Position=vec4(d.x*2.*viewport.z/viewport.x,y*2.*viewport.z/viewport.y-.14*depth,1.002*depth-.45,depth);
        lightNormal=turn*rock*normal;pigment=color;range=depth;
      }`;
    this.scene=this.program(vertex,`precision highp float;
      uniform vec4 camera;varying vec3 pigment,lightNormal;varying float range;
      void main(){
        vec3 n=normalize(lightNormal);
        float lit=.88+.12*abs(n.y)+.12*dot(n,normalize(vec3(-.6,.8,-.35)));
        vec3 c=pigment*lit+vec3(.012,.009,0.);
        float fog=1.-smoothstep(7.,34.,length(camera.xy-vec2(21.,-28.)));
        c=mix(c,vec3(.67,.85,.76),smoothstep(50.,135.,range)*.58);
        c=mix(c,c*vec3(.71,.73,.92),fog*.75);
        c=mix(c,vec3(.49,.49,.60),fog*smoothstep(15.,62.,range)*.88);
        gl_FragColor=vec4(c,1.);
      }`);
    this.sea=this.program(`attribute vec2 position;varying vec2 uv;void main(){uv=position;gl_Position=vec4(position,0.,1.);}`,
      `precision highp float;varying vec2 uv;`+projection+`
      uniform vec4 vessel;
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
      float island(vec2 p,vec2 center){return length((p-center)/vec2(6.35,4.95));}
      void main(){
        float co=cos(camera.w),si=sin(camera.w);
        float slope=(uv.y+.14)*viewport.y/(2.*viewport.z);
        float rayY=slope*co-si,rayZ=slope*si+co;
        vec2 rayXZ=vec2(uv.x*viewport.x/(2.*viewport.z),rayZ);
        vec2 eye=vec2(camera.x,camera.y-camera.z*co);
        float height=.9+camera.z*si;
        vec3 sky=mix(vec3(.93,.965,.80),vec3(.47,.81,.96),clamp(rayY*2.7+.16,0.,1.));
        vec2 skyCoord=vec2(rayXZ.x,slope);
        vec2 sun=skyCoord-vec2(.34,.565);sun.x*=1.02;
        sky=mix(sky,vec3(1.,.87,.51),1.-smoothstep(.034,.038,length(sun)));
        float cloud=noise(vec2(skyCoord.x*8.,skyCoord.y*24.))+noise(vec2(skyCoord.x*18.+3.,skyCoord.y*40.))*.35;
        sky=mix(sky,vec3(1.,.98,.87),smoothstep(.88,.98,cloud)*smoothstep(.03,.19,rayY)*.9);
        float ridge=.016+.026*noise(vec2(rayXZ.x*13.+camera.x*.01,1.))+.017*noise(vec2(rayXZ.x*34.,3.));
        float haunting=1.-smoothstep(8.,34.,length(camera.xy-vec2(21.,-28.)));float sugar=1.-smoothstep(6.,28.,length(camera.xy-vec2(-24.,-27.)));float warm=1.-smoothstep(6.,26.,length(camera.xy-vec2(17.,17.)));sky=mix(sky,sky*vec3(1.06,.94,1.04)+vec3(.025,.0,.01),sugar*.65);sky=mix(sky,sky*vec3(1.08,.985,.91),warm*.8);vec3 overcast=mix(vec3(.58,.58,.68),vec3(.27,.28,.41),clamp(rayY*3.+.1,0.,1.));overcast+=.045*noise(skyCoord*vec2(9.,29.)+time*.024);sky=mix(sky,overcast,haunting);if(rayY>=0.){sky=mix(sky,mix(vec3(.65,.81,.75),vec3(.45,.44,.54),haunting),1.-smoothstep(ridge-.002,ridge+.002,rayY));gl_FragColor=vec4(sky,1.);return;}
        float t=height/-rayY;
        vec2 p=eye+rayXZ*t;
        // Intersect a long swell before evaluating smaller wind waves at the surface.
        for(int i=0;i<2;i++){float swell=.11*sin(dot(p,vec2(.47,.23))+time*1.2)+.07*sin(dot(p,vec2(-.24,.68))+time*.94);t=(height-swell)/-rayY;p=eye+rayXZ*t;}
        float dist=length(p-eye);
        vec2 wind=p+vec2(.32,-.11)*time;
        vec2 slopeWave=.095*vec2(.8,.48)*cos(dot(p,vec2(.57,.34))+time*1.17)+.072*vec2(-.43,.9)*cos(dot(p,vec2(-.39,.76))+time*.9);
        float fade=1.-smoothstep(32.,125.,dist);
        slopeWave+=fade*(.060*vec2(.83,-.56)*cos(dot(wind,vec2(2.14,-1.31))+noise(p*.49)*2.)+.055*vec2(.22,1.)*cos(dot(wind,vec2(.7,3.5))+noise(p*.82)*2.8)+.032*vec2(.91,.34)*cos(dot(wind,vec2(4.7,2.2))+time*1.3));
        slopeWave*=1.-smoothstep(42.,135.,dist);vec3 N=normalize(vec3(-slopeWave.x,1.,-slopeWave.y));
        vec3 V=normalize(vec3(-rayXZ.x,-rayY,-rayXZ.y));
        vec3 reflection=reflect(-V,N);
        float d=min(min(island(p,vec2(-17.,13.)),island(p,vec2(17.,17.))),min(island(p,vec2(-24.,-27.)),island(p,vec2(21.,-28.))));
        float depth=smoothstep(.9,2.45,d);
        float waterNoise=noise(p*.105+time*.015);
        vec3 water=mix(vec3(.18,.74,.65),mix(vec3(.035,.44,.54),vec3(.055,.57,.62),waterNoise),depth);
        float fresnel=.11+.70*pow(1.-max(dot(V,N),0.),3.);
        vec3 reflected=mix(vec3(.84,.92,.82),vec3(.29,.66,.85),clamp(reflection.y*1.6,0.,1.));
        water=mix(water,reflected,clamp(fresnel,0.,.78));
        float glints=pow(max(dot(reflection,normalize(vec3(.22,.43,.89))),0.),110.);
        water+=vec3(1.,.86,.56)*glints*.40;
        water+=vec3(.06,.12,.11)*smoothstep(.025,.19,slopeWave.x+slopeWave.y*.62)*fade;
        float breaker=abs(d-(1.035+.06*sin(d*18.-time*1.38+noise(p*.65)*4.)));
        float shallowFoam=(1.-smoothstep(.009,.046,breaker))*smoothstep(.2,.64,noise(p*1.3+time*.16));
        water=mix(water,vec3(.84,.95,.82),shallowFoam*.90);
        vec2 aft=p-vessel.xy;float s=sin(vessel.z),c=cos(vessel.z);
        float along=-(aft.x*s+aft.y*c),across=abs(aft.x*c-aft.y*s);
        float turbulence=noise(p*2.+vec2(.1,time*.85));
        float wake=abs(across-(.75+along*.19+.15*sin(along*2.2-time*2.4)+.27*turbulence));
        float active=smoothstep(.2,4.,abs(vessel.w));
        float sides=(1.-smoothstep(.04,.4,wake))*smoothstep(.8,2.3,along);
        float trail=(1.-smoothstep(.25,1.65,across))*smoothstep(1.6,3.,along)*smoothstep(.40,.78,turbulence);
        water=mix(water,vec3(.88,.97,.88),max(sides,trail)*(1.-smoothstep(3.,10.,along))*active*.9);
        float hullShadow=exp(-.75*(across*across+(.32*along)*(.32*along)));
        water*=1.-.26*hullShadow;
        float ghostMist=1.-smoothstep(4.,13.,length(p-vec2(21.,-28.)));
        water=mix(water,vec3(.53,.58,.66),ghostMist*(.22+.25*noise(p*.32+time*.065)));
        water=mix(water,vec3(.46,.76,.78),smoothstep(60.,230.,dist)*.62);
        float mist=clamp(.22+.60*smoothstep(4.,65.,dist)+.14*noise(p*.095+time*.035),0.,.88);water=mix(water,vec3(.38,.39,.51),haunting*mist);water=mix(water,vec3(.67,.46,.60),sugar*.105);gl_FragColor=vec4(water,1.);
      }`);
    this.screen=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.screen);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  }
  program(v,f){
    const gl=this.gl,p=gl.createProgram();
    for(const [type,src] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
      const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(p,shader);
    }
    gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
    return p;
  }
  buffer(vertices){const gl=this.gl,buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);return {buffer,count:vertices.length/9}}
  islands(rows){
    const vertices=[];
    for(const {color,points} of rows){
      const rgb=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)/255);
      for(let i=1;i<points.length-1;i++){
        const [a,b,c]=[points[0],points[i],points[i+1]];
        const u=b.map((v,j)=>v-a[j]),v=c.map((n,j)=>n-a[j]);
        const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
        const l=Math.hypot(...n)||1;for(const p of [a,b,c])vertices.push(...p,...n.map(x=>x/l),...rgb);
      }
    }return this.buffer(vertices);
  }
  async loadShip(url){
    const res=await fetch(url);if(!res.ok)throw Error('Ship asset unavailable');
    const src=await res.arrayBuffer(),dv=new DataView(src),jsonBytes=dv.getUint32(12,true);
    const spec=JSON.parse(new TextDecoder().decode(new Uint8Array(src,20,jsonBytes)));
    const binary=28+jsonBytes;
    const arrays={5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array};
    function accessor(idx){const a=spec.accessors[idx],v=spec.bufferViews[a.bufferView],C=arrays[a.componentType],elements={SCALAR:1,VEC3:3}[a.type];return new C(src,binary+(v.byteOffset||0)+(a.byteOffset||0),a.count*elements)}
    // The Blender export applies transforms and joins the parts into one mesh.
    const vertices=[];
    for(const part of spec.meshes[0].primitives){
      const pos=accessor(part.attributes.POSITION),norm=accessor(part.attributes.NORMAL),indices=accessor(part.indices);
      const linear=spec.materials[part.material].pbrMetallicRoughness.baseColorFactor||[1,1,1,1];
      const rgb=linear.slice(0,3).map(x=>x<=.0031308?12.92*x:1.055*x**(1/2.4)-.055);
      for(const i of indices)vertices.push(...pos.subarray(i*3,i*3+3),...norm.subarray(i*3,i*3+3),...rgb);
    }
    return this.buffer(vertices);
  }
  draw(camera,viewport,world,ship,boat,clock){
    const gl=this.gl;gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight);
    function uniform(p,n){return gl.getUniformLocation(p,n)}
    function setup(p){gl.useProgram(p);gl.uniform4fv(uniform(p,'camera'),camera);gl.uniform3fv(uniform(p,'viewport'),viewport);gl.uniform1f(uniform(p,'time'),clock)}
    gl.disable(gl.DEPTH_TEST);setup(this.sea);gl.uniform4f(uniform(this.sea,'vessel'),ship.x,ship.z,ship.a,ship.v);gl.bindBuffer(gl.ARRAY_BUFFER,this.screen);
    // Vertex attribute bindings are global in WebGL 1.
    for(let i=0;i<3;i++)gl.disableVertexAttribArray(i);
    let loc=gl.getAttribLocation(this.sea,'position');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,3);
    gl.enable(gl.DEPTH_TEST);gl.clear(gl.DEPTH_BUFFER_BIT);setup(this.scene);
    const drawMesh=(mesh,model,bob)=>{if(!mesh)return;gl.bindBuffer(gl.ARRAY_BUFFER,mesh.buffer);for(const [i,name] of ['position','normal','color'].entries()){const a=gl.getAttribLocation(this.scene,name);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,3,gl.FLOAT,false,36,12*i)}gl.uniform4fv(uniform(this.scene,'model'),model);gl.uniform1f(uniform(this.scene,'bob'),bob);const afloat=mesh===boat;gl.uniform2f(uniform(this.scene,'tilt'),afloat?.042*Math.sin(clock*1.17+ship.z*.16):0,afloat?.032*Math.sin(clock*.91+ship.x*.18):0);gl.drawArrays(gl.TRIANGLES,0,mesh.count)};
    drawMesh(world,[0,0,0,1],0);drawMesh(boat,[ship.x,ship.z,ship.a,viewport[0]<720?1.36:1.09],Math.sin(clock*1.2+ship.x*.47+ship.z*.23)*.11+Math.sin(clock*.94-ship.x*.24+ship.z*.68)*.07);
  }
}







