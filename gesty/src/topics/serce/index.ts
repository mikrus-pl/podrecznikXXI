import * as THREE from 'three';
import { between, type Body, fading, type Level, type Look, mark, V } from '../../playground/objects/shapes';
import { blood } from './krew';
import { beat, PLACE, shape, type Vec } from './ksztalt';
import { lesson, type Mood } from './pokaz';
import { valves } from './zastawki';

/**
 * Serce: całe i bijące, potem rozcięte, na końcu jedna zastawka. Wszystkie poziomy to ten sam model w jednym ruchu.
 * Jedno uderzenie to jeden cykl: 0–0,35 komory się ściskają, do 0,45 puszczają, potem się napełniają, a na końcu przedsionki dopychają resztę.
 */
const ease = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
const hill = (f: number, a: number, b: number, c: number, d: number) => ease((f - a) / (b - a)) * (1 - ease((f - c) / (d - c)));
const SHUT = 'drzwiczki są zamknięte', OPEN = 'drzwiczki są otwarte: krew wpływa';

export function heart(): Body {
  const root = new THREE.Group(), body = new THREE.Group();
  // Serce z naczyniami jest wyższe niż szersze; środek bryły ma wypaść w zerze.
  body.position.set(-0.05, -0.09, 0.05);
  body.scale.setScalar(0.93);
  root.add(body);
  const squeeze = { value: new THREE.Vector2(0, 0) }, spark = { value: new THREE.Vector2(0, 0) };
  const { whole, half } = shape(squeeze, spark), doors = valves(), drops = blood();
  fading(whole, between(0, 1.32));
  // Wnętrze pojawia się pod gotową ścianą, więc przy wejściu serce się „otwiera”.
  const inner = new THREE.Group();
  inner.add(half, doors.group, drops.mesh);
  fading(inner, (l) => (l > 1.02 ? 1 : 0));
  body.add(whole, inner);

  /** Podpisy idą razem z biciem. */
  const riders: { o: THREE.Object3D; rest: Vec }[] = [];
  const ride = (x: number, y: number, z: number) => { const rest = V(x, y, z), o = mark(body, rest); riders.push({ o, rest }); return o; };

  const says = { door: SHUT };
  let mood: Mood = null, cycle = 0.55, lit = 0;
  const stream = { stage: 2, on: 0, t: 0 };
  root.userData.tick = (t: number, level: number, dt: number) => {
    const f = cycle - Math.floor(cycle);
    // W pokazie to, o czym mowa, trwa długo, a reszta uderzenia mija szybciej.
    const slow = mood === 'fill' ? (f > 0.44 && f < 0.96 ? 0.62 : 1.9) : mood === 'squeeze' ? (f < 0.4 ? 0.5 : 1.6) : mood === 'spark' ? 0.42 : 1;
    // „open” i „closed” zatrzymują serce na chwili, o której mowa: drzwi stoją, a krew dalej płynie albo napiera.
    const stop = mood === 'open' ? 0.72 : mood === 'closed' ? 0.21 : null, left = stop === null ? 1 : (stop - f + 1) % 1, held = left < 0.02 || left > 0.9;
    if (stop === null) cycle += dt * slow;
    else if (!held) cycle += Math.min(left, dt * 2.2);
    if (stop !== null && held) stream.stage = mood === 'open' ? 2 : 3;
    stream.on += ((stop !== null && held ? 1 : 0) - stream.on) * Math.min(1, dt * 7);
    if (stream.on < 0.002) stream.on = 0;
    stream.t += dt;
    const g = cycle - Math.floor(cycle);
    const v = hill(g, 0.02, 0.27, 0.34, 0.52) + (mood === 'closed' ? stream.on * 0.07 * Math.sin(stream.t * 5) : 0), a = Math.max(hill(g, 0.84, 0.95, 0.97, 1.1), hill(g + 1, 0.84, 0.95, 0.97, 1.1)) - 0.45 * hill(g, 0.1, 0.36, 0.42, 0.66);
    squeeze.value.set(v, a);
    lit += ((mood === 'spark' ? 1 : 0) - lit) * Math.min(1, dt * 4);
    // Iskra rusza tuż przed przedsionkami i biegnie w dół, do czubka.
    const run = (g + 0.2) % 1;
    spark.value.set(run * 3.1, lit * (1 - ease((run - 0.4) / 0.12)));
    if (level > 1.02) {
      const door = Math.max(hill(g, 0.45, 0.55, 0.985, 1.06), hill(g + 1, 0.45, 0.55, 0.985, 1.06)), exit = hill(g, 0.06, 0.13, 0.32, 0.41);
      doors.tick(door, exit, v, a, t);
      drops.tick(cycle, v, a, stream);
      says.door = door > 0.35 ? OPEN : SHUT;
    }
    for (const q of riders) beat(q.rest, v, a, q.o.position);
  };
  root.userData.tick(0, 2, 0);

  const LOOK: Look = { top: '#22303d', bottom: '#07090c', key: '#fff0e2', power: 2.7, from: [-0.6, 0.75, 0.8], sky: '#c3d2ec', ground: '#3a1c18', ambient: 0.62, env: 0.6, glow: 0.25, blur: 0.35 };
  const m = doors.marks, center = mark(root, V(0, 0, 0)), middle = mark(body, V(0.06, 0.03, 0)), gate = mark(body, V(PLACE.mitral.x + 0.02, 0.0, 0)), chamber = mark(body, V(0.36, 0.02, 0));
  const at = { left: ride(0.4, -0.2, -0.03), right: ride(-0.06, -0.2, -0.03), hallL: ride(0.44, 0.42, -0.06), hallR: ride(-0.46, 0.28, -0.06), wall: ride(0.62, -0.28, 0), thin: ride(-0.33, -0.2, 0), lungs: ride(0.66, 0.74, -0.12), body: ride(0.06, 0.95, 0.0), spark: ride(PLACE.spark.x, PLACE.spark.y, 0.2), front: ride(0.2, -0.2, 0.3) };
  const levels: Level[] = [
    {
      show: 'Po co serce bije?',
      name: 'Serce', note: 'Pompa z mięśnia, wielkości Twojej pięści. Bije tu mniej więcej w prawdziwym tempie: raz na sekundę.',
      model: 'Kolory naczyń są umowne. Dookoła serca jest jeszcze cienki worek, którego nie narysowano.',
      anchor: center, radius: 1.0, view: V(0.1, 0.1, 1).normalize(), up: V(0, 1, 0), look: LOOK,
      labels: [
        { text: 'środek serca', at: at.front, enter: true },
        { text: 'rura do całego ciała (aorta)', more: 'Najgrubsza tętnica. Wychodzi z serca i rozgałęzia się aż do głowy, rąk i stóp.', at: ride(0.03, 0.93, 0.04) },
        { text: 'rura do płuc', more: 'Tędy krew jedzie do płuc po tlen. Nazwa ze szkoły: tętnica płucna.', at: ride(0.1, 0.52, 0.29) },
        { text: 'powrót z góry ciała', more: 'Tędy wraca krew z głowy i rąk. Oddała już część tlenu. Nazwa ze szkoły: żyła główna górna.', at: ride(-0.46, 0.8, 0.04) },
        { text: 'naczynia, które karmią serce', more: 'Serce też musi jeść i oddychać. Gdy taka rurka się zatka, dochodzi do zawału. Nazwa ze szkoły: naczynia wieńcowe.', at: ride(0.29, -0.3, 0.3) },
        { text: 'żółte: tłuszcz', more: 'Cienka, miękka warstwa. Osłania naczynia i jest zapasem energii dla mięśnia.', at: ride(-0.27, 0.12, 0.27) },
      ],
    },
    {
      pace: 0.3, show: 'Jak to działa?',
      name: 'Serce w środku', note: 'Dwie pompy obok siebie. Niebieska wysyła krew do płuc po tlen, a czerwona rozsyła ją po całym ciele.',
      model: 'Krew narysowano jako krople, a ruch zwolniono ponad trzy razy. Naprawdę krew wypełnia wszystko, a ta uboga w tlen jest ciemnoczerwona, nie niebieska.',
      anchor: middle, radius: 0.76, view: V(0.02, 0.1, 1).normalize(), up: V(0, 1, 0), look: { ...LOOK, blur: 0.25, exposure: 1.08, ambient: 0.8, from: [-0.45, 0.6, 0.95] },
      labels: [
        { text: 'drzwiczki (zastawka)', at: m.left, enter: true },
        { text: 'mocna pompa: do ciała', more: 'Pcha krew aż do głowy i stóp, dlatego ma najgrubszą ścianę. Nazwa ze szkoły: lewa komora.', at: at.left },
        { text: 'słabsza pompa: do płuc', more: 'Płuca są tuż obok, więc wystarczy lekkie pchnięcie i cienka ściana. Nazwa ze szkoły: prawa komora.', at: at.right },
        { text: 'poczekalnia (przedsionek)', more: 'Tu zbiera się krew, która wraca z ciała. Czeka, aż pompa pod spodem się rozluźni.', at: at.hallR },
        { text: 'druga poczekalnia', more: 'Tu wraca krew z płuc, już z tlenem. Nazwa ze szkoły: lewy przedsionek.', at: at.hallL },
        { text: 'wyjście do ciała', more: 'Też ma drzwiczki. Otwierają się, gdy pompa pcha, i zamykają, żeby krew nie wróciła.', at: m.out },
      ],
    },
    {
      pace: 0.3, show: 'Jak to działa?',
      name: 'Drzwiczki, czyli zastawka', note: 'Dwa cienkie płatki. Krew sama je otwiera i sama zamyka, więc płynie tylko w jedną stronę.',
      model: 'Ruch jest zwolniony ponad trzy razy, a linek jest naprawdę więcej. Krew narysowano jako krople.',
      anchor: gate, radius: 0.245, view: V(0.06, 0.16, 1).normalize(), up: V(0, 1, 0), look: { ...LOOK, blur: 0.55, exposure: 1.12, ambient: 0.8, from: [-0.4, 0.65, 0.95] },
      labels: [
        { text: SHUT, more: 'Gdy krew napiera z góry, płatki się rozchylają. Gdy napiera od dołu, dociska je do siebie.', at: m.leaf },
        { text: 'linki', more: 'Mocne jak sznurki. Trzymają płatki, żeby nie wywinęły się do góry jak parasol na wietrze.', at: m.cord },
        { text: 'mięsień, który napina linki', more: 'Napina się razem z całą pompą, więc linki są napięte dokładnie wtedy, gdy trzeba.', at: m.peg },
        { text: 'poczekalnia', more: 'Stąd krew wpływa do pompy, gdy drzwiczki są otwarte.', at: ride(0.42, 0.33, -0.03) },
        { text: 'pompa', more: 'Gdy się ściska, krew napiera do góry. Drzwiczki się zamykają i zostaje jej tylko wyjście do ciała.', at: ride(0.4, -0.12, -0.02) },
      ],
    },
  ];
  const door = levels[2].labels[0], tick = root.userData.tick;
  root.userData.tick = (t: number, level: number, dt: number) => { tick(t, level, dt); door.text = says.door; };
  return { root, levels, show: lesson((s) => { mood = s; }, { ...at, chamber, door: m.leaf, cord: m.cord, in: m.left, out: m.out }) };
}
