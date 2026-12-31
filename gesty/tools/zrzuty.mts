/**
 * Zrzuty poziomów jednego tematu, liczenie błędnych pikseli i pomiar czasu klatki.
 *
 *   npm run zrzuty -- komorka                       wszystkie poziomy, 1280×800
 *   npm run zrzuty -- komorka --poziom=2,3 --czas=4 --obrot=0.6 --wzniesienie=0.3 --zblizenie=0.5
 *   npm run zrzuty -- komorka --przelot=1-2:0.5     kadr w połowie przelotu z poziomu 1 na 2
 *   npm run zrzuty -- komorka --rozmiar=375x812     inny rozmiar okna
 *   npm run zrzuty -- uklad-sloneczny --miejsce=mars --poziom=2   wybrane miejsce tematu, który ma ich kilka
 *   npm run zrzuty -- serce --pokaz=1,2,5 --czas=3  kroki pokazu, 3 sekundy po ustawieniu się kamery; --pokaz=wszystkie bierze każdy
 *   npm run zrzuty -- serce --pokaz=wszystkie --arkusz=3   wszystko w jednym obrazku, po 3 w rzędzie (kadry w kolejności)
 *   npm run zrzuty -- serce --pokaz=7 --czas=1,3,5  jeden krok w kilku chwilach
 *   npm run zrzuty -- serce --pokaz=7,8 --wlocie=0.3,0.5,0.7   kadry w drodze do kroku, licząc przelot od 0 do 1
 *   npm run zrzuty -- serce --pokaz=wszystkie --sprawdz --rozmiar=375x812   bez zrzutów: czy słowa i dopiski mieszczą się i nie nachodzą
 *   npm run zrzuty -- oko --tabliczki --rozmiar=375x812   sprawdza podpisy, otwiera po kolei każdą tabliczkę i mówi, co na coś nachodzi
 *   npm run zrzuty -- oko --tabliczki --arkusz=5          to samo i zdjęcie każdej, wszystkie w jednym obrazku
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
const columns = Number(opt('arkusz', '0')), sheet: string[] = [];
const save = (name: string, data: string) => {
  const file = join(out, `${topic}-${name}${opt('nazwa', '')}.jpg`);
  writeFileSync(file, Buffer.from(data, 'base64'));
  console.log(file);
};
const shot = async (name: string) => {
  await run('document.getAnimations().forEach((a) => { if (a.effect.getComputedTiming().endTime !== Infinity) a.finish(); })');
  const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 90 });
  if (columns) sheet.push(data); else save(name, data);
};
/** Wszystkie kadry na jednym obrazku. */
const paste = async () => {
  const w = Math.min(W, Math.round(2160 / columns)), h = Math.round((H * w) / W);
  await send('Emulation.setDeviceMetricsOverride', { width: w * columns, height: h * Math.ceil(sheet.length / columns), deviceScaleFactor: 1, mobile: false });
  await run(`document.documentElement.innerHTML = '<body style="margin:0;display:grid;grid-template-columns:repeat(${columns},${w}px);background:#000">' + ${JSON.stringify(sheet.map((d) => `<img src="data:image/jpeg;base64,${d}" style="width:100%;display:block">`).join(''))} + '</body>'; Promise.all([...document.images].map((i) => i.decode()))`);
  save('arkusz', (await send('Page.captureScreenshot', { format: 'jpeg', quality: 88 })).data);
};
/** Co w tym kroku pokazu się nie mieści albo na siebie nachodzi. */
const CHECK = `(() => {
  const box = (e) => e.getBoundingClientRect(), root = box(document.querySelector('.topic')), show = document.querySelector('.topic-show'), out = [], b = box(show);
  if (b.bottom > root.bottom + 1 || b.top < root.top + root.height * 0.3) out.push('słowa zajmują ' + Math.round(b.height) + ' z ' + Math.round(root.height) + ' px');
  const buttons = [...show.querySelectorAll('.topic-row button')].map(box).filter((x) => x.height);
  if (buttons.some((x) => Math.abs(x.top - buttons[0].top) > 2) || buttons.at(-1).right > root.right) out.push('przyciski się nie mieszczą');
  const text = [...document.querySelectorAll('.topic-say :is(h3, p)')].map(box).filter((x) => x.height), foot = innerWidth < 720 ? b.top : Math.min(...text.map((x) => x.top));
  const notes = [...document.querySelectorAll('.topic-pins span:not([data-off])')].map((e) => ({ t: e.textContent, r: box(e) })), x = box(document.querySelector('.topic > .topic-x'));
  const hit = (p, q) => Math.min(p.right, q.right) - Math.max(p.left, q.left) > 1 && Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top) > 1;
  notes.forEach(({ t, r }, i) => {
    if (r.left < root.left || r.right > root.right || r.top < root.top || r.bottom > foot + 1) out.push('dopisek „' + t + '” poza kadrem');
    if (hit(r, x)) out.push('dopisek „' + t + '” na przycisku ×');
    for (const n of notes.slice(i + 1)) if (hit(r, n.r)) out.push('dopiski „' + t + '” i „' + n.t + '” nachodzą na siebie');
  });
  return out;
})()`;

/** Podpisy, które wchodzą na siebie albo na opis poziomu, przyciski i pasek miejsc. */
const LABELS = `(() => {
  const v = __temat.view, box = (e) => e.getBoundingClientRect(), hit = (a, b) => a.width && b.width && Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1, out = [];
  const text = (e) => { const r = document.createRange(); r.selectNodeContents(e); return box(r); }, seen = v.tags.filter((t) => !t.el.hasAttribute('data-off')).map((t) => ({ name: t.text, r: box(t.el) }));
  const rest = [['nazwę poziomu', v.name, text], ['numer poziomu', v.count, text], ['przycisk pokazu', v.play, box], ['pasek miejsc', v.strip, box], ...[v.up, v.down, v.hold, v.hand, v.full, v.quality].map((b) => ['przyciski', b, box])];
  seen.forEach((a, i) => {
    for (const [name, e, of] of rest) if (!e.hidden && e.isConnected && hit(a.r, of(e))) out.push('podpis „' + a.name + '” wchodzi na ' + name);
    for (const b of seen.slice(i + 1)) if (hit(a.r, b.r)) out.push('podpisy „' + a.name + '” i „' + b.name + '” nachodzą na siebie');
    if (a.r.left < 0 || a.r.top < 0 || a.r.right > innerWidth) out.push('podpis „' + a.name + '” wystaje poza ekran');
  });
  return out;
})()`;
/** Otwiera tabliczkę i-tego podpisu (`-1` zamyka) i mówi, co jest nie tak. Zdarzenia dostają trzy sekundy, żeby się zaczęły. */
const CARD = (i: number) => `(() => {
  const v = __temat.view, t = v.tags[${i}];
  v.closeCard();
  if (!t?.level.more) { v.frame(1 / 30); return null; }
  v.choose(t);
  for (let k = 0; k < (t.level.live ? 95 : 3); k++) v.frame(1 / 30);
  const root = v.canvas.getBoundingClientRect(), c = v.card.el.getBoundingClientRect(), out = [], hit = (b) => b.width && Math.min(c.right, b.right) - Math.max(c.left, b.left) > 1 && Math.min(c.bottom, b.bottom) - Math.max(c.top, b.top) > 1;
  const covers = (o) => { const p = v.stage.toScreen(o); return p.x + root.left > c.left && p.x + root.left < c.right && p.y + root.top > c.top && p.y + root.top < c.bottom; };
  if (covers(t.level.at)) out.push('zasłania swoje miejsce');
  if ((t.level.clear ?? []).some(covers)) out.push('zasłania coś, co ma być obok widać');
  if (c.left < 0 || c.top < 0 || c.right > innerWidth || c.bottom > innerHeight) out.push('nie mieści się na ekranie');
  for (const [name, e] of [['przycisk pokazu', v.play], ['pasek miejsc', v.strip], ['nazwę poziomu', v.name]]) if (!e.hidden && getComputedStyle(e).visibility !== 'hidden' && hit(e.getBoundingClientRect())) out.push('zasłania ' + name);
  return { text: t.text, out };
})()`;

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
// Bez podmiany modułów na żywo: gdy ktoś obok zapisuje pliki, strona nie może się przeładować w pół zrzutu.
await send('Page.addScriptToEvaluateOnNewDocument', { source: 'window.WebSocket = class { addEventListener() {} removeEventListener() {} send() {} close() {} };' });
const began = Date.now();
await send('Page.navigate', { url: url + page });
while (!(await run('!!window.__temat').catch(() => false))) { if (broken) process.exit(1); await sleep(150); }
console.log(`gotowe po ${((Date.now() - began) / 1000).toFixed(1)} s`);
await run(`document.head.append(Object.assign(document.createElement('style'), { textContent: '*{transition:none!important}${args.includes('--bez-napisow') ? '.topic-labels,.topic svg,.topic-place,.topic-tools{display:none!important}' : ''}' }))`);
await run(`__temat.view.stage.chosen = true; __temat.view.stage.setQuality('${quality}')`);
const count = await run('__temat.view.levels.length');
const flight = /^(\d)-(\d):[\d.,]+$/.exec(opt('przelot', ''));
const parts = opt('wlocie', ''), times = (parts || opt('czas', '3')).split(',').map(Number), film = opt('pokaz', '');
const levels = opt('poziom', '') ? opt('poziom', '').split(',').map(Number) : Array.from({ length: count }, (_, i) => i + 1);
if (film) {
  await run(`__temat.show(${opt('poziom', '1')}, 0, 0, 0, 1${opt('miejsce', '') && `, '${opt('miejsce', '')}'`})`);
  let steps = film === 'wszystkie' ? [1] : film.split(',').map(Number);
  for (let i = 0; i < steps.length; i++) for (const [j, time] of times.entries()) {
    // Czasy liczą się od początku kroku, więc kolejny kadr przesuwa go tylko o różnicę (0,4 s zajmuje samo ustawienie kadru).
    const now = await run(parts ? `__temat.pass(${steps[i]}, ${time}, ${!j})` : `__temat.lesson(${steps[i]}, ${Math.max(0, j ? time - times[j - 1] - 0.45 : time)})`) as { steps: number; say: string };
    if (film === 'wszystkie' && steps.length === 1) steps = Array.from({ length: now.steps }, (_, k) => k + 1);
    if (args.includes('--sprawdz')) { for (const x of (await run(CHECK)) as string[]) console.log(`${W}x${H} krok ${steps[i]} „${now.say}”: ${x}`); continue; }
    const bad = await run('__temat.faults()');
    if (bad) console.error(`krok ${steps[i]}: BŁĘDNE PIKSELE: ${bad}`);
    if (opt('kod', '')) console.log(await run(opt('kod', '')));
    await run('__temat.view.frame(1 / 60)');
    await shot(`krok${steps[i]}${times.length > 1 ? 'abcdefgh'[j] : ''}`);
  }
  if (args.includes('--sprawdz')) console.log(`${W}x${H}: sprawdzone kroki: ${steps.length}`);
} else if (args.includes('--tabliczki')) {
  let cards = 0;
  const places = (opt('miejsce', '') ? [opt('miejsce', '')] : await run('__temat.view.stage.item.body.places?.map((p) => p.id) ?? [null]')) as (string | null)[];
  for (const place of places) for (let l = 1, last = 1; l <= last; l++) {
    // Poziom pierwszy jest wspólny dla wszystkich miejsc.
    if (l === 1 && place !== places[0]) { last = 2; continue; }
    await run(`__temat.show(${l}, 2, 0, 0, 1${place ? `, '${place}'` : ''})`);
    last = await run('__temat.view.levels.length');
    if (opt('poziom', '') && !levels.includes(l)) continue;
    const where = `${W}x${H} ${place ? `${place}, ` : ''}poziom ${l}`;
    await run('for (let i = 0; i < 40; i++) __temat.view.frame(1 / 30)');
    for (const x of (await run(LABELS)) as string[]) console.log(`${where}: ${x}`);
    for (let i = 0; i < (await run('__temat.view.tags.length')); i++) {
      const card = (await run(CARD(i))) as { text: string; out: string[] } | null;
      if (!card) continue;
      cards++;
      for (const x of card.out) console.log(`${where} „${card.text}”: ${x}`);
      if (columns) await shot(`tabliczka${cards}`);
    }
    await run(CARD(-1));
  }
  console.log(`${W}x${H}: sprawdzone tabliczki: ${cards}`);
} else if (flight) {
  for (const part of opt('przelot', '').split(':')[1].split(',')) {
    await run(`__temat.fly(${flight[1]}, ${flight[2]}, ${part})`);
    await shot(`przelot-${flight[1]}-${flight[2]}-${part}`);
  }
} else for (const l of levels) {
  await run(`__temat.show(${l}, ${times[0]}, ${opt('obrot', '0')}, ${opt('wzniesienie', '0')}, ${opt('zblizenie', '1')}${opt('miejsce', '') && `, '${opt('miejsce', '')}'`})`);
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
if (columns && sheet.length) await paste();
clearTimeout(limit);
process.exit(0);
