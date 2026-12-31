/**
 * Zrzuty poziomów jednego tematu, liczenie błędnych pikseli i pomiar czasu klatki.
 *
 *   npm run zrzuty -- komorka                       wszystkie poziomy, 1280×800
 *   npm run zrzuty -- komorka --poziom=2,3 --czas=4 --obrot=0.6 --wzniesienie=0.3 --zblizenie=0.5
 *   npm run zrzuty -- komorka --przelot=1-2:0.5     kadr w połowie przelotu z poziomu 1 na 2
 *   npm run zrzuty -- komorka --rozmiar=375x812     inny rozmiar okna
 *   npm run zrzuty -- uklad-sloneczny --miejsce=mars --poziom=2   wybrane miejsce tematu, który ma ich kilka
 *   npm run zrzuty -- komorka --pomiar              czas klatki przy 2560×1440 (krótko)
 *   npm run zrzuty -- komorka --pomiar --skad --poziom=3   co ile kosztuje
 *   --kod='wyrażenie'  uruchamiane przed zrzutem, np. do prób w shaderze
 *   --wolno=4   procesor spowolniony 4 razy, np. do sprawdzenia czasu startu
 *   --jakosc=low|medium|high (domyślnie high)   --out=folder  --nazwa=przyrostek  --bez-napisow
 *
 * Wymaga Google Chrome i działającego `npm run dev`. Naraz działa jedna przeglądarka; kolejne uruchomienia czekają.
 * Chrome pracuje bez okna, na karcie graficznej, i zawsze jest zamykany.
 */
import { spawn } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const args = process.argv.slice(2);
const topic = args.find((a) => !a.startsWith('--'));
const opt = (name: string, fallback: string) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3) ?? fallback;
if (!topic) { console.error('Podaj temat, np. npm run zrzuty -- komorka'); process.exit(1); }
const [W, H] = opt('rozmiar', '1280x800').split('x').map(Number);
const url = opt('url', 'http://localhost:5191');
const page = opt('strona', `/?temat=${topic}`);
const quality = opt('jakosc', 'high');
const out = resolve(opt('out', join(tmpdir(), 'zrzuty')));
const base = join(tmpdir(), 'gesty-zrzuty');
const lock = join(base, 'lock');
mkdirSync(out, { recursive: true });
mkdirSync(base, { recursive: true });
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Jedna przeglądarka naraz, także gdy pracuje kilka osób. Blokada po martwym procesie znika sama. */
async function queue() {
  for (let i = 0; i < 1200; i++) {
    try { mkdirSync(lock); writeFileSync(join(lock, 'pid'), String(process.pid)); return; } catch { /* zajęte */ }
    let pid = 0;
    try { pid = Number(readFileSync(join(lock, 'pid'), 'utf8')); } catch { await sleep(300); continue; }
    try { process.kill(pid, 0); } catch { rmSync(lock, { recursive: true, force: true }); continue; }
    await sleep(500);
  }
  throw new Error('Kolejka do przeglądarki trwa za długo.');
}
await fetch(url).catch(() => { console.error(`Pod ${url} nic nie działa. Najpierw: npm run dev`); process.exit(1); });
await queue();
const chrome = spawn(process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--remote-debugging-port=0', '--no-first-run', '--mute-audio',
  '--hide-scrollbars', '--disable-extensions', `--user-data-dir=${join(base, 'profil')}`, `--window-size=${W},${H}`, 'about:blank',
], { stdio: ['ignore', 'ignore', 'pipe'] });
// Strażnik sprząta, nawet gdy ten skrypt zostanie zabity.
spawn('sh', ['-c', `while kill -0 ${process.pid} 2>/dev/null; do sleep 1; done; kill -9 ${chrome.pid} 2>/dev/null`], { detached: true, stdio: 'ignore' }).unref();
const clean = () => { chrome.kill('SIGKILL'); rmSync(lock, { recursive: true, force: true }); };
process.on('exit', clean);
for (const s of ['SIGINT', 'SIGTERM'] as const) process.on(s, () => process.exit(1));
const limit = setTimeout(() => { console.error('Przekroczony czas: 60 s.'); process.exit(1); }, 60_000);

const address = await new Promise<string>((done, fail) => {
  let text = '';
  chrome.stderr!.on('data', (d) => { text += d; const m = /ws:\/\/[^\s]+/.exec(text); if (m) done(m[0]); });
  setTimeout(() => fail(new Error(`Chrome nie wstał: ${text.slice(-300)}`)), 20_000).unref();
});
const port = new URL(address).port;
const target = ((await (await fetch(`http://127.0.0.1:${port}/json`)).json()) as { type: string; webSocketDebuggerUrl: string }[]).find((t) => t.type === 'page')!;
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0, broken = false;
const waiting = new Map<number, (m: any) => void>();
ws.addEventListener('message', (e) => {
  const m = JSON.parse(String(e.data));
  if (m.id) { waiting.get(m.id)?.(m); waiting.delete(m.id); return; }
  if (m.method === 'Runtime.exceptionThrown') broken = true;
  if (m.method === 'Runtime.exceptionThrown') console.error('BŁĄD:', m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
  if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(m.params.type)) console.error('KONSOLA:', m.params.args.map((a: any) => a.value ?? a.description).join(' ').slice(0, 3000));
});
const send = (method: string, params = {}) => new Promise<any>((done, fail) => {
  waiting.set(++id, (m) => (m.error ? fail(new Error(m.error.message)) : done(m.result)));
  ws.send(JSON.stringify({ id, method, params }));
});
const run = async (code: string) => {
  const r = await send('Runtime.evaluate', { expression: code, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
  return r.result.value;
};
const shot = async (name: string) => {
  const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 90 });
  const file = join(out, `${topic}-${name}${opt('nazwa', '')}.jpg`);
  writeFileSync(file, Buffer.from(data, 'base64'));
  console.log(file);
};

const ABLATION = `(() => {
  const st = __temat.view.stage, ms = () => st.bench(8).ms, all = ms(), out = [];
  const without = (name, off, on) => { off(); const d = all - ms(); on(); if (d > 0.4) out.push([d, name]); };
  without('cienie', () => { st.key.castShadow = false; }, () => { st.key.castShadow = true; });
  without('obiektyw', () => { st.lens.enabled = false; }, () => { st.lens.enabled = true; });
  without('poświata', () => { st.bloom.enabled = false; }, () => { st.bloom.enabled = true; });
  const parts = [];
  st.item.root.traverseVisible((o) => { if (o.isMesh || o.isPoints || o.isLineSegments) parts.push(o); });
  for (const o of parts) { const p = o.parent; without((o.name || o.type) + ' #' + (o.material.color ? o.material.color.getHexString() : 'shader'), () => p.remove(o), () => p.add(o)); }
  return 'całość ' + all.toFixed(1) + ' ms; z tego: ' + out.sort((a, b) => b[0] - a[0]).slice(0, 9).map(([d, n]) => n + ' ' + d.toFixed(1)).join(', ');
})()`;
await send('Runtime.enable');
await send('Page.enable');
const bench = args.includes('--pomiar');
const size = bench ? [2560, 1440] : [W, H];
await send('Emulation.setDeviceMetricsOverride', { width: size[0], height: size[1], deviceScaleFactor: 1, mobile: false });
const slow = Number(opt('wolno', '1'));
if (slow > 1) await send('Emulation.setCPUThrottlingRate', { rate: slow });
const began = Date.now();
await send('Page.navigate', { url: url + page });
while (!(await run('!!window.__temat').catch(() => false))) { if (broken) process.exit(1); await sleep(150); }
console.log(`gotowe po ${((Date.now() - began) / 1000).toFixed(1)} s`);
await run(`document.head.append(Object.assign(document.createElement('style'), { textContent: '*{transition:none!important}${args.includes('--bez-napisow') ? '.topic-labels,.topic svg,.topic-place,.topic-tools{display:none!important}' : ''}' }))`);
await run(`__temat.view.stage.chosen = true; __temat.view.stage.setQuality('${quality}')`);
const count = await run('__temat.view.levels.length');
const flight = /^(\d)-(\d):[\d.,]+$/.exec(opt('przelot', ''));
const levels = opt('poziom', '') ? opt('poziom', '').split(',').map(Number) : Array.from({ length: count }, (_, i) => i + 1);
if (flight) {
  for (const part of opt('przelot', '').split(':')[1].split(',')) {
    await run(`__temat.fly(${flight[1]}, ${flight[2]}, ${part})`);
    await shot(`przelot-${flight[1]}-${flight[2]}-${part}`);
  }
} else for (const l of levels) {
  await run(`__temat.show(${l}, ${opt('czas', '3')}, ${opt('obrot', '0')}, ${opt('wzniesienie', '0')}, ${opt('zblizenie', '1')}${opt('miejsce', '') && `, '${opt('miejsce', '')}'`})`);
  if (bench) {
    // Bez własnego kodu: ile kosztuje cała klatka i ile zyskujemy bez cieni, obiektywu, poświaty oraz bez każdej drogiej bryły.
    if (args.includes('--skad')) console.log(await run(opt("kod", "") || ABLATION));
    const r = await run('__temat.bench(40)');
    console.log(`poziom ${l}: ${r.ms.toFixed(1)} ms na klatkę, ${(r.triangles / 1000).toFixed(0)} tys. trójkątów, ${r.calls} rysowań`);
    continue;
  }
  const bad = await run('__temat.faults()');
  if (bad) console.error(`poziom ${l}: BŁĘDNE PIKSELE: ${bad}`);
  if (opt('kod', '')) console.log(await run(opt('kod', '')));
  await run('__temat.view.frame(1 / 60)');
  await shot(String(l));
}
clearTimeout(limit);
process.exit(0);
