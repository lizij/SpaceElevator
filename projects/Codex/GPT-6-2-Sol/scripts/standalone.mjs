// Package the built viewer as one directly openable file (no HTTP listener).
import { readFile, writeFile } from 'node:fs/promises';
const dir = new URL('../dist/', import.meta.url);
const read = (name, encoding) => readFile(new URL(name, dir), encoding);
let html = await read('index.html','utf8');
const js = html.match(/<script type="module"[^>]* src="([^\"]+)"><\/script>/);
const css = html.match(/<link rel="stylesheet"[^>]* href="([^\"]+)">/);
if (!js || !css) throw new Error('Expected a single JS and CSS chunk in the Vite build');
const moduleCode = await read(js[1],'utf8');
const theme = await read(css[1],'utf8');
const icon = (await read('mark.svg')).toString('base64');
html = html.replace(js[0],() => `<script type="module">${moduleCode.replace(/<\/script/gi, '<\\/script')}</script>`)
  .replace(css[0],() => `<style>${theme}</style>`)
  .replace(/href="\.\/mark\.svg"/,`href="data:image/svg+xml;base64,${icon}"`);
await writeFile(new URL('preview.html',dir),html);
console.log('Offline preview: dist/preview.html');
