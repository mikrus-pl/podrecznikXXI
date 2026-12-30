/** Puszcza nagrania z samples/ przez rozpoznawanie i wypisuje, co z nich wyszło. */
import fs from 'node:fs';
import { HandReader, shapeOf } from '../src/core/recognize';

const dir = new URL('../samples/', import.meta.url);
const WANT: Record<string, string | Record<string, string>> = {
  szczypniecie: 'pinch', 'dwa-szczypniecia': 'pinch', dziubek: 'bunch', 'dwa-dziubki': 'bunch', wskazanie: 'point',
  'luzna-dlon': 'none', lapanie: 'łapanie', 'szczypniecie-i-stop': { Left: 'pinch', Right: 'stop' },
  piesc: 'fist', przejscie: 'na przemian', gwozdzik: 'pinch lub bunch', modlitwa: 'stop',
};
for (const file of fs.readdirSync(dir).sort()) {
  const take = JSON.parse(fs.readFileSync(new URL(file, dir), 'utf8'));
  if (take.version !== 2) continue;
  for (const side of ['Left', 'Right']) {
    const frames = take.frames.flatMap((f: any) => f.hands.filter((h: any) => h.side === side).map((h: any) => ({ t: f.t, ...h })));
    if (frames.length < 60) continue;
    const w = WANT[take.gesture];
    const want = typeof w === 'string' ? w : w?.[side] ?? '?';
    let reader = new HandReader(), before = 0, prev = 'none', from = 0, good = 0, grabs = 0;
    const log: string[] = [];
    for (const f of frames) {
      if (f.t - before > 160) reader = new HandReader();
      before = f.t;
      const pose = reader.push(f.img, f.world, take.aspect, f.t);
      if (pose === want) good++;
      if (pose !== prev) {
        if (prev !== 'none') log.push(`${prev} ${(from / 1000).toFixed(1)}–${(f.t / 1000).toFixed(1)}`);
        const grip = (p: string) => p === 'pinch' || p === 'bunch';
        if (grip(pose) && !grip(prev)) grabs++;
        prev = pose; from = f.t;
      }
    }
    if (prev !== 'none') log.push(`${prev} ${(from / 1000).toFixed(1)}–`);
    console.log(`${take.gesture} ${side}`.padEnd(28), `zgodne ${Math.round((100 * good) / frames.length)}%`.padEnd(13), `chwytów ${grabs}`.padEnd(11), log.slice(0, 24).join(' | '));
    if (process.argv[2] === take.gesture) for (let i = 0; i < frames.length; i += 6) console.log((frames[i].t / 1000).toFixed(1), shapeOf(frames[i].img, frames[i].world, take.aspect).gaps.map((g) => g.toFixed(2)).join(' '));
  }
}
