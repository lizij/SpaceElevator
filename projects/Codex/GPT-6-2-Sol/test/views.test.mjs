import assert from 'node:assert/strict';
import test from 'node:test';
import { PerspectiveCamera, Vector3 } from 'three';
import { cabinY, deckRadius, directions, guideCenters, towerRadius, towerTop } from '../src/layout.js';
import { orbitReadout, polarLimit, viewportFrame, VIEWS } from '../src/views.js';

test('方位读数在 000° 至 359° 内循环，倍率以默认全景为基准', () => {
  assert.deepEqual(orbitReadout(-Math.PI/2, 70, 140), {azimuth:'270°',zoom:'2.0×'});
  assert.deepEqual(orbitReadout(2*Math.PI, 140, 140), {azimuth:'000°',zoom:'1.0×'});
});

test('预设镜头的三维距离高于各自的缩放下限', () => {
  for (const view of Object.values(VIEWS)) {
    assert.equal(view.target.length,3);
    assert.ok(new Vector3().fromArray(view.offset).length()>view.minDistance);
  }
  assert.ok(new Vector3().fromArray(VIEWS.cabin.offset).length()<new Vector3().fromArray(VIEWS.platform.offset).length());
});

test('在典型桌面和手机尺寸中，平台轮廓和运输舱保持在全景视锥内', () => {
  for (const [w,h] of [[1440,710],[1280,610],[1024,595],[390,667],[320,550]]) {
    const {fov,x,y}=viewportFrame(w,h);
    const camera=new PerspectiveCamera(fov,w/h,.16,16000);
    camera.setViewOffset(w,h,x,y,w,h);
    const {target,offset}=VIEWS.overview;
    camera.position.fromArray(target).add(new Vector3().fromArray(offset)); camera.lookAt(...target); camera.updateMatrixWorld();
    const points=[new Vector3(0,cabinY+3,0)];
    for(let i=0;i<48;i++){
      const a=i*Math.PI/24;
      points.push(new Vector3(deckRadius*Math.sin(a),0,deckRadius*Math.cos(a)));
    }
    for(const a of directions)points.push(new Vector3(towerRadius*Math.sin(a),towerTop,towerRadius*Math.cos(a)));
    for (const p of points) {
      p.project(camera);
      assert.ok(Math.abs(p.x)<1&&Math.abs(p.y)<1,`${w}×${h}: ${p.toArray()}`);
    }
  }
});


test('公开图版中三塔与四角抱缆分别采用三向和四角排布', () => {
  assert.equal(directions.length,3);
  for(let i=1;i<directions.length;i++) assert.ok(Math.abs(directions[i]-directions[i-1]-2*Math.PI/3)<1e-9);
  assert.equal(guideCenters.length,4);
  assert.equal(new Set(guideCenters.map(([x,z])=>`${Math.sign(x)},${Math.sign(z)}`)).size,4);
});


test('舱底镜头在远距离仍不低于水面，近距离保留仰视空间', () => {
  assert.ok(polarLimit('cabin',37,25)>Math.PI/2);
  for(const radius of [10,25,100,180,370]){
    assert.ok(37+Math.cos(polarLimit('cabin',37,radius))*radius>=2.3-1e-10);
  }
  assert.equal(polarLimit('overview',34,370),1.535);
});
