import { cabinY } from './layout.js';

export const VIEWS = Object.freeze({
  overview: { code:'01', minDistance:42, title:'加蓬 · 海上基地', subtitle:'GABON / OFFSHORE COMPLEX', target:[0,34,0], offset:[109,44,123] },
  platform: { code:'02', minDistance:12, title:'海上驳接平台', subtitle:'OFFSHORE DOCKING PLATFORM', target:[1,13,24], offset:[51,29,42] },
  cabin: { code:'03', minDistance:8, title:'运输舱 · 01', subtitle:'LIFT CAR / UEG–01', target:[0,cabinY,0], offset:[12.9,6.9,16.4] },
});

export const SHIELD_VIEW = Object.freeze({ target:[0,cabinY-1.4,0], offset:[12.3,-7.75,16.6] });

// A distant orbit from the underbody must never pass through the ocean plane.
export function polarLimit(view, targetY, radius) {
  if(view!=='cabin') return 1.535;
  return Math.min(1.99,Math.acos(Math.max(-1,Math.min(1,(2.3-targetY)/Math.max(1,radius)))));
}

export function orbitReadout(angle, distance, referenceDistance) {
  const az = ((Math.round(angle * 180 / Math.PI) % 360) + 360) % 360;
  return { azimuth:`${String(az).padStart(3, '0')}°`, zoom:`${(referenceDistance / distance).toFixed(1)}×` };
}

export function viewportFrame(width, height) {
  if (width > 740) return { fov:43, x:-width*(width > 1050 ? .115 : .143), y:-height*.018 };
  // Fit the wide pier silhouette even in tall phone viewports.
  return { fov:Math.max(49,Math.min(86, 2*Math.atan(.415*height/width)*180/Math.PI)), x:0, y:-height*.155 };
}
