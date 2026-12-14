import * as T from 'three';
import earthAsset from './assets/earth-day.webp?inline';

const noise = /* glsl */`
float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float noise2(vec2 p){
  vec2 i=floor(p),f=fract(p); vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),u.x),u.y);
}
float field(vec2 p){
  float s=0.0, a=.52;
  mat2 r=mat2(1.64,-1.19,1.19,1.64);
  for(int i=0;i<5;i++){ s+=noise2(p)*a; p=r*p+vec2(12.3,5.7); a*=.5; }
  return s;
}
vec3 linearColor(vec3 rgb){ return pow(max(rgb,0.0),vec3(2.2)); }
`;

export const SUN = new T.Vector3(-.26, .14, -.96).normalize();

// A soft overhead sky and a narrow warm clearing produce actual rough-metal reflections.
function lightingMap(renderer){
  const w=128,h=64,data=new Uint16Array(w*h*4), half=T.DataUtils.toHalfFloat;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const th=(y+.5)/h*Math.PI, ph=(x+.5)/w*Math.PI*2;
    const up=Math.cos(th), d=Math.sin(th)*(-.54*Math.cos(ph)+.63*Math.sin(ph))+.55*up;
    const sky=Math.max(0,up)*.42+.10;
    const glint=Math.pow(Math.max(0,d),18)*3.7;
    const fac=Math.max(0,-up)*.085, i=(y*w+x)*4;
    data[i]=half(sky*.83+glint+fac);data[i+1]=half(sky*.96+glint*.83+fac);data[i+2]=half(sky*1.12+glint*.62+fac*1.2);data[i+3]=half(1);
  }
  const input=new T.DataTexture(data,w,h,T.RGBAFormat,T.HalfFloatType);input.mapping=T.EquirectangularReflectionMapping;
  input.needsUpdate=true;
  const generator=new T.PMREMGenerator(renderer);
  const target=generator.fromEquirectangular(input);
  generator.dispose();input.dispose();return target;
}

export function createEnvironment(scene,renderer) {
  let reflect=lightingMap(renderer);scene.environment=reflect.texture;
  const earthMap=new T.TextureLoader().load(earthAsset,()=>{state.earthReady.value=1;});
  earthMap.colorSpace=T.SRGBColorSpace;earthMap.wrapS=T.RepeatWrapping;earthMap.anisotropy=8;
  const state = { earthMap:{value:earthMap}, earthReady:{value:0}, sunDir:{value:SUN}, dark:{value:0}, seconds:{value:0}, space:{value:0}, airLevel:{value:0}, cloudPass:{value:0}, seaAmount:{value:1}, groundFire:{value:0} };
  const skyMat = new T.ShaderMaterial({
    uniforms:state, side:T.BackSide, depthWrite:false, fog:false, toneMapped:false,
    vertexShader: /* glsl */`
    varying vec3 ray;
    void main(){
      ray=position;
      gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.0);
      gl_Position.z=gl_Position.w;
    }`,
    fragmentShader: /* glsl */`
    uniform vec3 sunDir; uniform float dark; uniform float seconds;
    uniform sampler2D earthMap; uniform float earthReady;
    uniform float space, airLevel, cloudPass;
    varying vec3 ray;
    ${noise}
    float sphericalField(vec3 n,float scale,vec2 drift){
      vec3 w=pow(abs(n),vec3(5.));w/=dot(w,vec3(1.));
      return w.x*field(n.yz*scale+drift+12.3)+w.y*field(n.xz*scale+drift-20.5)+w.z*field(n.xy*scale+drift+34.1);
    }
    vec3 spaceView(vec3 d){
      float viewEnd=max(airLevel,space);
      vec3 base=mix(vec3(.048,.13,.25),vec3(.004,.009,.025),smoothstep(.15,.91,space));
      base+=vec3(.021,.069,.133)*pow(max(0.,1.-abs(d.y+.08)),5.)*(1.-space*.75);
      vec2 st=vec2(atan(d.z,d.x)*265.,asin(d.y)*265.);
      vec2 cell=floor(st), f=fract(st)-.5;
      float s=hash(cell),inStar=1.-smoothstep(.06,.215,length(f));
      base+=inStar*smoothstep(.984,.9998,s)*space*mix(vec3(.62,.77,1.),vec3(1.,.79,.53),hash(cell+23.));
      vec3 eye=vec3(.012,1.023+space*.058,-.022);
      float toward=-dot(eye,d), discriminant=toward*toward-dot(eye,eye)+1.;
      if(toward>0.){
        float nearDist=length(eye+d*toward);
        float air=exp(-max(0.,nearDist-1.)*156.)*smoothstep(0.,.63,viewEnd);
        base+=air*vec3(.115,.42,.82)*(.54+space*.46);
        if(discriminant>=0.){
          vec3 n=normalize(eye+d*(toward-sqrt(discriminant)));
          vec3 globe=vec3(n.x,n.y*.19-n.z*.982,n.y*.982+n.z*.19);
          vec2 coords=vec2(fract(atan(globe.x,globe.z)/6.283185+.533),asin(clamp(globe.y,-1.,1.))/3.141593+.5);
          float c=sphericalField(n,8.,vec2(2.,1.));
          vec3 procedural=mix(vec3(.053,.179,.322),vec3(.26,.292,.23),smoothstep(.51,.58,c));
          vec3 color=pow(max(texture2D(earthMap,coords).rgb,0.),vec3(.4545));
          vec3 ground=mix(procedural,color*vec3(.84,.99,1.16),earthReady);
          float clouds=sphericalField(n,16.,vec2(-.13,.71));
          float fine=sphericalField(n,32.,vec2(1.3,-.2));
          ground=mix(ground,vec3(.72,.80,.86),smoothstep(.49,.68,clouds*.76+fine*.24)*.91);
          float rim=pow(1.-max(0.,dot(-d,n)),3.4);
          float dayside=.51+max(0.,dot(n,normalize(vec3(-.70,.6,.47))))*.49;
          base=mix(ground*dayside,vec3(.18,.48,.79),rim*.67);
        }
      }
      return base;
    }
    void main(){
      vec3 d=normalize(ray);
      float h=max(d.y,0.0), sd=max(dot(d,sunDir),0.0);
      vec3 horizon=mix(vec3(.494,.588,.613),vec3(.24,.35,.40),dark);
      vec3 high=mix(vec3(.41,.50,.535),vec3(.062,.12,.16),dark);
      vec3 col=mix(horizon,high,smoothstep(.012,.51,h));
      col+=pow(sd,9.0)*mix(vec3(.112,.105,.086),vec3(.05,.065,.067),dark);
      // Layered cloud field, flattened near the horizon and denser overhead.
      vec2 uv=d.xz/(h+.14)*vec2(2.45,3.13)+vec2(5.8,-4.2);
      uv+=vec2(seconds*.004,0.0);
      vec2 warp=vec2(field(uv*.55+24.0), field(uv*.54-22.0));
      float texture=field(uv+warp*1.65);
      float wisps=field(uv*vec2(.58,1.35)+vec2(9.0,-3.1));
      float thick=smoothstep(.366,.704,texture*.77+wisps*.23+min(h,.36)*.10);
      float veil=smoothstep(.018,.17,h);
      vec3 lit=mix(vec3(.70,.725,.71),vec3(.24,.31,.33),dark);
      vec3 cloud=mix(vec3(.363,.432,.477),vec3(.085,.13,.166),dark);
      lit+=pow(sd,6.0)*mix(vec3(.15,.124,.075),vec3(.04,.065,.07),dark);
      vec3 clouds=mix(lit,cloud,thick);
      col=mix(col,clouds,thick*veil*.72);
      float ribbon=field(vec2(atan(d.x,-d.z)*4.6,d.y*76.0)+vec2(6.5,1.0));
      col=mix(col,mix(vec3(.50,.60,.624),vec3(.23,.29,.32),dark),smoothstep(.5,.67,ribbon)*exp(-abs(h-.085)*9.0)*.61);
      float air=exp(-abs(d.y)*14.0);
      col=mix(col,mix(vec3(.475,.575,.613),vec3(.231,.319,.373),dark),air*.71);
      float glare=pow(sd,58.0)*(.11+.21*(1.0-thick));
      col+=glare*mix(vec3(.45,.39,.31),vec3(.07,.09,.10),dark);
      col+=.09*smoothstep(.99981,.99993,sd)*(1.0-thick)*(1.0-dark);
      if(airLevel+space>.001) col=mix(col,spaceView(d),max(.91*airLevel,space));
      if(cloudPass>.001){
        float vapor=field(d.xz*3.8+vec2(d.y*3.,seconds*.17));
        col=mix(col,mix(vec3(.50,.57,.64),vec3(.83,.88,.91),vapor),cloudPass*(.53+.42*vapor));
      }
      col+=(hash(gl_FragCoord.xy)-.5)*.010;
      gl_FragColor=vec4(linearColor(col),1.0);
      #include <colorspace_fragment>
    }`
  });
  const sky = new T.Mesh(new T.SphereGeometry(1,36,20),skyMat);
  sky.frustumCulled=false; sky.renderOrder=-10; scene.add(sky);

  const oceanMat = new T.ShaderMaterial({
    uniforms:state, fog:false, toneMapped:false,
    vertexShader: /* glsl */`
    varying vec3 world;
    void main(){ world=(modelMatrix*vec4(position,1.0)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(world,1.0); }
    `,
    fragmentShader: /* glsl */`
    uniform vec3 sunDir; uniform float dark; uniform float seconds;
    uniform float seaAmount,groundFire;
    varying vec3 world;
    ${noise}
    void main(){
      vec2 p=world.xz;
      vec3 v=normalize(cameraPosition-world);
      float dist=length(cameraPosition-world);
      float t=seconds*.68;
      float broad=field(p*vec2(.019,.035)+vec2(t*.064,-t*.083));
      float warp=noise2(p*vec2(.073,.048)+vec2(t*.037,-t*.11));
      float cross=noise2(p*vec2(.11,.104)+vec2(-t*.15,t*.073));
      float sweep=sin(p.y*.83+p.x*.29+warp*5.9+cross*2.15+t*.97);
      float sweep2=sin(p.x*.53-p.y*1.23+t*1.31+broad*7.1);
      float fine=noise2(p*vec2(.65,1.24)+vec2(t*.34,t*.8));
      float distanceFade=1.0-smoothstep(190.0,490.0,dist);
      float grain=.58*broad+(.139*sweep+.078*sweep2+.175*fine)*distanceFade;
      float ridge=smoothstep(.41,.67,grain);
      float farWater=smoothstep(145.0,880.0,dist);
      float fresnel=pow(1.0-abs(v.y),2.8);
      vec3 deep=mix(vec3(.157,.292,.331),vec3(.07,.142,.173),dark);
      vec3 waves=mix(vec3(.239,.368,.389),vec3(.105,.202,.232),dark);
      vec3 col=deep+grain*(waves-deep)*2.25;
      vec3 sky=mix(vec3(.417,.535,.554),vec3(.22,.31,.355),dark);
      col=mix(col,sky,fresnel*.64);
      float sunFacing=max(dot(-normalize(v.xz),normalize(sunDir.xz)),0.0);
      float band=pow(sunFacing,14.0)*mix(.39,1.0,fresnel);
      col+=mix(vec3(.15,.139,.108),vec3(.055,.119,.145),dark)*band*(.1+ridge*1.5+grain*.37);
      col+=ridge*mix(vec3(.042,.05,.05),vec3(.027,.048,.052),dark);
      // Ambient contact shadow, reflected platform lights and a broken wake.
      float radius=length(p+vec2(4.0,2.0));
      col*=mix(.46,1.0,smoothstep(36.0,64.0,radius));
      float wash=exp(-abs(radius-45.0)*.29)*smoothstep(.39,.57,grain);
      col+=wash*mix(vec3(.10,.12,.11),vec3(.048,.099,.11),dark);
      float angle=atan(p.x,p.y);
      float lamps=pow(max(0.0,cos(angle*12.0)),13.0)*exp(-max(0.0,radius-42.0)*.15);
      col+=smoothstep(37.0,42.0,radius)*lamps*ridge*vec3(.36,.20,.10)*(.35+dark*.65);
      vec3 haze=mix(vec3(.475,.575,.613),vec3(.229,.329,.376),dark);
      col=mix(col,haze,farWater*.86);
      col=mix(col,haze,smoothstep(1200.0,6500.0,dist)*.64);
      col+=vec3(.46,.20,.074)*groundFire*exp(-radius*.038)*(.52+grain*1.36);
      col+=(hash(gl_FragCoord.xy)-.5)*.012;
      gl_FragColor=vec4(linearColor(col),seaAmount);
      #include <colorspace_fragment>
    }`, transparent:true, depthWrite:false
  });
  const water = new T.Mesh(new T.PlaneGeometry(18000,18000),oceanMat);
  water.rotation.x=-Math.PI/2; water.position.y=-.12; water.renderOrder=0; scene.add(water);
  const hemi=new T.HemisphereLight(0xc0d6e4,0x45525d,1.36);scene.add(hemi);
  const sun=new T.DirectionalLight(0xffe3c1,3.35);
  sun.position.set(-103,137,108);sun.target.position.set(0,20,0);scene.add(sun,sun.target);
  sun.castShadow=true;
  const sh=sun.shadow;sh.mapSize.set(2048,2048);sh.camera.left=-65;sh.camera.right=65;
  sh.camera.top=68;sh.camera.bottom=-58;sh.camera.near=68;sh.camera.far=309;
  sh.normalBias=.104;sh.bias=-.00011;sh.radius=2.8;
  const rim=new T.DirectionalLight(0xa4c8ff,1.24);rim.position.set(77,67,-105);scene.add(rim);
  const fill=new T.DirectionalLight(0xc5d9ec,.51);fill.position.set(14,45,65);scene.add(fill);
  const bounce=new T.DirectionalLight(0x8ebcd9,.24);bounce.position.set(-12,-41,40);scene.add(bounce);
  const heat=new T.PointLight(0xff8742,0,32,1.25);scene.add(heat);
  const warm=new T.Color(0xffe3c1), cool=new T.Color(0xa9cfee), white=new T.Color(0xfff2df);
  const seaFog=new T.Color(0x8d9faa), nightFog=new T.Color(0x355663), highFog=new T.Color(0x394e6d);
  const blend=T.MathUtils.lerp;
  return {
    restore(){reflect.dispose();reflect=lightingMap(renderer);scene.environment=reflect.texture;},
    tick(time,night,flight=null){
      const air=flight?.atmospheric??0, space=flight?.space??0, cloud=flight?.cloud??0;
      const ignite=flight?.ignition??0;
      state.seconds.value=time;state.dark.value=night;state.space.value=space;
      state.airLevel.value=air;state.cloudPass.value=cloud;state.seaAmount.value=flight?.sea??1;
      state.groundFire.value=ignite*(1-T.MathUtils.smoothstep(flight?.altitude??0,35,78));
      water.visible=state.seaAmount.value>.004;
      sun.intensity=blend(blend(3.35,.60,night),4.30,space)*blend(1,.52,cloud);
      sun.color.copy(warm).lerp(cool,night).lerp(white,space);
      hemi.intensity=blend(blend(1.36,.63,night),.38,space);
      rim.intensity=blend(blend(1.24,.68,night),1.17,space);
      fill.intensity=blend(blend(.51,.30,night),.10,space);
      bounce.intensity=blend(blend(.24,.13,night),.74,space);
      scene.environmentIntensity=blend(blend(.69,.25,night),.73,space);
      heat.intensity=ignite*188;
      heat.position.set(1.2,(flight?.altitude??0)-5.6,2.8);
      scene.fog.density=blend(.00232,.000027,air)+cloud*.011;
      scene.fog.color.copy(seaFog).lerp(nightFog,night).lerp(highFog,space*.57).lerp(seaFog,cloud);
      renderer.toneMappingExposure=blend(1.12,1.00,space);
    },
  };
}
