import * as T from 'three';
import { guideCenters } from './layout.js';
import { ease } from './flight.js';

// Layered procedural sprites rather than a clip. Their state is a pure function of
// timeline time, so scrubbing backwards does not leave stale particles behind.
export function createExhaust() {
  const group=new T.Group();group.name='launch-effects';group.visible=false;
  const flame=new T.ShaderMaterial({
    uniforms:{strength:{value:0},clock:{value:0}},transparent:true,depthWrite:false,side:T.DoubleSide,
    blending:T.AdditiveBlending,toneMapped:false,
    vertexShader:`varying vec2 q; void main(){ q=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader:`
      varying vec2 q; uniform float strength; uniform float clock;
      void main(){
        float rate=q.y;
        float center=(q.x-.50)/(.09+.24*sqrt(rate));
        float jitter=.88+.12*sin(rate*44.+clock*63.)*cos(rate*96.-clock*32.);
        float hot=exp(-center*center*(3.9+rate*3.))*(1.-smoothstep(.48,1.,rate));
        float edge=exp(-center*center*1.35)*(1.-smoothstep(.13,1.,rate));
        vec3 col=mix(vec3(1.,.168,.018),vec3(1.,.74,.34),clamp(hot*1.74,0.,1.));
        col=mix(col,vec3(1.,.97,.84),pow(hot,2.));
        gl_FragColor=vec4(col,(hot+edge*.34)*strength*jitter*(1.-smoothstep(.915,1.,rate)));
        #include <colorspace_fragment>
      }`,
  });
  const geo=new T.PlaneGeometry(1,1);geo.translate(0,-.5,0);
  const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,1-uv.getY(i));
  const jets=guideCenters.map(([x,z])=>{
    const pair=[new T.Mesh(geo,flame),new T.Mesh(geo,flame)];
    for(const m of pair){m.position.set(x,-1.59,z);m.renderOrder=8;group.add(m);}return pair;
  });

  const count=196, positions=new Float32Array(count*3), sizes=new Float32Array(count), alpha=new Float32Array(count), hues=new Float32Array(count);
  const smokeGeo=new T.BufferGeometry();
  smokeGeo.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage));
  smokeGeo.setAttribute('size',new T.BufferAttribute(sizes,1).setUsage(T.DynamicDrawUsage));
  smokeGeo.setAttribute('fade',new T.BufferAttribute(alpha,1).setUsage(T.DynamicDrawUsage));
  smokeGeo.setAttribute('heat',new T.BufferAttribute(hues,1).setUsage(T.DynamicDrawUsage));
  const smoke=new T.Points(smokeGeo,new T.ShaderMaterial({
    uniforms:{screenHeight:{value:800}},transparent:true,depthWrite:false,toneMapped:false,
    vertexShader:`uniform float screenHeight; attribute float size,fade,heat; varying float vFade,vHeat; varying vec3 seed;
    void main(){ vFade=fade;vHeat=heat;seed=position;vec4 v=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*v;gl_PointSize=clamp(size*screenHeight*projectionMatrix[1][1]*.5/max(1.,-v.z),1.,420.); }`,
    fragmentShader:`varying float vFade,vHeat; varying vec3 seed;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),u.x),mix(h(i+vec2(0.,1.)),h(i+1.),u.x),u.y);}
    void main(){vec2 uv=gl_PointCoord*2.-1.;vec2 p=uv+vec2(seed.x,seed.z)*.092;
      float l=length(uv)+.28*(n(p*3.6)+.48*n(p*8.6)-.72);
      float cover=(1.-smoothstep(.22,.94,l))*vFade;
      if(cover<.012)discard;
      vec3 edge=mix(vec3(.28,.36,.4),vec3(.72,.30,.094),vHeat);
      vec3 center=mix(vec3(.48,.54,.56),vec3(.91,.49,.19),vHeat);
      vec3 c=mix(center,edge,smoothstep(.17,.85,l)+.13*n(p*9.));
      gl_FragColor=vec4(c,cover);
      #include <colorspace_fragment>
    }`,
  }));
  smoke.frustumCulled=false;smoke.renderOrder=9;
  const fract=x=>x-Math.floor(x);
  const rng=i=>fract(Math.sin(7.401*i+12.12)*5435.1948);
  function tick(plan, camera, height){
    const {time,altitude,ignition}=plan;
    group.visible=ignition>.003;
    smoke.visible=time>2.7&&time<19;
    group.position.y=altitude;
    if(group.visible){
      flame.uniforms.strength.value=ignition*.89;
      flame.uniforms.clock.value=time;
      const yaw=Math.atan2(camera.position.x,camera.position.z);
      const length=Math.min(29,Math.max(3.8,altitude-8.2))*(.71+ignition*.29);
      for(let i=0;i<jets.length;i++) for(let j=0;j<2;j++){
        const f=jets[i][j];f.rotation.y=yaw+(j?1.25:0);f.scale.set((2.55+.4*rng(i+1))*(j?.72:1),length*(.90+.15*rng(i)),1);
      }
    }
    if(!smoke.visible)return;
    smoke.material.uniforms.screenHeight.value=height;
    for(let i=0;i<count;i++){
      const age=time-2.74-rng(i*3+1)*7.6, a=rng(i*7+3)*6.28318;
      const start=guideCenters[i%4], d=Math.max(0,age), r=d*(.75+2.2*rng(i*5+1));
      positions[i*3]=start[0]+Math.cos(a)*r+d*.68;
      positions[i*3+1]=9.18+(1-Math.exp(-d*.42))*(5+rng(i+26)*24)+d*.41;
      positions[i*3+2]=start[1]+Math.sin(a)*r-d*.17;
      sizes[i]=4.6+d*1.88+rng(i*6+16)*3.3;
      alpha[i]=ease(0,.85,age)*(1-ease(6.0,11.25,age))*(.20+rng(i*13+3)*.19);
      hues[i]=(1-ease(.1,5.6,d))*(.59+rng(i+43)*.31);
    }
    for(const attr of Object.values(smokeGeo.attributes))attr.needsUpdate=true;
  }
  return {group,smoke,tick};
}
