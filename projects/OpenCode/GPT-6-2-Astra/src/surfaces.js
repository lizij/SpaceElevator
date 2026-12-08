import * as T from 'three';

// UVs on these surfaces cover a complete elevation / deck wedge, rather than stretching one tile per part.
export function engineeringSkin(deck = false) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 1024;
  const g = c.getContext('2d');
  let seed = 34891;
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  g.fillStyle = deck ? '#333c42' : '#596168';
  g.fillRect(0, 0, 512, 1024);
  let y = 1;
  while (y < 1024) {
    const h = Math.floor(49 + rand() * 77);
    let x = 0;
    while (x < 512) {
      const w = 70 + Math.floor(rand() * 155);
      const v = Math.floor((deck ? 93 : 205) + rand() * (deck ? 34 : 21));
      g.fillStyle = `rgb(${v},${v + 1},${v + (deck ? 3 : 0)})`;
      g.fillRect(x + 1, y, w - 1, h - 1);
      g.fillStyle = deck ? '#93999b' : '#f0f0e9';
      g.fillRect(x + 2, y + 1, w - 4, 1);
      g.fillStyle = deck ? '#485055' : '#939b9e';
      for (const dx of [4, w - 4]) for (const dy of [5, h - 5]) g.fillRect(x + dx, y + dy, 2, 2);
      if (rand() > 0.73) {
        g.strokeStyle = '#697279';
        g.lineWidth = 2;
        g.strokeRect(x + 12, y + 8, 28, 13);
        for (let k = 0; k < 5; k++) g.fillRect(x + 14 + k * 5, y + 10, 2, 8);
      }
      x += w;
    }
    y += h;
  }
  for (let i = 0; i < 18000; i++) {
    g.fillStyle = `rgba(24,33,35,${rand() * 0.08})`;
    g.fillRect(rand() * 512, rand() * 1024, 1 + rand() * 2, 1 + rand() * (deck ? 8 : 19));
  }
  if (deck) {
    g.fillStyle = '#c5aa72';
    g.fillRect(67, 0, 3, 1024);
    g.fillRect(76, 0, 1, 1024);
    g.fillStyle = '#d1d4d0';
    for (let i = 0; i < 8; i++) g.fillRect(429, i * 130, 4, 61);
    g.strokeStyle = '#c7c5b4';
    g.lineWidth = 3;
    g.strokeRect(122, 303, 241, 308);
    for (let i = 0; i < 10; i++) {
      g.fillStyle = i % 2 ? '#bc9958' : '#3a4246';
      g.fillRect(125 + i * 23.7, 306, 24, 9);
    }
  } else {
    g.fillStyle = '#373f43';
    g.font = 'bold 29px monospace';
    g.fillText('UEG  /  SE', 36, 189);
    g.font = '13px monospace';
    g.fillText('CAUTION  •  ACCESS 04', 40, 212);
    g.fillStyle = '#aa533f';
    g.fillRect(34, 157, 64, 4);
    g.fillRect(319, 816, 96, 6);
    for (const h of [370, 906]) {
      g.fillStyle = '#545d60';
      g.fillRect(395, h, 82, 29);
      g.fillStyle = '#a0a7a5';
      for (let j = 0; j < 8; j++) g.fillRect(398 + j * 10, h + 2, 3, 25);
    }
  }
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 8;
  return new T.MeshStandardMaterial({
    map: tex,
    color: deck ? 0xbac0bf : 0xf5f3eb,
    metalness: deck ? 0.39 : 0.41,
    roughness: deck ? 0.63 : 0.45,
  });
}

// Long folded shield with recessed shoulders, an uninterrupted central face and rolled side returns.
export function towerShield() {
  const verts = [],
    uv = [],
    indices = [];
  const cross = [
    [17.15, -3.32],
    [18.93, -3.36],
    [20.06, -2.44],
    [20.26, -1.72],
    [20.26, 1.72],
    [20.06, 2.44],
    [18.93, 3.36],
    [17.15, 3.32],
  ];
  for (let i = 0; i < cross.length - 1; i++) {
    const [x, z] = cross[i],
      [nx, nz] = cross[i + 1],
      n = verts.length / 3;
    verts.push(x, 26.7, z, x, 77.8, z, nx, 77.8, nz, nx, 26.7, nz);
    uv.push(i / 7, 0, i / 7, 1, (i + 1) / 7, 1, (i + 1) / 7, 0);
    indices.push(n, n + 1, n + 2, n, n + 2, n + 3);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(verts, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}
