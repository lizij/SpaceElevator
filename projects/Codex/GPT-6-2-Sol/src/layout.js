// Scene units, not engineering dimensions. Layout derived from the silhouettes in
// docs/references/plate-02.png, plate-03.png and design-31/35/37.jpg.
export const deckRadius = 47;
export const deckY = 7.8;
export const towerRadius = 24;
export const towerTop = 66;
export const collarY = 29;
export const cabinY = 39;
export const axis = .71;
export const directions = Object.freeze(Array.from({length:3},(_,i)=>axis+Math.PI+i*2*Math.PI/3));
export const guideCenters = Object.freeze([-1,1].flatMap(x=>[-1,1].map(z=>Object.freeze([x*5.17,z*3.69]))));
