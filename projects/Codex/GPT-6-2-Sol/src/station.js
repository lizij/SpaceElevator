import * as T from 'three';
import { DOCK_HEIGHT } from './flight.js';
import { axis, directions, guideCenters } from './layout.js';

const TAU=2*Math.PI, V=(x,y,z)=>new T.Vector3(x,y,z);
const p=(r,a,y)=>V(r*Math.sin(a),y,r*Math.cos(a));
const level=DOCK_HEIGHT+39;

// plate-05 / design-43: twin circumference trusses, exposed radiating work decks,
// pale outboard spines and a clear, vertically aligned central capture well.
export function createStation() {
  const root=new T.Group(); root.name='orbital-station';root.visible=false;
  const base=new T.Group(); base.position.y=level;root.add(base);
  const material=(color,metalness=.54,roughness=.48)=>new T.MeshStandardMaterial({color,metalness,roughness});
  const m={
    steel:material(0x8998a2),light:material(0xd8d6ca),navy:material(0x243043),
    dark:material(0x323d48),mid:material(0x53636e),amber:material(0xa88e61),
    cells:material(0x283f59,.66,.39), trim:material(0xa4b4bf),
    lamp:new T.MeshStandardMaterial({ color:0xc1e9ff, emissive:0x78bbef,emissiveIntensity:1.3 }),
    signal:new T.MeshStandardMaterial({ color:0xef9771,emissive:0xfd4d20,emissiveIntensity:1.6 }),
  };
  const square=new T.BoxGeometry(), round=new T.CylinderGeometry(1,1,1,8), dummy=new T.Object3D();
  const up=V(0,1,0), batch=new Map();
  function add(g,geo,mat,p,s,yaw){
    const key=`${g.id}:${geo.id}:${mat.id}`;
    if(!batch.has(key))batch.set(key,{g,geo,mat,matrices:[]});
    dummy.position.copy(p);dummy.scale.set(...s);
    if(typeof yaw==='number')dummy.rotation.set(0,yaw,0);else dummy.quaternion.copy(yaw);
    dummy.updateMatrix();batch.get(key).matrices.push(dummy.matrix.clone());
  }
  const box=(g,pos,w,h,d,mat,yaw=0)=>add(g,square,mat,pos,[w,h,d],yaw);
  const drum=(g,pos,r,h,mat)=>add(g,round,mat,pos,[r,h,r],0);
  function tie(g,a,b,w,d,mat,pipe=false){
    const delta=b.clone().sub(a),n=delta.length();
    add(g,pipe?round:square,mat,a.clone().lerp(b,.5),[w,n,d],new T.Quaternion().setFromUnitVectors(up,delta.multiplyScalar(1/n)));
  }
  function lattice(ri,ro,y,depth,n,mat,start=0,end=TAU){
    for(let i=0;i<n;i++){
      const a=start+(end-start)*i/n,b=start+(end-start)*(i+1)/n;
      for(const r of [ri,ro]){
        tie(base,p(r,a,y),p(r,b,y),.47,.51,mat);
        tie(base,p(r,a,y-depth),p(r,b,y-depth),.33,.39,m.mid);
        tie(base,p(r,a,y),p(r,b,y-depth),.23,.24,m.steel);
        tie(base,p(r,a,y),p(r,a,y-depth),.30,.30,m.dark);
      }
      tie(base,p(ri,a,y),p(ro,a,y),.48,.59,m.steel);
      if(i%2===0)tie(base,p(ri,a,y-depth),p(ro,b,y),.16,.18,m.mid);
    }
  }
  lattice(32,36.9,4.2,2.05,64,m.steel);
  lattice(43.4,45.15,1.1,1.78,36,m.light,axis-.12,axis+TAU-.8);
  lattice(18.5,22.05,8.9,2.18,40,m.trim);
  lattice(8.8,10.85,-31.2,1.65,20,m.amber);
  lattice(9.0,10.7,-39.0,1.25,20,m.dark);
  lattice(8.9,10.9,-56.5,1.56,20,m.steel);
  for(let k=0;k<16;k++){
    const a=k*TAU/16+axis;
    const q=(r,y,x=0)=>p(r,a,y).add(p(x,a+Math.PI/2,0));
    for(const x of [-1,1]){
      tie(base,q(16.7,10.35,x*.94),q(49.1+(k%3)*2,1.3,x*.89),.43,.44,m.steel);
      tie(base,q(18.2,6.6,x*.97),q(49.1+(k%3)*2,.34,x*.9),.34,.42,m.dark);
      for(let j=0;j<9;j++)tie(base,q(21+j*3,9.5-j*.9,x*.94),q(24+j*3,6.05-j*.65,x*.94),.14,.17,m.mid);
    }
    box(base,q(27.8,5.1),2.48,1.13,11.76,k%3?m.light:m.mid,a);
    box(base,q(31,5.89),2.61,.41,4.86,m.amber,a);
    box(base,q(37.9,3.22),4.38,.72,4.29,m.steel,a);
    for(let j=-1;j<=1;j++)box(base,q(37.98,3.62,j*1.18),.62,.26,3.11,m.dark,a);
    if(k%3!==0){
      box(base,q(48,1.65),3.64,.22,12.88,k%4?m.cells:m.light,a);
      for(let j=-4;j<=4;j++)box(base,q(48+j*1.30,1.785),3.66,.043,.048,m.trim,a);
      box(base,q(54.51,1.64),3.81,.36,.24,m.steel,a);
      box(base,q(54.62,1.77),.38,.15,.17,k%2?m.lamp:m.signal,a);
    }
    for(const side of [-1,1]){
      tie(base,q(24.7,6.3,side*1.62),q(35.6,5.28,side*1.62),.13,.16,m.dark,true);
      for(const r of [26.1,28.3,30.45]) box(base,q(r,6.29,side*1.43),.38,.33,.69,r<29?m.steel:m.amber,a);
    }
    if(k%2===0){
      drum(base,q(23.9,7.43),1.66,2.8,m.light);
      drum(base,q(23.9,9.05),1.41,.61,m.mid);
      box(base,q(23.9,6.68,1.61),.33,.21,1.95,m.lamp,a);
    }
    const w=k%2===0?8.91:9.76;
    if(k%4===0){
      const r=20.5;
      box(base,q(r,10.17),2.61,1.29,1.43,m.dark,a);
      box(base,q(r,10.89),2.52,.21,1.33,m.light,a);
      for(const t of [-.72,0,.72])box(base,q(r+.735,10.54,t),.33,.18,.13,m.lamp,a);
    }
    box(base,q(w,-38.23),.74,1.1,.55,k%2?m.lamp:m.signal,a);
    if(k%4===0)tie(base,q(9.85,-35),q(8.35,-38.6),.33,.39,m.trim);
  }
  for(const a of directions){
    const q=(r,y,x=0)=>p(r,a,y).add(p(x,a+Math.PI/2,0));
    for(const side of [-1,1]){
      tie(base,q(13.9,-64,side*3.3),q(13.9,29.2,side*3.3),.72,.81,m.mid);
      tie(base,q(13.9,-22,side*3.2),q(32.2,3.4,side*2.05),.87,.88,m.steel);
      tie(base,q(14.1,24,side*3.15),q(29.5,6.62,side*3.42),.24,.23,m.steel,true);
      tie(base,q(14.4,-44,side*3.26),q(41.2,1,side*2.87),.14,.17,m.dark,true);
    }
    box(base,q(13.75,-22),5.42,82.3,4.74,m.navy,a);
    for(let j=0;j<15;j++){
      const y=-61+j*6.25;
      box(base,q(16.34,y),6.4,5.8,.79,y>1?m.light:m.mid,a);
      for(const x of [-1,1]){
        box(base,q(16.83,y,x*2.83),.32,5.7,.24,m.steel,a);
        if(y<2)box(base,q(13.9,y,x*2.89),.31,.29,4.32,m.trim,a);
      }
      if(j%3===0){
        box(base,q(14.62,y),7.35,.72,7.21,m.dark,a);
        box(base,q(16.62,y+.48),2.31,.15,.31,m.lamp,a);
      }
    }
    for(const y of [-68,-47,-29,18,31]){
      box(base,q(13.8,y),7.52,1.46,7.65,m.dark,a);
      box(base,q(13.81,y+.87),6.83,.27,7.04,m.trim,a);
      for(let j=0;j<3;j++)box(base,q(17.42,y,.9*(j-1)),.34,.23,.19,m.lamp,a);
    }
  }
  // The same four guide locations carry the same physical cabin through the station.
  for(const [x,z] of guideCenters){
    tie(root,V(x,155,z),V(x,1880,z),.084,.084,m.steel,true);
    for(const dx of [-1,1])for(const dz of [-1,1])
      tie(root,V(x+dx*.17,154,z+dz*.16),V(x+dx*.17,1880,z+dz*.16),.034,.034,m.dark,true);
  }
  for(const a of directions)for(const side of [-1,1])for(const mix of [-.45,.45]){
    const q=p(24,a,0).add(p(side*1.55+mix,a+Math.PI/2,0));
    tie(root,V(q.x,171,q.z),V(q.x,1511,q.z),.059,.059,m.mid,true);
  }
  for(const {g,geo,mat,matrices} of batch.values()){
    const mesh=new T.InstancedMesh(geo,mat,matrices.length);
    matrices.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix));mesh.computeBoundingSphere();
    mesh.receiveShadow=true;
    // Shadow-map depth is intentionally limited to the launch site.
    g.add(mesh);
  }
  return root;
}
