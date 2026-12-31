/**
 * Wszystkie teksty tematów „Świata 3D” w jednym miejscu: opisy poziomów, tabliczki, kroki pokazów i dopiski.
 *
 *   npm run teksty                       wszystko, temat po temacie
 *   npm run teksty -- wulkan oko         wybrane tematy
 *   npm run teksty -- --bez-kontekstu    każdy tekst osobno, w losowej kolejności i bez nazwy tematu: tak widzi go ktoś, kto właśnie podszedł
 *   npm run teksty -- --bez-kontekstu --czesc=2/4   druga z czterech części, np. dla kilku czytelników naraz
 */
import { TOPICS } from '../src/topics/index';
import type { Level, Step } from '../src/playground/objects/shapes';

const args = process.argv.slice(2), only = args.filter((a) => !a.startsWith('--')), blind = args.includes('--bez-kontekstu');
const [part, parts] = (args.find((a) => a.startsWith('--czesc='))?.slice(8) ?? '1/1').split('/').map(Number);
const lines: { where: string; kind: string; text: string }[] = [];
const add = (where: string, kind: string, ...bits: (string | undefined | false)[]) => lines.push({ where, kind, text: bits.filter(Boolean).join(' | ') });
const words = (t: string | (() => string)) => (typeof t === 'string' ? t : t());

for (const topic of TOPICS.filter((t) => !only.length || only.includes(t.id))) {
  const body = (await topic.load())(), seen = new Set<Level>(), steps = new Set<string>();
  if (!blind) add(topic.id, 'temat', topic.title, topic.question);
  const film = (list: Step[], where: string) => list.forEach((s, i) => {
    if (steps.has(s.say + s.more)) return;
    steps.add(s.say + s.more);
    const small = [s.term && `${s.rare ? 'nazwa naukowa' : 'nazwa ze szkoły'}: ${s.term}`, s.note].filter(Boolean).join('. ');
    add(where, `krok ${i + 1}`, s.say, s.more, small && `małym drukiem: ${small}`, !!s.tags?.length && `dopiski na obrazku: ${s.tags.map((t) => `„${words(t.text)}”`).join(', ')}`);
  });
  const routes = body.places?.length ? body.places.map((p) => ({ id: p.id, levels: [body.levels[0], ...p.levels] })) : [{ id: '', levels: body.levels }];
  for (const r of routes) r.levels.forEach((l, i) => {
    if (seen.has(l)) return;
    seen.add(l);
    const at = `${topic.id}${r.id && i ? `/${r.id}` : ''} poziom ${i + 1}`;
    add(at, 'opis', l.name, l.note, `małym drukiem: ${l.model}`, l.show && `przycisk: ${l.show}`);
    for (const b of l.labels) if (b.more || !blind) add(at, b.more ? 'tabliczka' : 'wejście', words(b.text), b.more);
    if (l.play) film(l.play.steps, `${at}, pokaz`);
  });
  if (body.show) film(body.show.steps, `${topic.id}, pokaz`);
}
if (blind) {
  let x = 41;
  const rand = () => ((x = (x * 48271) % 2147483647) / 2147483647);
  for (let i = lines.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [lines[i], lines[j]] = [lines[j], lines[i]]; }
}
for (const [i, l] of lines.entries()) {
  if (!blind) console.log(`${l.where} · ${l.kind}: ${l.text}`);
  else if (i % parts === part - 1) console.log(`${i + 1}. ${l.text}\n`);
}
