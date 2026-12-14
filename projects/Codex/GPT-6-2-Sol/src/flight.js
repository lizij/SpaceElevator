// Preview path in compressed scene space, not a real launch or an engineering simulation.
export const DOCK_HEIGHT=1631;
export const FLIGHT_DURATION=46;
export const PHASES=Object.freeze([
  { time:0, code:'01', title:'发射准备', english:'PRE-LAUNCH', detail:'四组导向机构已对准缆索，轿厢停在弹射台上方。' },
  { time:3.2, code:'02', title:'点火离台', english:'LIFTOFF', detail:'轿厢沿缆索离开发射井，海雾被尾焰照亮。' },
  { time:10.5, code:'03', title:'穿越云层', english:'ATMOSPHERIC ASCENT', detail:'跟随轿厢穿过云顶，海上基地逐渐消失在下方。' },
  { time:23, code:'04', title:'轨道爬升', english:'ORBITAL CLIMB', detail:'大气散射渐弱，地球弧面与同步轨道站进入视野。' },
  { time:34.5, code:'05', title:'接近船坞', english:'FINAL APPROACH', detail:'轿厢减速，对准轨道站下方的开放式接驳通道。' },
  { time:44, code:'06', title:'完成接驳', english:'DOCKED', detail:'运输舱已抵达轨道站。本次发射演示结束。' },
]);

const keys=[ // seconds, altitude, camera radius, azimuth, elevation, look-ahead, FOV
  [0,14.45,45,59,21,1.5,39],[3.2,14.45,34,54,12,1.4,40],
  [6.5,42,27,56,-10,1.7,48],[10.5,99,39,77,-11,3.6,43],
  [17,314,44,105,18,1.8,43],[23,685,55,124,26,2,46],
  [29.5,1105,64,143,30,2.3,46],[35.5,1546,112,157,-7,33,52],
  [39.5,1608,120,171,3,31,49],[44,DOCK_HEIGHT,109,167,17,24,46],
  [46,DOCK_HEIGHT,108,160.7,24,23,46],
];
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
export const ease=(a,b,v)=>{const x=clamp((v-a)/(b-a));return x*x*(3-2*x);};
// A monotone Hermite track retains motion through the camera marks without overshooting them.
function track(column,i,u) {
  const left=keys[i], right=keys[i+1], previous=keys[i-1], next=keys[i+2];
  const h=right[0]-left[0], a=left[column], b=right[column], slope=(b-a)/h;
  const join=(x,y)=>x*y<=0?0:2*x*y/(x+y);
  const m0=previous?join((a-previous[column])/(left[0]-previous[0]),slope):0;
  const m1=next?join(slope,(next[column]-b)/(next[0]-right[0])):0;
  const u2=u*u,u3=u2*u;
  return (2*u3-3*u2+1)*a+(u3-2*u2+u)*h*m0+(-2*u3+3*u2)*b+(u3-u2)*h*m1;
}
const kmTrack=[[14.45,0],[42,1.1],[99,7.5],[185,20],[314,75],[685,1150],[1105,11820],[1546,33500],[DOCK_HEIGHT,36000]];
function flightKm(y){
  const i=Math.min(kmTrack.length-2,Math.max(0,kmTrack.findLastIndex(a=>a[0]<=y)));
  const [a,ak]=kmTrack[i], [b,bk]=kmTrack[i+1];
  return lerp(ak,bk,(y-a)/(b-a));
}
export function sampleFlight(seconds) {
  const time=clamp(Number.isFinite(seconds)?seconds:0,0,FLIGHT_DURATION);
  const i=Math.min(keys.length-2,keys.findLastIndex(k=>time>=k[0]));
  const u=(time-keys[i][0])/(keys[i+1][0]-keys[i][0]);
  const altitude=track(1,i,u), radius=track(2,i,u);
  const azimuth=track(3,i,u)*Math.PI/180, elevation=track(4,i,u)*Math.PI/180;
  const lookAhead=track(5,i,u), fov=track(6,i,u);
  const ignition=ease(2.7,3.7,time)*(1-ease(8.4,12.1,time));
  const space=ease(235,1210,altitude), cloud=ease(112,186,altitude)*(1-ease(225,360,altitude));
  const atmospheric=ease(148,580,altitude);
  return {
    time, altitude, radius, azimuth, elevation, fov, lookAhead, ignition, space, cloud, atmospheric,
    sea:1-ease(155,315,altitude),
    altitudeKm:flightKm(altitude),
    phase:PHASES.findLast(p=>p.time<=time),
  };
}
