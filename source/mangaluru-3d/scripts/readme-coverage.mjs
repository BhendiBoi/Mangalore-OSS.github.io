// The coverage map in the README of the public repository: a new picture and the numbers under it, both from the dataset.
// node scripts/readme-coverage.mjs <folder of the public repository>        before every publish that adds a street. Needs Google Chrome.
import { spawn } from 'node:child_process'; import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { pathToFileURL } from 'node:url';
const pub = process.argv[2], J = (p) => JSON.parse(readFileSync(new URL('../../../data/mangaluru-3d/' + p, import.meta.url))), P = J('progress.json'), count = (l) => J(`layers/${l}.geojson`).features.length.toLocaleString('en'), km = (v) => String(+v.toFixed(1)), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
if (!pub) throw new Error('Which folder?');
let T = readFileSync(join(pub, 'README.md'), 'utf8'); const put = (what, find, text) => { if (!find.test(T)) throw new Error(`The README has no place for: ${what}`); T = T.replace(find, () => text); };
put('the share', /\*\*[\d.]+ % of the streets stand in 3D\*\*.*/, `**${P.in_3d_percent} % of the streets stand in 3D**, ${km(P.streets_in_3d_km)} of ${Math.round(P.streets_of_the_city_km).toLocaleString('en')} km. ${km(P.streets_built_km)} km of them are finished: compared with pictures all along.`);
put('the share in the description', /about [\d.]+ % of the city's streets so far/, `about ${P.in_3d_percent} % of the city's streets so far`);
put('the counts', /Scope: [\d,]+ buildings, [\d,]+ street lights, [\d,]+ trees,/, `Scope: ${count('buildings')} buildings, ${count('street-lights')} street lights, ${count('trees')} trees,`);
put('finished and begun', /[\d.]+ km of road count as finished\. Another [\d.]+ km/, `${km(P.streets_built_km)} km of road count as finished. Another ${Math.round(P.streets_in_3d_km - P.streets_built_km)} km`);
const tmp = mkdtempSync(join(tmpdir(), 'readme-')), door = 9500 + process.pid % 90, c = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--no-first-run', `--user-data-dir=${tmp}`, `--remote-debugging-port=${door}`, 'about:blank'], { stdio: 'ignore' });
try {
  let L; for (let i = 0; i < 60 && !L; i++) { await sleep(300); L = await fetch(`http://127.0.0.1:${door}/json`).then((r) => r.json()).catch(() => null); }
  const ws = new WebSocket(L.find((t) => t.type === 'page').webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r)); let id = 0; const wait = new Map(); ws.onmessage = (m) => { const d = JSON.parse(m.data); wait.get(d.id)?.(d.result); }; const cmd = (method, params = {}) => new Promise((r) => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  await cmd('Emulation.setDeviceMetricsOverride', { width: 1050, height: 900, deviceScaleFactor: 2, mobile: false }); await cmd('Page.navigate', { url: pathToFileURL(join(pub, 'visualization/mangaluru-3d/contributions/index.html')).href + '#clean' }); await sleep(3000);
  writeFileSync(join(pub, 'assets/mangaluru-3d/contributions.png'), Buffer.from((await cmd('Page.captureScreenshot', { format: 'png' })).data, 'base64')); writeFileSync(join(pub, 'README.md'), T); console.log(`README: ${P.in_3d_percent} % of the streets, new picture`);
} finally { c.kill('SIGKILL'); await sleep(400); rmSync(tmp, { recursive: true, force: true }); }
