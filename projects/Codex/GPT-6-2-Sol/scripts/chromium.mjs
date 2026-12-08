import { access, readdir } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

export async function browserBinary() {
  if (process.env.CHROMIUM_BIN) return process.env.CHROMIUM_BIN;
  if (process.platform==='darwin') {
    const cache=path.join(os.homedir(),'Library/Caches/ms-playwright');
    const builds=(await readdir(cache).catch(()=>[])).filter(s=>s.startsWith('chromium_headless_shell-')).sort().reverse();
    const architecture=process.arch==='arm64'?'arm64':'x64';
    for (const build of builds) {
      const binary=path.join(cache,build,`chrome-headless-shell-mac-${architecture}`,'chrome-headless-shell');
      try { await access(binary); return binary; } catch { /* continue to next binary */ }
    }
  }
  return undefined;
}
