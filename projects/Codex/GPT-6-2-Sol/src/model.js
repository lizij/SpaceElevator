import * as T from 'three';
import { deckRadius, deckY, towerRadius, towerTop, collarY, cabinY, directions, guideCenters } from './layout.js';

const TAU=Math.PI*2, V=(x,y,z)=>new T.Vector3(x,y,z);
const p=(r,a,y=0)=>V(r*Math.sin(a),y,r*Math.cos(a));
const face=(r,a,y,side=0)=>p(r,a,y).add(p(side,a+Math.PI/2));
export function seedRandom(seed) {
  return () => { seed=(Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296; };
}

function surface() {
  const canvas=document.createElement('canvas'); canvas.width=canvas.height=256;
  const ctx=canvas.getContext('2d'), rand=seedRandom(51), im=ctx.createImageData(256,256);
  for(let y=0;y<256;y++) for(let x=0;x<256;x++) {
    const i=(y*256+x)*4, n=222+rand()*31+7*Math.sin(x*.097)*Math.cos(y*.042);
    im.data[i]=n; im.data[i+1]=n; im.data[i+2]=n; im.data[i+3]=255;
  }
  ctx.putImageData(im,0,0);
  for(let i=0;i<700;i++){
    ctx.fillStyle=rand()<.5?'#151d2221':'#fcf5dd29';
    ctx.fillRect(rand()*256,rand()*256,1+rand()*16,rand()*1.2);
  }
  const tex=new T.CanvasTexture(canvas); tex.colorSpace=T.SRGBColorSpace; tex.anisotropy=8; tex.wrapS=tex.wrapT=T.RepeatWrapping; return tex;
}

export function createModel() {
  const root=new T.Group(), platform=new T.Group(), cabin=new T.Group();
  const ground=new T.Group();root.add(ground,cabin);ground.add(platform); cabin.position.y=cabinY;
  const tex=surface(), rand=seedRandom(4012);
  const paint=(color, roughness=.76, metalness=.19, options={})=>new T.MeshStandardMaterial({color,map:tex,roughness,metalness,...options});
  const m={
    stone:paint(0x485651), shale:paint(0x3f4d48), sand:paint(0x645f58), paving:paint(0x515e61),
    dark:paint(0x232d32), void:paint(0x121d24), iron:paint(0x384750), steel:paint(0x5a666a), raw:paint(0x829095),
    grey:paint(0x969b96), pearl:paint(0xd6d8cf), pale:paint(0xf2f0e6), silver:paint(0xb8c6c9),
    deck:paint(0x43515a), marking:paint(0xababa0), ochre:paint(0x8f7450), yellow:paint(0xbb985c),
    red:paint(0xb3523f), blue:paint(0x477591), glass:paint(0x254651,.32,.24,{emissive:0x19343a,emissiveIntensity:.42}),
    roof:paint(0x28323c,.61,.30), seam:paint(0x444e55),
    lamp:paint(0xa4d5df,.43,0,{emissive:0x9ed9e9,emissiveIntensity:1.15}),
    beacon:paint(0xec7233,.6,0,{emissive:0xff632d,emissiveIntensity:2}),
  };
  const box=new T.BoxGeometry(), tube=new T.CylinderGeometry(1,1,1,8), plane=new T.PlaneGeometry();
  const dummy=new T.Object3D(), up=V(0,1,0), bucket=new Map();
  function put(group,geo,mat,position,scale,rotation){
    const key=[group.id,geo.id,mat.id].join('/');
    if(!bucket.has(key))bucket.set(key,{group,geo,mat,list:[]});
    dummy.position.copy(position); dummy.scale.set(...scale);
    if(typeof rotation==='number')dummy.rotation.set(0,rotation,0); else dummy.quaternion.copy(rotation);
    dummy.updateMatrix(); bucket.get(key).list.push(dummy.matrix.clone());
  }
  function block(g,pos,w,h,d,mat,yaw=0){put(g,box,mat,pos,[w,h,d],yaw);}
  function span(g,a,b,w,d,mat,round=false){
    const delta=b.clone().sub(a), len=delta.length(); if(len<.00001)return;
    put(g,round?tube:box,mat,a.clone().lerp(b,.5),[w,len,d],new T.Quaternion().setFromUnitVectors(up,delta.divideScalar(len)));
  }
  const strut=(a,b,w,d,mat)=>span(platform,a,b,w,d,mat);
  const cable=(a,b,r,mat=m.iron)=>span(platform,a,b,r,r,mat,true);
  function mesh(group,geometry,material,pos=V(0,0,0)){
    const o=new T.Mesh(geometry,material);o.position.copy(pos);o.castShadow=true;o.receiveShadow=true;group.add(o);return o;
  }
  function ring(g,ri,ro,bottom,top,mt,ms,segments=96,start=0,sweep=TAU){
    const shape=new T.BufferGeometry(), xyz=[], uv=[], normal=[], index=[];
    const edges=[[ri,top],[ro,top],[ro,bottom],[ri,bottom]];
    for(let j=0;j<4;j++){
      const first=index.length, startVertex=xyz.length/3;
      for(let i=0;i<=segments;i++){
        const a=start+sweep*i/segments,s=Math.sin(a),c=Math.cos(a);
        const norm=j===0?[0,1,0]:j===2?[0,-1,0]:j===1?[s,0,c]:[-s,0,-c];
        for(let k=0;k<2;k++){
          const [r,y]=edges[(j+k)%4];
          xyz.push(s*r,y,c*r);uv.push(i*Math.max(1,(ro+ri)*sweep/32)/segments,k);
          normal.push(...norm);
        }
        if(i<segments){const a=startVertex+2*i;index.push(a,a+3,a+2,a,a+1,a+3);}
      }
      shape.addGroup(first,index.length-first,j===0?0:1);
    }
    if(sweep<TAU-.001)for(const end of [0,1]){
      const a=start+sweep*end, base=xyz.length/3, first=index.length;
      for(const [i,[r,y]] of edges.entries()){
        xyz.push(r*Math.sin(a),y,r*Math.cos(a));uv.push(i===1||i===2?1:0,i<2?1:0);
        normal.push((end?1:-1)*Math.cos(a),0,(end?-1:1)*Math.sin(a));
      }
      index.push(...(end?[0,2,1,0,3,2]:[0,1,2,0,2,3]).map(i=>base+i));
      shape.addGroup(first,6,1);
    }
    shape.setAttribute('position',new T.Float32BufferAttribute(xyz,3));shape.setAttribute('normal',new T.Float32BufferAttribute(normal,3));
    shape.setAttribute('uv',new T.Float32BufferAttribute(uv,2));shape.setIndex(index);return mesh(g,shape,[mt,ms]);
  }
  // A tapered skin between two rectangular sections; normals stay hard at the seams.
  function tapered(g, locate, lower, upper, mat){
    const corners=([y,z,w,d])=>[[-w,-d],[w,-d],[w,d],[-w,d]].map(([x,l])=>locate(x,y,z+l));
    const pts=[...corners(lower),...corners(upper)], xyz=[], uv=[];
    for(const f of [[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7],[3,2,1,0]]){
      for(const ix of [0,2,1,0,3,2]){xyz.push(...pts[f[ix]].toArray());uv.push(...[[0,0],[1,0],[1,1],[0,1]][ix]);}
    }
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.computeVertexNormals();
    return mesh(g,geo,mat);
  }
  function drum(g,pos,r,h,mat,segments=16){ return mesh(g,new T.CylinderGeometry(r,r,h,segments),mat,pos); }
  function rail(g,a,b){
    const up=V(0,.83,0), n=Math.ceil(a.distanceTo(b)/3.1);
    span(g,a.clone().add(up),b.clone().add(up),.078,.078,m.raw);
    span(g,a.clone().addScaledVector(up,.46),b.clone().addScaledVector(up,.46),.051,.051,m.iron);
    for(let i=0;i<=n;i++){const q=a.clone().lerp(b,i/n);span(g,q,q.clone().add(up),.084,.084,m.raw);}
  }
  function label(g,pos,w,h,topline,sub,yaw=0,floor=false){
    const c=document.createElement('canvas'); c.width=512;c.height=192;const ctx=c.getContext('2d');
    ctx.textAlign='center';ctx.fillStyle=floor?'#d7c99d':'#33424b';ctx.font='bold 103px monospace'; ctx.fillText(topline,256,108,484);
    ctx.font='bold 30px monospace';ctx.fillText(sub,256,150,484);
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
    const o=new T.Mesh(plane,new T.MeshStandardMaterial({map,transparent:true,alphaTest:.4,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));
    o.position.copy(pos);o.rotation.order='YXZ';o.rotation.set(floor?-Math.PI/2:0,yaw,0);o.scale.set(w,h,1);g.add(o);
  }

  // plate-02: thin circular deck on piles, hollow center, three radial approaches.
  ring(platform,12,deckRadius,6.55,deckY,m.deck,m.iron);
  ring(platform,12.2,46.7,4.38,4.87,m.steel,m.dark);
  ring(platform,13,16.25,5.17,8.17,m.steel,m.dark);
  ring(platform,13.7,19.1,1.35,3.17,m.dark,m.void);
  for(const [r,y,w,mat] of [[32.9,deckY+.025,.11,m.marking],[38,deckY+.023,.14,m.yellow],[43.9,deckY+.022,.09,m.marking],[44.29,deckY+.025,.07,m.marking]]){
    ring(platform,r,r+w,y-.018,y,mat,mat);
  }
  for(let i=0;i<72;i++){
    const a=i*TAU/72,b=(i+1)*TAU/72,mid=(a+b)/2;
    strut(p(46.2,a,4.83),p(46.78,b,6.61),.21,.25,m.steel);
    strut(p(46.65,a,6.6),p(46.13,b,4.81),.12,.16,m.iron);
    block(platform,p(46.75,mid,6.18),.32,1.84,.68,m.raw,mid);
    const atBridge=directions.some(d=>Math.cos(mid-d)>.993);
    if(!atBridge){
      rail(platform,p(46.25,a,deckY),p(46.25,b,deckY));
      if(i%2===0)block(platform,p(41.4,mid,deckY+.035),.11,.058,2.4,m.marking,mid);
    }
    if(i%3===0){
      drum(platform,p(42.05,a,1.55),.98,7.2,m.dark,8);
      drum(platform,p(33.0,a,1.41),.81,6.5,m.iron,8);
      block(platform,p(46.7,a,7.13),.29,.24,.42,m.lamp,a);
    }
  }
  for(let i=0;i<36;i++){
    const a=i*TAU/36, d=p(14.6,a,7.03);
    block(platform,d,2.29,2.07,2.12,i%3===0?m.steel:m.iron,a);
    if(i%3===0)block(platform,p(14.1,a,8.17),1.0,.24,.76,m.lamp,a);
  }
  for(let i=0;i<3;i++){
    const a=directions[i];
    block(platform,p(77,a,6.83),12.0,1.48,65,m.iron,a);
    block(platform,p(77,a,7.67),11.72,.24,65,m.deck,a);
    block(platform,p(103,a,7.28),20,1.4,12,m.steel,a);
    // The bridge root reads as a continuous pale industrial gallery in design-06/08.
    block(platform,p(47.6,a,9.58),12.65,3.41,17.3,m.silver,a);
    block(platform,p(48.1,a,11.36),13.15,.35,17.61,m.pearl,a);
    block(platform,p(47.9,a,8.04),9.03,1.52,18.2,m.void,a);
    for(const side of [-1,1]){
      block(platform,face(47.7,a,10.59,side*6.37),.14,.39,16.79,m.iron,a);
      for(let j=0;j<8;j++){
        block(platform,face(40.6+j*2.08,a,11.59,side*5.45),1.03,.14,1.69,m.grey,a);
        block(platform,face(40.6+j*2.08,a,9.13,side*6.41),.095,.69,1.24,j%3===0?m.raw:m.iron,a);
      }
    }
    for(const s of [-1,1]){
      rail(platform,face(45,a,7.8,5.63*s),face(109,a,7.8,5.63*s));
      for(let j=0;j<9;j++)block(platform,face(47+j*6.64,a,7.805,s*3.94),.12,.035,4.17,m.marking,a);
      for(let j=0;j<5;j++){
        const r=54+j*12.4;
        block(platform,face(r,a,2.61,3.75*s),1.65,7.3,1.86,m.iron,a);
        strut(face(r,a,2.1,3.72*s),face(r+2.1,a,6.5,3.72*s),.55,.52,m.steel);
      }
    }
    label(platform, p(48.8,a,7.82),5.3,3.35,`0${i+1}`,'UEG / SE',a,true);
    block(platform,p(112,a,2.1),33,4.4,19,m.iron,a); // separate harbour terminal within each causeway
    block(platform,p(133,a,2.15),38,4.55,30,m.iron,a);
    block(platform,p(133,a,4.51),37.7,.24,29.7,m.paving,a);
    for (const side of [-1,1]){
      block(platform,face(133,a,4.65,side*18.62),.22,.084,29.4,m.marking,a);
      for(let bay=0;bay<5;bay++){
        const rr=122.5+bay*5.18;
        block(platform,face(rr,a,3.21,side*19.08),.64,3.01,.82,m.steel,a);
        if(bay!==2){
          block(platform,face(rr,a,5.1,side*13.09),5.81,.99,3.28,m.raw,a);
          block(platform,face(rr,a,5.65,side*13.09),5.97,.13,3.42,m.iron,a);
        }
      }
    }
    block(platform,p(112,a,4.43),32.5,.32,18.4,m.steel,a);
    for(let j=-2;j<=2;j++){
      const side=j*4.8;
      block(platform,face(116,a,5.24,side),3.95,1.35,3.42,[m.grey,m.iron,m.steel,m.raw,m.dark][j+2],a);
    }
    const sideAngle=a+Math.PI/3;
    // Outer breakwater has open commissioning gaps, not a solid island.
    ring(platform,85,88.25,.45,1.95,m.steel,m.iron,23,sideAngle-.47,.86);
    ring(platform,86.0,86.32,1.95,2.24,m.raw,m.steel,23,sideAngle-.47,.86);
    for(const angle of [sideAngle-.47,sideAngle+.39]){
      drum(platform,p(86.4,angle,1.11),2.16,2.72,m.steel,9);
      block(platform,p(86.4,angle,2.64),.32,.65,.31,m.beacon,angle);
    }
  }

  // design-06/07: artificial shoreline and asymmetric port apron behind the rear bridge.
  // Polygon edges vary rather than making more identical free-floating rings.
  function shore(points,mat,topLift){
    const shape=new T.Shape();shape.moveTo(points[0][0],-points[0][1]);
    for(const [x,z] of points.slice(1))shape.lineTo(x,-z);shape.closePath();
    const geo=new T.ExtrudeGeometry(shape,{depth:topLift+1.9,bevelEnabled:true,bevelThickness:.6,bevelSize:.79,bevelSegments:1,steps:1});
    const object=mesh(platform,geo,mat);object.rotation.x=-Math.PI/2;object.position.y=-1.9;
    return object;
  }
  const a=directions[0], coastal=(r,x)=>{const q=face(r,a,0,x);return [q.x,q.z];};
  shore([[113,-31],[118,-45],[132,-51],[134,-70],[151,-90],[176,-92],[191,-60],[200,-30],[186,9],[165,38],[144,39],[127,12],[119,4]].map(([r,x])=>coastal(r,x)),[m.stone,m.iron],2.5);
  shore([[116,-30],[120,-40],[144,-42],[164,-34],[172,-16],[163,27],[143,31],[125,8],[121,5]].map(([r,x])=>coastal(r,x)),[m.paving,m.sand],3.12);
  shore([[139,-61],[143,-75],[161,-86],[175,-83],[180,-73],[167,-60],[155,-57]].map(([r,x])=>coastal(r,x)),[m.shale,m.iron],3.33);
  shore([[154,-23],[163,-38],[177,-38],[188,-24],[182,-13],[172,-2],[159,-9]].map(([r,x])=>coastal(r,x)),[m.stone,m.sand],3.05);
  for(const side of [-1,1]){
    block(platform,face(143,a,3.45,side*12.1),.16,.04,45,m.marking,a);
    for(let k=0;k<13;k++)block(platform,face(122+k*3.25,a,3.45,side*4.25),.12,.032,1.36,m.marking,a);
  }
  for(let i=0;i<4;i++){
    const r=127+i*8.32, x=-23+(i%2?.25:0);
    block(platform,face(r,a,4.32,x),7.1,2.03,7.6,m.iron,a);
    block(platform,face(r,a,5.46,x),7.42,.29,7.84,m.silver,a);
    block(platform,face(r,a,4.86,x+3.62),.15,.62,5.49,m.glass,a);
  }
  for(const [r,x,w] of [[141,31,12],[151,37,9],[135,-32,13],[165,-20,10]]){
    block(platform,face(r,a,2.41,x),w,2.7,4.7,m.iron,a);
    block(platform,face(r,a,3.86,x),w+.3,.2,4.99,m.raw,a);
  }
  const shoreRand=seedRandom(142);
  for(let i=0;i<98;i++){
    const r=148+shoreRand()*31, x=-35-shoreRand()*34;
    const q=face(r,a,2.83,x), h=.35+shoreRand()*1.32;
    drum(platform,q.add(V(0,h/2,0)),.54+shoreRand()*1.43,h,i%3?m.stone:m.raw,5);
  }
  for(let i=0;i<6;i++){
    const [r,x]=[154+(i%3)*6.2,-17+Math.floor(i/3)*8];
    block(platform,face(r,a,4.22,x),4.35,1.27,4.31,m.iron,a);
    block(platform,face(r,a,4.97,x),4.69,.23,4.59,i%2?m.pearl:m.grey,a);
    block(platform,face(r,a,5.2,x),1.77,.24,2.65,m.steel,a);
  }
  const dockAngle=directions[1]-.56;
  for(const [r,x,l] of [[92,-3,18],[107,4,22],[112,-6,23]]){
    block(platform,face(r,dockAngle,1.91,x),5.05,2.32,l,m.iron,dockAngle);
    block(platform,face(r,dockAngle,3.19,x),4.90,.27,l-.21,m.raw,dockAngle);
    for(let i=0;i<4;i++){
      const q=face(r-l*.4+i*l*.245,dockAngle,1.30,x-2.61);
      block(platform,q,.6,2.31,.7,m.dark,dockAngle);
      block(platform,face(r-l*.4+i*l*.245,dockAngle,.31,x+1.44),.71,2.87,.94,m.dark,dockAngle);
      strut(q.clone().add(V(0,-1.3,0)),q.clone().add(p(3.64,dockAngle+Math.PI/2,1.36)),.18,.2,m.iron);
    }
  }
  function ship(r,a,yaw,l){
    const o=p(r,a,0), q=(x,y,z)=>o.clone().add(face(z,yaw,y,x));
    tapered(platform,q,[.01,0,1.33,l*.45],[.75,.22,1.58,l*.5],m.dark);
    block(platform,q(0,.82,0),3.13,.22,l*.96,m.raw,yaw);
    block(platform,q(0,1.35,-l*.20),2.53,1.06,l*.32,m.silver,yaw);
    block(platform,q(0,1.64,-l*.034),2.25,.38,.12,m.glass,yaw);
    block(platform,q(0,2.05,-l*.20),2.29,.36,1.4,m.grey,yaw);
    block(platform,q(0,2.42,-l*.27),.30,.81,.28,m.iron,yaw);
    block(platform,q(0,2.93,-l*.27),.22,.19,.21,m.beacon,yaw);
  }
  ship(64,directions[0]+1.03,1.6,7.1); ship(78,directions[2]+.28,-.64,8.7); ship(91,directions[1]-.50,dockAngle,9.8);

  // plate-02: three independent outer towers. Continuous central access spine,
  // paired open lattice faces, decks, outward feet and fan-shaped stays.
  for(let i=0;i<3;i++){
    const tower=new T.Group();tower.name=`main-tower-${i+1}`;ground.add(tower);
    const a=directions[i];
    const q=(x,y,z)=>face(towerRadius+z,a,y,x);
    const b=(x,y,z,w,h,d,mat)=>block(tower,q(x,y,z),w,h,d,mat,a);
    const s=(x1,y1,z1,x2,y2,z2,w,d,mat)=>span(tower,q(x1,y1,z1),q(x2,y2,z2),w,d,mat);
    b(0,8.78,1,9.65,2,9.1,m.iron);
    b(0,12.81,-.87,5.15,9.0,6.1,m.dark);
    b(0,43.22,0,2.72,43.4,2.55,m.iron);
    // Long pale face plates and dark lattice strips (design-08/11), not uniformly open pylons.
    for(const z of [-1,1]) for(let tier=0;tier<7;tier++){
      const y=30.6+tier*4.71, cladding=i===0&&z===-1?(tier%2?m.steel:m.iron):(tier%3?m.silver:m.pearl);
      b(0,y+2.29,z*2.34,3.71,4.51,.28,cladding);
      b(0,y+.16,z*2.505,2.82,.095,.065,m.iron);
      for(const x of [-1,1]){
        b(x*1.44,y+2.32,z*2.54,.119,4.41,.098,m.raw);
        if(tier%2===0)b(x*1.28,y+.54,z*2.55,.14,.235,.097,m.iron);
      }
    }
    for(const side of [-1,1])for(let j=0;j<10;j++){
      const y=31.6+j*3.22;
      b(side*2.48,y,-1.14,.28,3.01,1.04,(j+i)%3?m.raw:m.silver);
      b(side*2.48,y,1.42,.29,3.02,.49,(j+i)%3?m.steel:m.grey);
    }
    tapered(tower,q,[9.42,5.26,3.62,7.17],[collarY-.18,1.45,2.13,1.91],m.silver);
    tapered(tower,q,[8.98,-1.6,2.33,2.33],[collarY-.2,-1.22,1.63,1.35],m.steel);
    b(0,11.10,-3.88,2.61,3.59,.17,m.dark);
    b(0,13.08,-3.99,3.26,.67,.32,m.raw);
    for(const aSide of [-1,1]){
      s(aSide*2.91,9.63,11.92,aSide*1.97,collarY-.28,2.62,.23,.24,m.steel);
      s(aSide*2.36,10.01,12.12,aSide*1.63,collarY-.36,2.9,.17,.16,m.pearl);
      b(aSide*2.83,11.64,6.55,.31,3.55,2.7,m.raw);
      for(let j=0;j<4;j++)b(aSide*3.03,10.4+j*.64,6.51,.125,.27,2.06,m.iron);
    }
    for(const x of [-1,1])for(const z of [-1,1]){
      s(x*2.36,11.4,z*2.2,x*2.06,towerTop,z*1.92,.59,.62,m.raw);
      s(x*2.72,16.1,z*2.25,x*2.4,64,z*2,.115,.16,m.iron);
    }
    for(let j=0;j<18;j++){
      const y=13+j*2.92, tier=(j===5||j===11||j===17);
      for(const t of [-1,1]){
        s(-2.23,y,t*2.16,2.23,y,t*2.16,.245,.3,m.steel);
        s(t*2.22,y,-2.10,t*2.22,y,2.10,.225,.275,m.raw);
        if(j<17){
          const l=j%2===0?1:-1;
          s(-2.22*l,y,t*2.155,2.22*l,y+2.92,t*2.155,.19,.19,m.steel);
          s(t*2.21,y,-2.10*l,t*2.21,y+2.92,2.1*l,.16,.185,m.steel);
        }
      }
      // Stacked access cladding on two faces; slender gaps reveal the spine.
      for(const x of [-1,1]){
        b(x*1.18,y+1.42,2.21,.85,2.69,.31,j%4===0?m.grey:m.raw);
        b(x*2.28,y+1.33,-.74,.26,2.47,.75,j%3===0?m.steel:m.grey);
        if(j%2===0&&y<29)b(x*1.13,y+.34,2.42,.67,.10,.095,m.iron);
      }
      if(tier){
        b(0,y,0,6.66,.52,6.15,m.iron);
        for(const x of [-1,1]){
          rail(tower,q(x*3.08,y+.27,-2.95),q(x*3.08,y+.27,2.95));
          rail(tower,q(-3.06,y+.27,x*2.96),q(3.06,y+.27,x*2.96));
          b(x*2.88,y+.54,2.86,.22,.24,.22,m.beacon);
        }
      }
    }
    for(const side of [-1,1]){
      s(side*3.36,9.85,15.14,side*2.21,collarY+.2,2.02,2.06,2.22,m.raw);
      s(side*3.86,10.17,15.04,side*2.77,collarY+.23,2.11,.34,.4,m.iron);
      s(side*3.84,13.04,13.05,side*2.73,collarY,2.5,.20,.20,m.steel);
      b(side*3.38,9.14,15.02,3.65,2.42,3.81,m.iron);
      for(let j=0;j<5;j++){
        const y=12.2+j*2.94,z=15.14-(y-9.85)*.68;
        b(side*(3.34-(y-9.85)*.057),y,z,1.5,.24,.77,m.steel);
      }
      for(let j=0;j<3;j++){
        const hi=q(side*(2.4+j*.31),collarY+1+j*1.35,2.34), low=face(50+j*13.8,a,7.4,side*(5.34+j*.21));
        // Two spans introduce a restrained catenary appearance at long range.
        const mid=hi.clone().lerp(low,.56).add(V(0,-1.0,0));
        span(tower,hi,mid,.072,.072,j%2?m.iron:m.steel,true);
        span(tower,mid,low,.072,.072,j%2?m.iron:m.steel,true);
      }
      for(const offset of [-.45,.45]){
        const x=side*1.55+offset;
        span(tower,q(x,towerTop-.25,0),q(x,172,0),.115,.115,m.iron,true);
      }
    }
    for(const z of [-1,1]){
      s(-3.63,towerTop+13,z*1.35,3.63,towerTop+13,z*1.35,.32,.26,m.raw);
      s(-2.55,towerTop,-z*.45,-2.55,towerTop+15,-z*.45,.13,.16,m.raw);
      s(2.55,towerTop,-z*.45,2.55,towerTop+15,-z*.45,.13,.16,m.iron);
    }
    label(tower,q(0,towerTop-6.85,2.42),1.7,1.5,`0${i+1}`,'TOWER',a);
  }
  ring(platform,towerRadius-2.05,towerRadius+2.05,collarY-.55,collarY,m.steel,m.dark,42);
  ring(platform,towerRadius-1.94,towerRadius+1.94,collarY-2.16,collarY-1.95,m.steel,m.iron,42);
  for(let i=0;i<42;i++){
    const a=i*TAU/42,b=(i+1)*TAU/42;
    strut(p(towerRadius+1.97,a,collarY-1.96),p(towerRadius+2.05,b,collarY-.53),.155,.18,m.raw);
    strut(p(towerRadius+2.05,a,collarY-.54),p(towerRadius+2.00,b,collarY-1.96),.12,.12,m.iron);
    rail(platform,p(towerRadius+1.95,a,collarY),p(towerRadius+1.95,b,collarY));
  }

  // Outer tie ring above the column heads (visible above the solid towers in design-06).
  ring(platform,towerRadius-1.26,towerRadius+1.25,80.68,81.14,m.raw,m.iron,36);
  for(let i=0;i<3;i++){
    const a=directions[i];
    strut(p(towerRadius-2.9,a,80.4),p(towerRadius+3.33,a,80.4),.54,.53,m.steel);
    strut(p(towerRadius-2.8,a,80.25),p(towerRadius-.3,a,77.47),.23,.21,m.raw);
    for(const side of [-1,1])block(platform,face(towerRadius,a,81.29,side*2.35),.36,.27,.42,m.raw,a);
  }

  // plate-03 / design-21~23: 3 × 4 launcher towers. Tall, slim cages with pale flank armor.
  for(let k=0;k<3;k++)for(let i=0;i<4;i++){
    const a=directions[k]+[-.49,-.19,.19,.49][i], r=i===0||i===3?14.65:15.55;
    const launcher=new T.Group();launcher.name=`launcher-${k+1}-${i+1}`;ground.add(launcher);
    const q=(x,y,z)=>face(r+z,a,y,x), top=27.4+(i===1||i===2?1.3:0);
    const b=(x,y,z,w,h,d,mat)=>block(launcher,q(x,y,z),w,h,d,mat,a);
    const s=(x1,y1,z1,x2,y2,z2,w,d,mat)=>span(launcher,q(x1,y1,z1),q(x2,y2,z2),w,d,mat);
    b(0,8.1,0,2.8,2.41,3.6,m.dark);
    for(const x of [-1,1])for(const z of [-1,1]) s(x*.83,8.8,z*1.05,x*.82,top,z*.96,.24,.26,m.steel);
    for(let j=0;j<9;j++){
      const y=9.12+j*(top-9.12)/8;
      s(-.87,y,-1.04,.87,y,-1.04,.17,.20,m.raw);
      if(j<8)s(-.83,y,-1.04,.83,y+(top-9.12)/8,-1.04,.10,.13,m.steel);
      if(j<8)for(const x of [-1,1])b(x*.89,y+1.03,.05,.19,2.03,1.87,j%3?m.grey:m.raw);
    }
    b(0,top,.05,2.12,.48,2.36,m.dark);
    for(let j=0;j<5;j++){
      const y=10.28+j*3.88;
      b(-.51,y,1.08,.13,3.34,.17,m.steel);
      b(.55,y,1.07,.13,3.34,.14,m.steel);
      b(0,y+.51,1.10,.97,.18,.16,m.raw);
      if(j%2===0)b(.33,y-1.32,-1.15,.29,.19,.26,m.beacon);
    }
    for(const x of [-1,1]) s(x*.48,9.6,-1.23,x*.48,top,-1.23,.102,.11,m.silver);
    const y0=13.3+i*.63;
    s(0,y0,-1.22,0,y0+2.5,-4.06,.31,.32,m.steel);
    s(0,y0+2.5,-4.06,0,y0+1.2,-5.11,.195,.22,m.ochre);
    span(launcher,q(.48,y0-1.74,-.97),q(0,y0+1.65,-3.65),.125,.125,m.silver,true);
  }

  // plate-03's launch cradle: a separate chamfered grating over the well,
  // suspended by opposed booster arms, not an extension of the circular deck.
  const cradleY=11.2;
  drum(platform,V(0,cradleY-.28,0),6.04,.46,m.iron,8);
  drum(platform,V(0,cradleY,0),5.86,.14,m.steel,8);
  block(platform,V(0,cradleY+.084,0),8.17,.075,5.05,m.raw);
  for(const x of [-1,1]){
    block(platform,V(x*2.09,cradleY+.137,0),1.64,.031,4.02,m.dark);
    for(let j=-6;j<=6;j++)block(platform,V(x*2.09,cradleY+.16,j*.295),1.56,.028,.048,m.steel);
    for(const z of [-1,1])block(platform,V(x*3.82,cradleY+.17,z*2.24),.38,.10,.79,m.yellow);
  }
  for(const a of [.19,.19+Math.PI,-.80,-.80+Math.PI]){
    const upper=p(12.24,a,14.62), knee=p(8.73,a,12.37), foot=p(5.13,a,cradleY-.31);
    cable(upper,knee,.31,m.iron);cable(knee,foot,.163,m.silver);
    strut(p(11.96,a,10.22),p(10.33,a,13.26),.36,.49,m.steel);
  }

  // design-22/23: a pair of reinforced moving cylinders on each guided grip.
  const clamps=[], clampAxis=V(0,0,0), clampTip=V(0,0,0), clampY=14.45;
  for(const [x,z] of guideCenters){
    const a=Math.atan2(x,z), y=a+Math.PI/2;
    const q=(r,h,t=0)=>p(r,a,h).add(p(t,y));
    block(platform,q(11.72,13.69),1.42,2.38,1.24,m.iron,a);
    block(platform,q(11.12,13.52),.96,1.22,.39,m.steel,a);
    for(const sign of [-1,1]){
      const piston=mesh(platform,tube,m.silver), caseMesh=mesh(platform,tube,m.iron);
      const tip=q(Math.hypot(x,z)+.91,clampY-.34,.36*sign);
      const foot=q(11.96,13.87+sign*.52,.69*sign);
      const rest=q(10.89,15.36+sign*.89,.55*sign);
      clamps.push({piston,caseMesh,tip,foot,rest});
    }
    for(const sign of [-1,1])block(platform,q(11.32,14.47,sign*.49),.16,.20,.24,m.beacon,a);
  }
  function orientArm(part,from,to,thickness){
    clampAxis.copy(to).sub(from);part.position.copy(from).lerp(to,.5);
    part.scale.set(thickness,clampAxis.length(),thickness);
    part.quaternion.setFromUnitVectors(up,clampAxis.normalize());
  }
  let prevClamps=NaN;
  function setLaunchClamps(time){
    const release=time===null?1:T.MathUtils.smoothstep(time,2.85,4.65);
    if(release===prevClamps)return;prevClamps=release;
    for(const {piston,caseMesh,tip,foot,rest} of clamps){
      clampTip.copy(tip).lerp(rest,release);
      orientArm(piston,foot,clampTip,.21);clampTip.lerp(foot,.47);
      orientArm(caseMesh,foot,clampTip,.32);
    }
  }
  setLaunchClamps(null);

  // Cargo apron, service buildings, pipes and cranes provide known-scale cues.
  for(let i=0;i<41;i++){
    const a=i*TAU/41,r=32.8+rand()*6,nearRoad=directions.some(d=>Math.cos(a-d)>.977);
    if(nearRoad)continue;
    const type=rand();
    if(type<.32){
      block(platform,p(r,a,deckY+1.11),3.7,2.2,3.1,m.iron,a);
      block(platform,p(r,a,deckY+2.23),3.86,.4,3.2,m.grey,a);
      for(let j=-1;j<=1;j++)block(platform,face(r+1.61,a,deckY+1.4,j*.97),.73,.36,.15,m.glass,a);
    } else {
      for(let j=0;j<2+(i%2);j++){
        const z=r+j*1.22,slot=face(z,a,deckY+.42,(rand()-.5)*1.78);
        block(platform,slot,1.68,.84,1.14,[m.grey,m.ochre,m.iron,m.red,m.steel][(i+j)%5],a);
      }
    }
    if(i%3===0){
      const d=face(44.7,a,deckY,0);
      strut(d,d.clone().add(V(0,5.6,0)),.12,.12,m.steel);
      block(platform,d.clone().add(V(0,5.55,0)),.75,.19,.23,m.lamp,a);
    }
  }
  for(let i=0;i<5;i++){
    const a=.64+i*TAU/5;const q=(r,y,x=0)=>face(38+r,a,deckY+y,x);
    block(platform,q(0,.51),2.13,1.02,2.4,m.steel,a);
    for(const s of [-1,1]){
      strut(q(0,.9,s*.38),q(.25,6.5,s*.19),.16,.17,m.yellow);
      strut(q(.25,6.5,s*.19),q(6.1,7.14,s*.13),.16,.19,m.yellow);
      strut(q(0,4.05,s*.38),q(6.1,7.14,s*.13),.10,.12,m.ochre);
    }
    cable(q(6,7.06),q(6,1.26),.04);block(platform,q(6,1.15),.41,.26,.3,m.yellow,a);
  }

  // design-31, 34, 35: low chamfered rectangular shell, dark roof, four outboard grips.
  function cabinShell(layers,mat,owner=cabin,origin=V(0,0,0)){
    const xyz=[], uv=[], ids=[];
    for(const [y,w,d,c] of layers){
      for(const [x,z] of [[-w+c,d],[-w,d-c],[-w,-d+c],[-w+c,-d],[w-c,-d],[w,-d+c],[w,d-c],[w-c,d]]){
        xyz.push(x,y,z);uv.push((x+6)/12,(z+5)/10);
      }
    }
    for(let j=0;j<layers.length-1;j++)for(let i=0;i<8;i++){
      const a=j*8+i,b=j*8+(i+1)%8;ids.push(a,b+8,b,a,a+8,b+8);
    }
    const top=(layers.length-1)*8;
    for(let i=1;i<7;i++){ids.push(0,i,i+1,top,top+i+1,top+i);}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ids);
    const flat=g.toNonIndexed();flat.computeVertexNormals();g.dispose();
    const coords=flat.getAttribute('position'), n=flat.getAttribute('normal'), mapUV=flat.getAttribute('uv');
    for(let i=0;i<coords.count;i++){
      const {x,y,z}=V(n.getX(i),n.getY(i),n.getZ(i));
      const [a,b]=Math.abs(y)>.53?[coords.getX(i),coords.getZ(i)]:Math.abs(x)>Math.abs(z)?[coords.getZ(i),coords.getY(i)]:[coords.getX(i),coords.getY(i)];
      mapUV.setXY(i, a*.49,b*.49);
    }
    return mesh(owner,flat,mat,origin);
  }
  cabinShell([[-1.48,3.88,2.52,.44],[-.94,4.56,3.02,.58],[.66,4.62,3.07,.60],[1.49,3.71,2.51,.48]],m.pearl);
  cabinShell([[-1.73,3.55,2.4,.40],[-1.42,3.93,2.59,.46]],m.dark);
  cabinShell([[1.505,3.35,2.12,.14],[1.65,3.26,2.05,.15]],m.roof);
  for(const x of [-2.04,-.68,.68,2.04]){
    block(cabin,V(x,1.657,0),.025,.017,3.59,m.seam);
    for(const z of [-1,1])block(cabin,V(x,1.66,z*1.75),.18,.022,.17,m.steel);
  }
  block(cabin,V(0,1.658,0),6.03,.015,.022,m.seam);
  for(const z of [-1,1]){
    block(cabin,V(0,1.658,z*1.99),5.86,.014,.034,m.iron);
    for(const x of [-1,1])span(cabin,V(x*3.53,1.52,z*1.89),V(x*4.06,1.08,z*2.54),.089,.105,m.silver);
  }
  for(const x of [-2.7,2.7])for(const z of [-1.63,1.63])drum(cabin,V(x,1.669,z),.18,.07,m.blue,12);
  for(const z of [-1,1]){
    const a=z<0?Math.PI:0;
    block(cabin,V(0,-.045,z*3.091),7.96,.077,.084,m.seam,a);
    block(cabin,V(0,.313,z*3.078),7.71,.40,.12,m.pale,a);
    for(const x of [-3.44,-3.02,-2.60,-1.68,-1.39,-1.10,-.81,-.29,.02,.33,.64,1.37,1.66,1.95,2.97,3.39]){
      block(cabin,V(x,.322,z*3.15),.154,.12,.033,m.void,a);
      block(cabin,V(x,.334,z*3.17),.11,.079,.013,Math.abs(x)>.9?m.glass:m.dark,a);
    }
    for(let k=0;k<4;k++){
      const x=(k-1.5)*1.73;
      block(cabin,V(x,-.53,z*3.079),1.6,.56,.151,m.silver,a);
      block(cabin,V(x,-.56,z*3.167),1.41,.416,.03,k%2?m.pearl:m.grey,a);
      block(cabin,V(x-.84,-.38,z*3.163),.1,.80,.057,m.raw,a);
      block(cabin,V(x-.84,-.26,z*3.205),.139,.184,.044,m.ochre,a);
    }
    for(const x of [-3.67,-2.01,2.01,3.67])block(cabin,V(x,-.223,z*3.159),.325,.066,.031,m.red,a);
    for(const x of [-1,1]){
      block(cabin,V(x*3.23,.41,z*3.177),.27,.131,.068,m.lamp,a);
      const end=V(x*3.6,1.44,z*2.36),foot=V(x*4.25,.77,z*2.93);
      span(cabin,end,foot,.27,.23,m.pale);
    }
    label(cabin,V(.99,-.50,z*3.188),1.42,.48,'UEG','LIFT CAR / 01',a);
    span(cabin,V(-3.06,1.33,z*2.58),V(3.06,1.33,z*2.58),.18,.34,m.void);
  }
  for(const x of [-1,1]){
    for(let i=-2;i<=2;i++){
      block(cabin,V(x*4.639,-.08,i*.88),.11,1.46,.82,i%2?m.pale:m.silver);
      block(cabin,V(x*4.712,.28,i*.88),.06,.39,.58,i%2?m.iron:m.glass);
    }
    block(cabin,V(x*4.68,-.65,0),.10,.09,3.39,m.ochre);
  }
  for(const [x,z] of guideCenters){
    const sx=Math.sign(x),sz=Math.sign(z), q=(ox,y,oz)=>V(x+ox*sx,y,z+oz*sz);
    cable(V(x,-2.2,z),V(x,172,z),.045,m.dark);
    for(const dx of [-1,1])for(const dz of [-1,1]) cable(V(x+dx*.17,1,z+dz*.16),V(x+dx*.17,155,z+dz*.16),.036,m.iron);
    const origin=V(x,0,z);
    cabinShell([[-1.27,.76,.67,.16],[-1.10,.965,.78,.17],[.89,.965,.78,.18],[1.19,.855,.69,.18]],m.pale,cabin,origin);
    block(cabin,q(0,-.06,.777),1.34,1.62,.114,m.iron);
    block(cabin,q(0,-.09,.846),.94,1.36,.065,m.pearl);
    block(cabin,q(0,-.07,.886),.61,.96,.026,m.silver);
    for(const edge of [-1,1]){
      block(cabin,q(edge*.51,-.06,.865),.142,1.41,.078,m.raw);
      block(cabin,q(edge*.55,.57,.917),.226,.127,.043,m.steel);
    }
    block(cabin,q(.17,1.224,.045),1.23,.094,1.20,m.roof);
    for(let j=-2;j<=2;j++)block(cabin,q(.32,1.283,j*.187),.73,.041,.067,m.steel);
    block(cabin,q(.965,-.13,0),.063,1.36,1.06,m.silver);
    block(cabin,q(.995,-.14,.02),.04,.97,.492,m.pearl);
    cabinShell([[-1.38,.78,.62,.17],[-1.24,.87,.718,.17]],m.dark,cabin,origin);
    drum(cabin,q(0,-1.414,0),.46,.19,m.iron,14);
    drum(cabin,q(0,-1.516,0),.36,.03,m.void,14);
    block(cabin,q(.36,1.63,.12),.94,.88,.92,m.steel);
    drum(cabin,q(0,1.97,0),.43,.48,m.iron,12);
    drum(cabin,q(0,2.22,0),.34,.12,m.silver,12);
    for(const n of [-1,0,1])block(cabin,q(n*.23,-1.91,0),.162,1.16+.17*(1-Math.abs(n)),.42,m.ochre);
    for(const n of [-1,1])span(cabin,q(n*.66,-1.07,.28),q(n*.30,-2.33,.13),.105,.11,m.steel);
    for(const faceDir of [-1,1]){
      span(cabin,q(-.75,-.79,faceDir*.71),q(-1.81,-.37,-.54),.19,.21,m.steel);
      span(cabin,q(-.75,.68,faceDir*.57),q(-1.76,.81,-.68),.23,.22,m.silver);
      span(cabin,q(-.80,-.69,faceDir*.68),q(-1.72,.81,-.6),.123,.129,m.ochre);
      span(cabin,q(-.68,-.66,faceDir*.75),q(-1.73,-.63,faceDir*.56),.11,.13,m.yellow);
      span(cabin,q(-.68,.43,faceDir*.76),q(-1.69,.43,faceDir*.53),.13,.13,m.yellow);
      span(cabin,q(.49,1.33,faceDir*.31),q(.23,2.45,faceDir*.25),.105,.105,m.yellow,true);
      span(cabin,q(.49,1.31,faceDir*.31),q(.76,2.09,faceDir*.39),.116,.116,m.iron,true);
    }
    block(cabin,q(0,.78,.836),.38,.073,.040,m.red);
    block(cabin,q(.52,1.43,.42),.21,.18,.21,m.lamp);
  }
  // design-37/38/39: articulated ice shield. The hub descends, then four
  // separate raised cooling petals hinge upward on the rim, forming a shallow dish.
  cabinShell([[-2.12,3.25,2.25,.66],[-1.76,3.61,2.36,.78]],m.void);
  const shield=new T.Group();shield.name='ice-shield';cabin.add(shield);
  cabinShell([[-.28,2.12,1.63,.38],[-.04,2.24,1.74,.40]],m.iron,shield);
  const petals=[];
  for(const a of [0,Math.PI/2,Math.PI,3*Math.PI/2]){
    const pivot=new T.Group();pivot.rotation.y=a;pivot.position.copy(p(1.18,a,-.22));shield.add(pivot);
    const panel=new T.Group();pivot.add(panel);petals.push(panel);
    cabinShell([[-.183,.99,1.35,.23],[-.047,1.09,1.40,.24]],m.roof,panel,V(0,0,1.38));
    for(const x of [-1,1]){
      span(panel,V(x*.88,-.228,.29),V(x*.94,-.238,2.52),.133,.092,m.silver);
      span(panel,V(x*.79,.01,.19),V(x*.89,.025,2.61),.09,.094,m.raw);
    }
    for(let j=0;j<7;j++){
      const z=.39+j*.313;
      block(panel,V(0,-.233,z),1.73,.091,.109,j%3===0?m.steel:m.dark);
      if(j%2===0)span(panel,V(-.79,-.27,z-.13),V(.79,-.27,z+.27),.085,.095,m.raw);
    }
    block(panel,V(0,-.041,2.63),1.47,.16,.18,m.silver);
    drum(panel,V(0,-.27,.24),.23,.14,m.steel,11);
  }
  for(const side of [-1,1]) {
    // Small exposed lower-stage heat exchangers from the exploded ice-shield drawing.
    const q=V(side*1.43,-.29,.15);
    block(shield,q,1.09,.16,1.5,m.steel);
    for(let i=-4;i<=4;i++)span(shield,V(q.x-.48,-.394,q.z+i*.155),V(q.x+.48,-.394,q.z+i*.155),.045,.043,m.raw);
  }
  const shieldSupport=[], shieldTip=V(0,0,0), shieldAxis=V(0,0,0);
  for(const x of [-1,1])for(const z of [-1,1]){
    const rod=mesh(cabin,tube,m.silver);
    const fixed=V(x*.91,-1.82,z*.62), moving=V(x*1.41,0,z*.99);
    shieldSupport.push({rod,fixed,moving});
  }
  function setShield(amount){
    shield.position.y=-2.11-1.15*Math.min(1,amount*1.52);
    const fold=T.MathUtils.smoothstep(amount,.26,1);
    for(const panel of petals)panel.rotation.x=-.04-.49*fold;
    for(const {rod,fixed,moving} of shieldSupport){
      shieldTip.copy(moving).add(shield.position);shieldAxis.copy(shieldTip).sub(fixed);
      rod.position.copy(fixed).lerp(shieldTip,.5);rod.scale.set(.096,shieldAxis.length(),.096);
      rod.quaternion.setFromUnitVectors(up,shieldAxis.normalize());
    }
  }
  setShield(0);

  for(const {group,geo,mat,list} of bucket.values()){
    const o=new T.InstancedMesh(geo,mat,list.length);list.forEach((matrix,i)=>o.setMatrixAt(i,matrix));
    o.castShadow=mat!==m.lamp&&mat!==m.beacon;o.receiveShadow=true;o.computeBoundingSphere();group.add(o);
  }
  return {root,cabin,ground,setShield,setLaunchClamps};
}
