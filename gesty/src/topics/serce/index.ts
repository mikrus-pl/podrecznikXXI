import * as THREE from 'three';
import { between, type Body, fading, type Level, type Look, mark, V } from '../../playground/objects/shapes';
import { extras } from './dodatki';
import { blood } from './krew';
import { beat, type Drive, PLACE, shape, type Vec } from './ksztalt';
import { lesson } from './pokaz';
import { PACE, rhythm } from './rytm';
import { valves } from './zastawki';

/**
 * Serce: całe i bijące, potem rozcięte, na końcu jedna zastawka. Wszystkie poziomy to ten sam model w jednym ruchu.
 * Jedno uderzenie to jeden cykl: 0–0,35 komory się ściskają, do 0,45 puszczają, potem się napełniają, a na końcu przedsionki dopychają resztę.
 */
const ease = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
const hill = (f: number, a: number, b: number, c: number, d: number) => ease((f - a) / (b - a)) * (1 - ease((f - c) / (d - c)));
const SHUT = 'drzwiczki w sercu: zamknięte', OPEN = 'drzwiczki w sercu: otwarte';
/** Serce z naczyniami jest wyższe niż szersze; środek bryły ma wypaść w zerze. */
const BASE = V(-0.05, -0.09, 0.05), SIZE = 0.93;

export function heart(): Body {
  const root = new THREE.Group(), body = new THREE.Group();
  root.add(body);
  const drive: Drive = { uSqueeze: { value: new THREE.Vector2(0, 0) }, uSpark: { value: new THREE.Vector4(9, 9, 0, 0) } }, squeeze = drive.uSqueeze.value, spark = drive.uSpark.value;
  const { whole, half, parts } = shape(drive), doors = valves(), drops = blood(), beats = rhythm();
  fading(whole, between(0, 1.32));
  // Wnętrze pojawia się pod gotową ścianą, więc przy wejściu serce się „otwiera”.
  const inner = new THREE.Group();
  // Przy porównaniu ścian krople tylko by przeszkadzały.
  let wet = 1;
  inner.add(half, doors.group, fading(drops.mesh, () => wet));
  fading(inner, (l) => (l > 1.02 ? 1 : 0));
  body.add(whole, inner);
  const more = extras(body, parts, drive, beats);

  /** Podpisy idą razem z biciem. */
  const riders: { o: THREE.Object3D; rest: Vec }[] = [];
  const ride = (x: number, y: number, z: number) => { const rest = V(x, y, z), o = mark(body, rest); riders.push({ o, rest }); return o; };

  const says = { door: SHUT }, flow = { stage: 2, on: 0, t: 0 };
  root.userData.tick = (_t: number, level: number, dt: number) => {
    const g = beats.step(dt, level), act = beats.name, s = beats.real;
    // Zatrzymane drzwiczki stoją, a krew dalej płynie albo napiera.
    if (beats.held) flow.stage = act === 'otwarte' ? 2 : 3;
    flow.on += ((beats.held ? 1 : 0) - flow.on) * Math.min(1, s * 2.2);
    if (flow.on < 0.002) flow.on = 0;
    flow.t += s * 0.3;
    const v = hill(g, 0.02, 0.27, 0.34, 0.52) + (act === 'zamkniete' ? flow.on * 0.07 * Math.sin(flow.t * 5) : 0), a = Math.max(hill(g, 0.84, 0.95, 0.97, 1.1), hill(g + 1, 0.84, 0.95, 0.97, 1.1)) - 0.45 * hill(g, 0.1, 0.36, 0.42, 0.66);
    squeeze.set(v, a);
    // Prąd rusza tuż przed przedsionkami, a po krótkiej przerwie od czubka komór w górę.
    const lit = act === 'prad' ? 1 : 0, run = (g + 0.24) % 1;
    spark.set(run * 4.6, (run - 0.24) * 5, spark.z + (lit - spark.z) * Math.min(1, s * 4), spark.w + (lit * 0.5 - spark.w) * Math.min(1, s * 4));
    const door = Math.max(hill(g, 0.45, 0.55, 0.985, 1.06), hill(g + 1, 0.45, 0.55, 0.985, 1.06)), exit = hill(g, 0.06, 0.13, 0.32, 0.41);
    if (level > 1.02) {
      doors.tick(door, exit, v, a, flow.t);
      drops.tick(beats.cycle, v, a, flow);
      says.door = door > 0.35 ? OPEN : SHUT;
    }
    wet += ((act === 'sciany' ? 0 : 1) - wet) * Math.min(1, s * 5);
    if (wet > 0.99) wet = 1;
    more.tick(g, v, a, door, exit);
    body.scale.setScalar(SIZE * beats.zoom);
    body.position.copy(BASE).multiplyScalar(beats.zoom);
    for (const q of riders) beat(q.rest, v, a, q.o.position);
  };
  root.userData.tick(0, 2, 0);

  const LOOK: Look = { top: '#22303d', bottom: '#07090c', key: '#fff0e2', power: 2.7, from: [-0.6, 0.75, 0.8], sky: '#c3d2ec', ground: '#3a1c18', ambient: 0.62, env: 0.6, glow: 0.25, blur: 0.35 };
  const m = doors.marks, center = mark(root, V(0, 0, 0)), middle = mark(body, V(0.06, 0.03, 0)), gate = mark(body, V(PLACE.mitral.x + 0.02, 0.0, 0));
  const at = { left: ride(0.4, -0.2, -0.03), right: ride(-0.06, -0.2, -0.03), pumpL: ride(0.49, -0.34, -0.03), pumpR: ride(-0.27, -0.1, -0.03), hallL: ride(0.44, 0.42, -0.06), hallR: ride(-0.46, 0.28, -0.06), wall: ride(0.62, -0.28, 0), thin: ride(-0.33, -0.2, 0), spark: ride(PLACE.spark.x, PLACE.spark.y, 0.2), front: ride(0.2, -0.2, 0.3) };
  const levels: Level[] = [
    {
      show: 'Po co serce bije?',
      name: 'Serce', note: 'Serce to mięsień, który pompuje krew po całym ciele. Jest wielkości Twojej pięści. Na modelu bije mniej więcej w prawdziwym tempie: raz na sekundę.',
      model: 'Kolory rur z krwią wybraliśmy sami. Dookoła serca jest jeszcze cienki worek, którego nie narysowano.',
      anchor: center, radius: 1.0, view: V(0.1, 0.1, 1).normalize(), up: V(0, 1, 0), look: LOOK,
      labels: [
        { text: 'środek serca', at: at.front, enter: true },
        { text: 'rura z krwią dla całego ciała (aorta)', more: 'Wychodzi z serca. To najgrubsza rura z krwią, jaką masz, a jej odnogi sięgają głowy, rąk i stóp.', at: ride(0.03, 0.93, 0.04) },
        { text: 'rura, którą krew płynie do płuc', more: 'Serce wypycha tędy krew do płuc, żeby wzięła tam tlen z powietrza. Nazwa ze szkoły: tętnica płucna.', at: ride(0.1, 0.52, 0.29) },
        { text: 'rura, którą krew wraca z głowy i rąk', more: 'Krew oddała głowie i rękom część tlenu i wraca tędy do serca. Nazwa ze szkoły: żyła główna górna.', at: ride(-0.46, 0.8, 0.04) },
        { text: 'rurki z krwią, które karmią serce', more: 'Serce też potrzebuje jedzenia i tlenu. Gdy taka rurka się zatka, dochodzi do zawału. Nazwa ze szkoły: naczynia wieńcowe.', at: ride(0.29, -0.3, 0.3) },
        { text: 'warstwa tłuszczu na sercu', more: 'Cienką, miękką warstwę tłuszczu ma każde zdrowe serce. Osłania ona rurki z krwią i jest zapasem energii.', at: ride(-0.27, 0.12, 0.27) },
      ],
    },
    {
      pace: PACE[1], show: 'Jak serce pompuje krew?',
      name: 'Serce od środka', note: 'Serce to dwie pompy obok siebie. Niebieska wysyła krew do płuc po tlen, a czerwona rozsyła ją po całym ciele. Krew płynie w nich zawsze w jedną stronę.',
      model: 'Krew narysowano jako krople, a ruch zwolniono ponad trzy razy. Naprawdę krew wypełnia całe serce, a ta uboga w tlen jest ciemnoczerwona, nie niebieska.',
      anchor: middle, radius: 0.76, view: V(0.02, 0.1, 1).normalize(), up: V(0, 1, 0), look: { ...LOOK, blur: 0.25, exposure: 1.08, ambient: 0.8, from: [-0.45, 0.6, 0.95] },
      labels: [
        { text: 'drzwiczki w sercu (zastawka)', at: m.left, enter: true },
        { text: 'mocniejsza pompa serca: do całego ciała', more: 'Serce to dwie pompy obok siebie. Ta pcha krew aż do głowy i stóp, dlatego ma grubszą ścianę. Nazwa ze szkoły: lewa komora.', at: at.left },
        { text: 'słabsza pompa serca: do płuc', more: 'Serce to dwie pompy obok siebie. Ta pcha krew tylko do płuc, czyli blisko, więc wystarcza jej cieńszy mięsień. Nazwa ze szkoły: prawa komora.', at: at.right },
        { text: 'poczekalnia w sercu dla krwi z ciała', more: 'W tej części serca zbiera się krew, która wróciła z całego ciała. Zaraz spłynie do pompy poniżej, a ta wyśle ją do płuc. Nazwa ze szkoły: prawy przedsionek.', at: at.hallR },
        { text: 'poczekalnia w sercu dla krwi z płuc', more: 'W tej części serca zbiera się krew z tlenem, która wróciła z płuc. Zaraz spłynie do pompy poniżej, a ta wyśle ją do całego ciała. Nazwa ze szkoły: lewy przedsionek.', at: at.hallL },
        { text: 'tędy krew wypływa z serca do ciała', more: 'W tym miejscu serce ma drzwiczki. Otwierają się, gdy serce pcha krew, a potem się zamykają, żeby krew nie wróciła do środka.', at: m.out },
      ],
    },
    {
      pace: PACE[2], show: 'Skąd krew wie, którędy płynąć?',
      name: 'Drzwiczki w sercu, czyli zastawka', note: 'Krew z góry otwiera te drzwiczki, a krew od dołu dociska je i zamyka. Dzięki temu płynie przez serce tylko w jedną stronę.',
      model: 'Ruch jest zwolniony ponad trzy razy, a sznurków, które trzymają drzwiczki, jest naprawdę więcej. Krew narysowano jako krople.',
      anchor: gate, radius: 0.245, view: V(0.06, 0.16, 1).normalize(), up: V(0, 1, 0), look: { ...LOOK, blur: 0.55, exposure: 1.12, ambient: 0.8, from: [-0.4, 0.65, 0.95] },
      labels: [
        { text: SHUT, more: 'Drzwiczki to dwa cienkie płatki. Krew z góry je rozchyla, a krew od dołu dociska do siebie i zamyka. Dzięki temu nie może zawrócić.', at: m.leaf },
        { text: 'sznurki przy drzwiczkach w sercu', more: 'Drzwiczki w sercu puszczają krew tylko w jedną stronę. Mocne sznurki trzymają je, żeby nie wywinęły się jak parasol na wietrze.', at: m.cord },
        { text: 'mięsień, który pilnuje drzwiczek w sercu', more: 'Drzwiczki w sercu puszczają krew tylko w jedną stronę. Ten mięsień trzyma je na sznurkach, żeby krew nie wypchnęła ich na drugą stronę.', at: m.peg },
        { text: 'poczekalnia dla krwi w sercu', more: 'W tej części serca zbiera się krew, zanim spłynie niżej, do pompy, która pcha ją do całego ciała. Nazwa ze szkoły: lewy przedsionek.', at: ride(0.42, 0.33, -0.03) },
        { text: 'pompa w sercu, która pcha krew do ciała', more: 'Gdy ta część serca się ściska, krew domyka drzwiczki, którymi wpłynęła. Może więc wyjść tylko drugą stroną: do całego ciała. Nazwa ze szkoły: lewa komora.', at: ride(0.4, -0.12, -0.02) },
      ],
    },
  ];
  const door = levels[2].labels[0], tick = root.userData.tick;
  root.userData.tick = (t: number, level: number, dt: number) => { tick(t, level, dt); door.text = says.door; };
  return { root, levels, show: lesson(beats, root, (x, y, zoom = 1) => V(x, y, 0).multiplyScalar(SIZE).add(BASE).multiplyScalar(zoom), { ...at, ...more.marks, door: m.leaf, cord: m.cord, in: m.left, out: m.out }, more) };
}
