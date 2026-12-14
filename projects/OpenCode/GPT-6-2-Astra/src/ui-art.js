const paths = {
  cube: '<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/>',
  archive: '<path d="M3 6h7l2 2h9v11H3zM3 6V4h7l2 2h7"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.4 9a2.7 2.7 0 1 1 4.6 2c-1.1.8-2 1.4-2 3m0 2h.01"/>',
  orbit:
    '<circle cx="12" cy="12" r="3"/><path d="M20.4 8c2.5 3.1-1.5 8.1-7 10.1S2 19.6 2.4 15.6C2.8 11.4 9.6 5.7 16 5.2m-2.6-2L16.7 5l-2.2 3"/>',
  tag: '<path d="m3 12 8-8h8l2 2v7l-8 8z"/><circle cx="16" cy="9" r="1.3"/>',
  plus: '<path d="M5 12h14m-7-7v14"/>',
  minus: '<path d="M5 12h14"/>',
  reset: '<path d="M4 9a8 8 0 1 1-.2 6M4 4v5h5"/>',
  pin: '<path d="M19 9c0 5-7 12-7 12S5 14 5 9a7 7 0 1 1 14 0Z"/><circle cx="12" cy="9" r="2"/>',
  mouse: '<rect x="6" y="2" width="12" height="20" rx="6"/><path d="M12 5v4"/>',
  expand: '<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
};
export function drawUI() {
  document
    .querySelectorAll('[data-icon]')
    .forEach(
      (el) =>
        (el.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${paths[el.dataset.icon]}</svg>`),
    );
  document.querySelectorAll('[data-drawing]').forEach((el, i) => (el.innerHTML = blueprint(i)));
}
function blueprint(type) {
  const lines = [];
  const line = (a, b) => lines.push(`<path d="M${a}L${b}"/>`);
  const project = ([x, y, z]) => {
    const w = [0.92, 1.1, 1.14][type];
    return `${(63 + (x - z * 0.78) * w).toFixed(2)},${([73, 70, 52][type] + (x * 0.31 + z * 0.39 - y) * w).toFixed(2)}`;
  };
  function edge(a, b) {
    line(project(a), project(b));
  }
  function box(x, y, z, w, h, d) {
    const pts = [];
    for (const H of [y, y + h])
      for (const [X, Z] of [
        [x, z],
        [x + w, z],
        [x + w, z + d],
        [x, z + d],
      ])
        pts.push([X, H, Z]);
    for (let i = 0; i < 4; i++) {
      edge(pts[i], pts[(i + 1) % 4]);
      edge(pts[i + 4], pts[((i + 1) % 4) + 4]);
      edge(pts[i], pts[i + 4]);
    }
  }
  function ring(r, y) {
    for (let j = 0; j < 40; j++) {
      let a = (j * Math.PI) / 20,
        b = ((j + 1) * Math.PI) / 20;
      edge([Math.cos(a) * r, y, Math.sin(a) * r], [Math.cos(b) * r, y, Math.sin(b) * r]);
    }
  }
  if (type === 0) {
    for (const [r, y] of [
      [28, 3],
      [28, 0],
      [22, 3],
      [12, 3],
      [10, 21],
    ])
      ring(r, y);
    for (let j = 0; j < 3; j++) {
      const a = j * 2.094,
        x = Math.cos(a) * 10,
        z = Math.sin(a) * 10;
      box(x - 1.6, 3, z - 1.6, 3.2, 54, 3.2);
      edge([x, 57, z], [x, 82, z]);
      edge([x, 52, z], [x * 2.8, 3, z * 2.8]);
      edge([x, 21, z], [x * 2.25, 3, z * 2.25]);
      for (let k = 0; k < 7; k++) box(x - 1.85, 6 + k * 8, z - 1.85, 3.7, 0.65, 3.7);
    }
  }
  if (type === 1) {
    box(-25, 1, -15, 45, 3, 27);
    box(-23, 4, -11, 41, 1, 19);
    for (const z of [-9, 6])
      for (const x of [-18, 10]) {
        box(x, 5, z, 5, 33, 3);
        box(x - 0.5, 37, z - 0.5, 6, 1.6, 4);
        for (let k = 0; k < 5; k++) {
          edge([x, 6 + k * 6, z + 3], [x + 5, 12 + k * 6, z + 3]);
          edge([x + 5, 6 + k * 6, z + 3], [x, 12 + k * 6, z + 3]);
        }
        edge([x + 2, 37, z], [x + 2, 61, z]);
      }
    box(-14, 20, -8, 25, 2, 15);
  }
  if (type === 2) {
    box(-19, 0, -12, 37, 9, 24);
    box(-16, 9, -10, 31, 2.2, 20);
    for (let i = 0; i < 11; i++) edge([-14 + i * 2.6, 11.3, -8], [-14 + i * 2.6, 11.3, 8]);
    for (const x of [-20, 15])
      for (const z of [-14, 10]) {
        box(x, -2, z, 6, 14, 5);
        box(x + 1, 12, z + 0.5, 4, 2.5, 4);
        edge([x + 3, -7, z + 2], [x + 3, -2, z + 2]);
      }
    for (let i = 0; i < 10; i++) box(-14 + i * 2.9, 4, 12, 1.8, 2, 0.25);
  }
  return `<svg viewBox="0 0 126 88" aria-hidden="true" fill="none" stroke="currentColor" stroke-width=".73" stroke-linejoin="round">${lines.join('')}</svg>`;
}
