import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createModel } from './model.js';
import { createEnvironment } from './environment.js';
import { createStation } from './station.js';
import { createExhaust } from './exhaust.js';
import { FLIGHT_DURATION, sampleFlight } from './flight.js';
import { cabinY } from './layout.js';
import { VIEWS, SHIELD_VIEW, orbitReadout, polarLimit, viewportFrame } from './views.js';
import './style.css';

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const stage=$('#viewer'), host=$('#render'), loading=$('#loading'), archive=$('#archive-dialog');
const animationPreference=window.matchMedia('(prefers-reduced-motion: reduce)');

$('#open-archive').addEventListener('click', () => archive.showModal());
$('#close-archive').addEventListener('click', () => archive.close());
archive.addEventListener('click', e => { if(e.target===archive && (e.offsetX<0||e.offsetY<0||e.offsetX>archive.offsetWidth||e.offsetY>archive.offsetHeight)) archive.close(); });

function showGraphicsError(error) {
  if(error)console.error(error);
  loading.hidden=false;
  loading.textContent='暂时无法渲染。请使用支持 WebGL 2 的浏览器，开启硬件加速后刷新。';
  loading.style.maxWidth='min(320px, 80vw)';
  $('.scene-live span').textContent='渲染不可用';
  $$('button[data-view],button[data-action],.scene-settings button,#ice-shield,#start-flight,#flight-player button,#flight-seek').forEach(b => b.disabled=true);
  $('#annotations').hidden=true;
  stage.dataset.state='error';
}

function init() {
  const renderer=new T.WebGLRenderer({ antialias:true, powerPreference:'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
  renderer.toneMapping=T.ACESFilmicToneMapping; renderer.toneMappingExposure=1.12;
  renderer.shadowMap.enabled=true; renderer.shadowMap.type=T.PCFShadowMap; renderer.shadowMap.autoUpdate=false;
  renderer.domElement.setAttribute('aria-label','太空电梯 3D 模型。方向键旋转，+ 或 − 缩放，0 重置。');
  renderer.domElement.tabIndex=0; host.prepend(renderer.domElement);
  const scene=new T.Scene();
  scene.fog=new T.FogExp2(0x81949e,.00199);
  const camera=new T.PerspectiveCamera(41,1,.16,16000);
  const model=createModel(); scene.add(model.root);
  const env=createEnvironment(scene,renderer);
  const station=createStation(), exhaust=createExhaust();
  exhaust.smoke.visible=false; scene.add(station,exhaust.group,exhaust.smoke);
  const controls=new OrbitControls(camera,renderer.domElement);
  controls.enableDamping=true; controls.dampingFactor=.093; controls.enablePan=false;
  controls.maxDistance=370; controls.minPolarAngle=.18; controls.maxPolarAngle=1.535;
  controls.rotateSpeed=.62; controls.zoomSpeed=.87;
  controls.touches.ONE=T.TOUCH.ROTATE; controls.touches.TWO=T.TOUCH.DOLLY_PAN;
  const labelButtons=$$('.pin'), viewButtons=$$('.view'), light=$('#lighting'), annotation=$('#annotations');
  const shieldButton=$('#ice-shield');
  const toggleLabels=$('#toggle-labels'), az=$('#azimuth'), mag=$('#zoom-readout');
  const positions={cable:new T.Vector3(0,73,0),cabin:new T.Vector3(3.0,cabinY,2.8),platform:new T.Vector3(-11,7.9,33.9)};
  const scratch=new T.Vector3(), sphere=new T.Spherical();
  let width=1,height=1, current='overview', transition=null, night=false, nightAmount=0, firstFrame=true, last=performance.now(), start=last;
  let shieldOpen=false, shieldAmount=0;
  const vTarget=new T.Vector3(), vPos=new T.Vector3();
  const azRef=az, magRef=mag, elRef=$('#elevation');
  const app=$('.app'), startFlight=$('#start-flight'), flightCaption=$('#flight-caption'), flightPlayer=$('#flight-player');
  const flightSeek=$('#flight-seek'), flightToggle=$('#flight-toggle'), flightExit=$('#flight-exit');
  const phaseName=$('#flight-phase'), phaseEnglish=$('#flight-english'), phaseDetail=$('#flight-detail');
  const phaseCount=$('#flight-step'), altitude=$('#flight-altitude'), flightStamp=$('#flight-time');
  const formatter=new Intl.NumberFormat('zh-CN',{maximumFractionDigits:1});
  let flight=null, lastPhase='', lastAltitude=-1, lastTime=-1, lastFov=-1;
  const flightCenter=new T.Vector3();
  const flightClock=t=>`0:${String(Math.floor(t)).padStart(2,'0')}`;
  flightSeek.max=String(FLIGHT_DURATION);

  function configureFlightFrame(fov){
    const mobile=width<=740;
    camera.fov=mobile?Math.min(86,Math.max(fov,2*Math.atan(.445*height/width)*180/Math.PI)):fov;
    camera.setViewOffset(width,height,mobile?0:-width*.101,mobile?-height*.068:height*.056,width,height);
    lastFov=fov;
  }
  function updateFlightUI(plan){
    if(lastPhase!==plan.phase.code){
      lastPhase=plan.phase.code;
      stage.dataset.flightPhase=plan.phase.code;
      phaseName.textContent=plan.phase.title;phaseEnglish.textContent=plan.phase.english;
      phaseDetail.textContent=plan.phase.detail;phaseCount.textContent=`阶段 ${plan.phase.code} / 06`;
    }
    const km=plan.altitudeKm<10?Math.round(plan.altitudeKm*10)/10:Math.round(plan.altitudeKm);
    if(km!==lastAltitude){lastAltitude=km;altitude.textContent=`${formatter.format(km)} km`;}
    const stamp=Math.floor(plan.time);
    if(stamp!==lastTime){
      lastTime=stamp;flightStamp.textContent=`${flightClock(plan.time)} / ${flightClock(FLIGHT_DURATION)}`;
      flightSeek.setAttribute('aria-valuetext',`${plan.phase.title} · ${stamp} 秒 / ${FLIGHT_DURATION} 秒`);
    }
    flightSeek.value=plan.time.toFixed(2);
  }
  function playbackButton(){
    const playing=flight?.playing;
    flightToggle.querySelector('span').textContent=playing?'暂停':flight?.time>=FLIGHT_DURATION?'重播':'继续';
    flightToggle.querySelector('use').setAttribute('href',playing?'#pause':'#play');
    $('#flight-restart').hidden=Boolean(!playing&&flight?.time>=FLIGHT_DURATION);
  }
  function drawFlight(plan){
    model.cabin.position.y=plan.altitude;
    model.setLaunchClamps(plan.time);
    station.visible=plan.altitude>78;
    model.ground.visible=plan.altitude<575;
    if(Math.abs(plan.fov-lastFov)>.03)configureFlightFrame(plan.fov);
    const radius=plan.radius, az=plan.azimuth, el=plan.elevation;
    camera.position.set(Math.sin(az)*Math.cos(el)*radius,Math.max(3.0,plan.altitude+Math.sin(el)*radius),Math.cos(az)*Math.cos(el)*radius);
    flightCenter.set(0,plan.altitude+plan.lookAhead,0);
    camera.lookAt(flightCenter);
    exhaust.tick(plan,camera,height*renderer.getPixelRatio());
    if(plan.altitude<102)renderer.shadowMap.needsUpdate=true;
    stage.classList.toggle('lift-ignition',plan.ignition>.1);
    env.tick(plan.time,0,plan);
    updateFlightUI(plan);
    renderer.render(scene,camera);
  }
  function launch(){
    if(flight)return;
    transition=null; controls.enabled=false; flight={time:0,playing:true,dirty:true,oldView:current};
    stage.dataset.flight='true';app.dataset.flight='true'; flightCaption.hidden=false;flightPlayer.hidden=false;
    shieldButton.hidden=true; annotation.hidden=true; model.setShield(0);lastFov=-1;
    lastPhase='';lastAltitude=-1;lastTime=-1;
    playbackButton();flightToggle.focus({preventScroll:true});
  }
  function exitFlight(){
    if(!flight)return;
    const old=flight.oldView;
    flight=null;stage.classList.remove('lift-ignition');delete stage.dataset.flight;delete stage.dataset.flightPhase;delete app.dataset.flight;
    flightCaption.hidden=true;flightPlayer.hidden=true; controls.enabled=true;
    exhaust.group.visible=false;exhaust.smoke.visible=false;station.visible=false;
    model.ground.visible=true;
    model.cabin.position.y=cabinY;model.setShield(shieldAmount);model.setLaunchClamps(null);
    annotation.hidden=toggleLabels.getAttribute('aria-pressed')!=='true';
    renderer.shadowMap.needsUpdate=true;resize();view(old,false);startFlight.focus({preventScroll:true});
  }
  startFlight.addEventListener('click',launch);
  flightExit.addEventListener('click',exitFlight);
  flightToggle.addEventListener('click',()=>{
    if(!flight)return;
    if(flight.time>=FLIGHT_DURATION){flight.time=0;flight.dirty=true;}
    flight.playing=!flight.playing;playbackButton();
  });
  $('#flight-restart').addEventListener('click',()=>{
    if(!flight)return;flight.time=0;flight.playing=true;flight.dirty=true;playbackButton();
  });
  flightSeek.addEventListener('input',()=>{
    if(!flight)return;
    flight.time=Number(flightSeek.value);flight.playing=false;flight.dirty=true;playbackButton();
  });
  renderer.domElement.addEventListener('webglcontextlost',e=>{
    e.preventDefault(); showGraphicsError(); loading.textContent='图形连接暂时中断，正在尝试恢复…';
  });
  renderer.domElement.addEventListener('webglcontextrestored',()=>{
    env.restore();renderer.shadowMap.needsUpdate=true; firstFrame=true; stage.dataset.state='restoring';
    if(flight)flight.dirty=true;
    $$('button[data-view],button[data-action],.scene-settings button,#ice-shield,#start-flight,#flight-player button,#flight-seek').forEach(b=>b.disabled=false);
    annotation.hidden=Boolean(flight)||toggleLabels.getAttribute('aria-pressed')!=='true';
    $('.scene-live span').textContent='实时渲染';
  });

  function resize() {
    width=Math.max(1,stage.clientWidth); height=Math.max(1,stage.clientHeight);
    if(flight){configureFlightFrame(sampleFlight(flight.time).fov);flight.dirty=true;}
    else {
      const frame=viewportFrame(width,height);
      camera.fov=frame.fov; camera.setViewOffset(width,height,frame.x,frame.y,width,height);
    }
    renderer.setSize(width,height,false);
  }
  const observer=new ResizeObserver(resize); observer.observe(stage); resize();

  function view(id, smooth=true) {
    const spec=VIEWS[id]; if(!spec) return;
    // Flush momentum from a previous drag so recall lands on the exact preset.
    const preserved=camera.position.clone();
    controls.enableDamping=false; controls.update();
    controls.enableDamping=true; camera.position.copy(preserved);
    controls.minDistance=spec.minDistance;
    current=id; stage.dataset.view=id;
    controls.maxPolarAngle=id==='cabin'?1.99:1.535;
    shieldButton.hidden=id!=='cabin';
    for (const button of viewButtons) button.setAttribute('aria-pressed',String(button.dataset.view===id));
    $('#fact-code').textContent=`${spec.code} / 03`;
    $('#fact-title').textContent=spec.title; $('#fact-subtitle').textContent=spec.subtitle;
    const shot=id==='cabin'&&shieldOpen?SHIELD_VIEW:spec;
    vTarget.fromArray(shot.target); vPos.fromArray(shot.offset);
    if(!smooth||animationPreference.matches){
      transition=null; controls.target.copy(vTarget); camera.position.copy(vTarget).add(vPos);
      controls.maxPolarAngle=polarLimit(current,controls.target.y,vPos.length());controls.update();
    } else {
      const oldSphere=new T.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
      const newSphere=new T.Spherical().setFromVector3(vPos);
      const delta=((newSphere.theta-oldSphere.theta+3*Math.PI)%(2*Math.PI))-Math.PI;
      newSphere.theta=oldSphere.theta+delta;
      transition={ start:performance.now(), from:controls.target.clone(), to:vTarget.clone(), a:oldSphere,b:newSphere };
    }
  }
  function dolly(multiplier) {
    transition=null;
    scratch.copy(camera.position).sub(controls.target);
    const length=T.MathUtils.clamp(scratch.length()*multiplier,controls.minDistance,controls.maxDistance);
    camera.position.copy(controls.target).add(scratch.setLength(length)); controls.update();
  }
  function nudge(radians, rise) {
    transition=null;
    sphere.setFromVector3(scratch.copy(camera.position).sub(controls.target));
    sphere.theta+=radians;
    sphere.phi=T.MathUtils.clamp(sphere.phi+rise,controls.minPolarAngle,controls.maxPolarAngle);
    camera.position.copy(controls.target).add(scratch.setFromSpherical(sphere)); controls.update();
  }
  controls.addEventListener('start',()=>{ transition=null; });
  viewButtons.forEach(button=>button.addEventListener('click',()=>view(button.dataset.view)));
  labelButtons.forEach(button=>button.addEventListener('click',()=>view(button.dataset.focus)));
  shieldButton.addEventListener('click',()=>{
    shieldOpen=!shieldOpen;
    shieldButton.setAttribute('aria-pressed',String(shieldOpen));
    shieldButton.querySelector('span').textContent=shieldOpen?'收起冰盾':'展开冰盾';
    view('cabin');
  });
  light.addEventListener('click',()=>{
    night=!night; light.setAttribute('aria-pressed',String(night));
    light.querySelector('span').textContent=night?'夜航':'海雾';
    light.querySelector('use').setAttribute('href',night?'#moon':'#sun');
  });
  toggleLabels.addEventListener('click',()=>{
    annotation.hidden=!annotation.hidden;
    toggleLabels.setAttribute('aria-pressed',String(!annotation.hidden));
  });
  $('[data-action=zoom-in]').addEventListener('click',()=>dolly(.82));
  $('[data-action=zoom-out]').addEventListener('click',()=>dolly(1/.82));
  $('[data-action=reset]').addEventListener('click',()=>view(current));
  const fullscreen=$('[data-action=fullscreen]');
  const inFullscreen=()=>document.fullscreenElement===stage||stage.classList.contains('fullscreen-fallback');
  function syncFullscreen(){
    fullscreen.setAttribute('aria-label',inFullscreen()?'退出全屏':'全屏');
    fullscreen.querySelector('use').setAttribute('href',inFullscreen()?'#shrink':'#expand');
    fullscreen.title=inFullscreen()?'退出全屏':'全屏';
  }
  fullscreen.addEventListener('click',async()=>{
    if(stage.classList.contains('fullscreen-fallback')) stage.classList.remove('fullscreen-fallback');
    else if(document.fullscreenElement===stage) await document.exitFullscreen();
    else { try { if(!stage.requestFullscreen) throw new Error(); await stage.requestFullscreen(); } catch { stage.classList.add('fullscreen-fallback'); } }
    syncFullscreen();
  });
  document.addEventListener('fullscreenchange',syncFullscreen);
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&stage.classList.contains('fullscreen-fallback')){stage.classList.remove('fullscreen-fallback');syncFullscreen();}
    else if(e.key==='Escape' && flight && !archive.open && !inFullscreen())exitFlight();
  });
  renderer.domElement.addEventListener('keydown',e=>{
    if(flight)return;
    const keys={'+':()=>dolly(.82),'=':()=>dolly(.82),'-':()=>dolly(1/.82),'0':()=>view(current),
      ArrowLeft:()=>nudge(-.115,0),ArrowRight:()=>nudge(.115,0),ArrowUp:()=>nudge(0,-.105),ArrowDown:()=>nudge(0,.105)};
    if (Object.hasOwn(keys,e.key)) { e.preventDefault(); keys[e.key](); }
  });
  const referenceDistance=new T.Vector3().fromArray(VIEWS.overview.offset).length();
  function updateOverlay() {
    const elevation=Math.round(90-controls.getPolarAngle()*180/Math.PI);
    const elLabel=`${elevation>=0?'+':'−'}${Math.abs(elevation)}°`;
    if(elRef.textContent!==elLabel)elRef.textContent=elLabel;
    const {azimuth,zoom}=orbitReadout(controls.getAzimuthalAngle(),camera.position.distanceTo(controls.target),referenceDistance);
    if(azRef.textContent!==azimuth)azRef.textContent=azimuth;
    if(magRef.textContent!==zoom)magRef.textContent=zoom;
    if(annotation.hidden) return;
    camera.updateMatrixWorld();
    for(const button of labelButtons){
      const name=button.dataset.pin;
      const active=(current==='overview' || (current===name)) && !(width<=740&&name==='cable');
      if(!active){button.hidden=true;continue;}
      scratch.copy(positions[name]).project(camera);
      const x=(scratch.x*.5+.5)*width,y=(.5-scratch.y*.5)*height;
      const left=name==='platform', margin=width<=740?(left?106:90):(left?219:202);
      const introEdge=width<=740 ? 245 : 58;
      const hidden=scratch.z>=1 || scratch.z<=-1 || y<introEdge || y>height-63 || (left?(x<margin||x>width-45):(x<Math.min(width*.42,410)||x>width-margin));
      button.hidden=hidden;
      if(!hidden){button.style.setProperty('--pin-x',`${x.toFixed(1)}px`);button.style.setProperty('--pin-y',`${y.toFixed(1)}px`);}
    }
  }
  view('overview',false);
  renderer.shadowMap.needsUpdate=true;
  function draw(time){
    if(stage.dataset.state==='error'||document.hidden)return;
    const elapsed=Math.max(0,(time-last)/1000), dt=Math.min(.045,elapsed); last=time;
    if(flight){
      if(flight.playing){
        flight.time=Math.min(FLIGHT_DURATION,flight.time+Math.min(elapsed,.22));
        if(flight.time>=FLIGHT_DURATION){flight.playing=false;playbackButton();}
        flight.dirty=true;
      }
      if(flight.dirty){ drawFlight(sampleFlight(flight.time));flight.dirty=false; }
      if(firstFrame){ firstFrame=false;loading.hidden=true;stage.dataset.state='ready'; }
      return;
    }
    if(transition){
      const k=T.MathUtils.clamp((time-transition.start)/860,0,1), eased=k*k*(3-2*k);
      const {a,b,from,to}=transition;
      sphere.set(Math.exp(T.MathUtils.lerp(Math.log(a.radius),Math.log(b.radius),eased)),T.MathUtils.lerp(a.phi,b.phi,eased),T.MathUtils.lerp(a.theta,b.theta,eased));
      controls.target.copy(from).lerp(to,eased); camera.position.copy(controls.target).add(scratch.setFromSpherical(sphere));
      if(k>=1)transition=null;
    }
    // Keep the current underside angle through the beginning of a transition,
    // but reapply hard camera/water limits at the destination or on user input.
    const dist=camera.position.distanceTo(controls.target);
    controls.maxPolarAngle=polarLimit(transition?'cabin':current,controls.target.y,dist);
    controls.update();
    if(camera.position.y<2.3){
      controls.maxPolarAngle=polarLimit(current,controls.target.y,camera.position.distanceTo(controls.target));
      controls.update();
    }
    nightAmount=animationPreference.matches?Number(night):T.MathUtils.lerp(nightAmount,Number(night),1-Math.exp(-dt*5.4));
    if(shieldAmount!==Number(shieldOpen)){
      const target=Number(shieldOpen);
      const next=animationPreference.matches?target:T.MathUtils.lerp(shieldAmount,target,1-Math.exp(-dt*6.2));
      shieldAmount=Math.abs(next-target)<.001?target:next;
      model.setShield(shieldAmount); renderer.shadowMap.needsUpdate=true;
    }
    env.tick(animationPreference.matches?0:(time-start)*.001,nightAmount);
    renderer.render(scene,camera); updateOverlay();
    if(firstFrame){ firstFrame=false; loading.hidden=true; stage.dataset.state='ready'; }
  }
  renderer.setAnimationLoop(draw);
}

try { init(); } catch (error) { showGraphicsError(error); }
