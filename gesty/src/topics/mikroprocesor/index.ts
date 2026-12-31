import * as THREE from 'three';
import { type Body, fading, type Label, type Look, mark, V } from '../../playground/objects/shapes';
import { nand } from './bramka';
import { crews } from './grupka';
import { toward } from './lampki';
import { equation, numbers } from './liczby';
import { MM, NM, UM } from './miary';
import { lesson, type Scene } from './pokaz';
import { chip } from './plytka';
import { adder } from './sumator';
import { finfet } from './tranzystor';
import { city, REACH } from './warstwy';

/**
 * Mikroprocesor od laminatu 35 mm do jednego tranzystora z kanałem szerokim na 6 nm, w jednej prawdziwej skali.
 * Grupy mają własne jednostki (milimetry, mikrometry, nanometry) i wspólny początek w tranzystorze z poziomu 4.
 */
const LOOK: Look = { top: '#1b2230', bottom: '#05060a', key: '#fff2e2', power: 2.8, sky: '#c4d6ff', ground: '#2a1d18', ambient: 0.6, env: 0.9, hollow: 1, blur: 0.5, glow: 0.2, exposure: 1.05 };

export function processor(): Body {
  const root = new THREE.Group();
  const hole = { x0: REACH.x0 / 1e3, x1: REACH.x1 / 1e3, z0: REACH.z0 / 1e3, z1: REACH.z1 / 1e3 };
  const plate = chip(hole), stack = city(), gate = nand(), fet = finfet();
  plate.group.scale.setScalar(MM);
  stack.group.scale.setScalar(UM);
  gate.group.scale.setScalar(NM);
  fet.group.scale.setScalar(NM);
  root.add(plate.group, stack.group, gate.group, fet.group);
  // Z daleka wykop w rdzeniu jest mniejszy od piksela.
  stack.group.userData.fade = (level: number) => (level > 1.12 && level < 3.7 ? 1 - (level > 2.4 ? gate.mood.clear : 0) : 0);

  // --- pokaz: na każdym poziomie stoi własna scena, a krok mówi, co ma robić ---
  const time = { value: 0 }, asked = equation(), rows = numbers(time), pair = crews(time), five = adder(time);
  plate.group.add(asked.group);
  stack.group.add(rows.group);
  gate.group.add(pair.group, five.group);
  /** Poziom, na którym dzieje się krok pokazu; 0 poza pokazem. */
  let staged = 0;
  /** Sceny innych poziomów zostają, jak były, bo podczas przelotu jeszcze je widać. */
  const play = (level: number, s: Scene) => {
    staged = level;
    asked.play(level === 1 ? s.ask ?? null : null);
    plate.work.play(level === 1 ? s.ask ?? null : null);
    if (level === 2) rows.play(s.rows ?? null);
    if (level === 3) { pair.play(s.pair ?? null); five.play(!!s.five); gate.put(s.inputs ?? null); }
    if (level === 4) fet.put(s.tap ?? null);
  };
  const end = () => {
    staged = 0;
    asked.play(null); plate.work.play(null); rows.play(null); pair.play(null); five.play(false); gate.put(null); fet.put(null);
  };
  // Nad i pod zdjętym przodem poziomu 3 nie mają prześwitywać wyższe poziomy.
  fading(plate.group, (level) => (level > 2.4 ? 1 - gate.mood.clear : 1));
  /**
   * W głębi pokazu otoczenie gaśnie, a przed sceną robi się pusto. Progi mają zapas, bo po locie przez kilka poziomów widok zatrzymuje się
   * tam, gdzie wypada z odległości: przy lampkach na poziomie 2,4, przy kranie na 3,7.
   */
  const calm = (level: number, dt: number) => {
    const deep = (staged === 3 && level > 2.6) || (staged === 4 && level > 3.2) ? 1 : 0, dark = deep || (staged === 2 && rows.on) ? 1 : 0;
    gate.mood.clear = toward(gate.mood.clear, deep, dt * 2);
    gate.mood.hush = toward(gate.mood.hush, dark, dt * 2);
    stack.mood.hush = toward(stack.mood.hush, dark, dt * 1.6);
  };

  const a = plate.marks, s = stack.marks, g = gate.marks, f = fet.marks;
  const L = {
    a: { text: '', at: g.a, more: 'Tym kabelkiem przychodzi sygnał, zwykle od innego takiego zespołu. Jest albo go nie ma, nic pośrodku.' },
    b: { text: '', at: g.b, more: 'Drugi sygnał działa tak samo jak pierwszy. Każdy z nich obsługuje dwa krany: jeden na dole i jeden na górze.' },
    y: { text: '', at: g.y, more: 'To odpowiedź całego zespołu. Biegnie stąd do następnych. Gaśnie tylko wtedy, gdy oba sygnały są włączone.' },
    n: { text: '', at: g.n, enter: true },
    p: { text: '', at: g.p, more: 'Te dwa krany działają na odwrót: otwierają się, gdy sygnału nie ma. Wtedy wyjście dostaje prąd i świeci.' },
    gate: { text: '', at: f.gate, more: 'To kurek kranu. Gdy przychodzi do niego sygnał, otwiera drogę pod spodem. Nazwa ze szkoły: bramka.' },
    channel: { text: '', at: f.channel, more: 'Sygnał z góry przyciąga tu kulki prądu, jak magnes opiłki. Robi się z nich droga na drugą stronę. Nazwa ze szkoły: kanał.' },
    source: { text: 'stąd rusza prąd', at: f.source, more: 'Tu czekają kulki prądu. Ruszają, gdy tylko otworzy się droga. Nazwa ze szkoły: źródło.' },
    drain: { text: 'tu prąd dopływa', at: f.drain, more: 'Kulki docierają tu tylko wtedy, gdy kran jest odkręcony. Nazwa ze szkoły: dren, czyli odpływ.' },
  } satisfies Record<string, Label>;
  const tell = () => {
    L.a.text = gate.says.a; L.b.text = gate.says.b; L.y.text = gate.says.y; L.n.text = gate.says.n; L.p.text = gate.says.p;
    L.gate.text = fet.says.gate; L.channel.text = fet.says.channel;
  };
  tell();

  const eye = plate.sky.uEye.value as THREE.Vector3, sun = plate.sky.uSun.value as THREE.Vector3, sun2 = plate.sky.uSun2.value as THREE.Vector3;
  const turn = new THREE.Quaternion(), inverse = new THREE.Matrix4();
  root.userData.tick = (t: number, level: number, dt: number, look?: { camera?: THREE.Camera }) => {
    if (look?.camera) {
      // Barwy zależą od kąta patrzenia i światła, więc potrzebne jest położenie oka w milimetrach układu.
      eye.setFromMatrixPosition(look.camera.matrixWorld).applyMatrix4(inverse.copy(plate.group.matrixWorld).invert());
      turn.setFromRotationMatrix(plate.group.matrixWorld).invert().multiply(look.camera.quaternion);
      sun.set(-0.55 + 0.1 * Math.sin(t * 0.35), 0.8, 0.75).normalize().applyQuaternion(turn);
      sun2.set(0.75, 0.55 + 0.08 * Math.sin(t * 0.27 + 1), -0.35).normalize().applyQuaternion(turn);
    }
    time.value = t;
    calm(level, dt);
    asked.tick(dt);
    plate.work.tick(t, dt);
    rows.tick(dt);
    pair.tick(dt);
    five.tick(dt);
    if (level < 3.6) stack.tick(t, level);
    gate.tick(t, level);
    fet.tick(t, level, dt);
    tell();
  };

  return {
    root,
    show: lesson({ play, end, asked, rows, pair, five, tap: fet, floor: s.floor }),
    levels: [
      {
        show: 'Jak komputer liczy 2 + 2?',
        name: 'Procesor', note: 'To on liczy wszystko w komputerze. Jest wielki jak paznokieć, a ma w środku ponad 10 miliardów maleńkich kranów dla prądu.',
        model: 'Układ odwrócono: w komputerze strona z połączeniami leży pod spodem, przylutowana do płytki. Rozkład części uproszczono.',
        anchor: mark(root, a.center.position.clone().add(V(-0.6, 0, 1.6)).multiplyScalar(MM)), radius: 0.5, view: V(-0.2, 1.05, 1).normalize(), up: V(0, 1, 0), look: LOOK,
        labels: [
          { text: 'tu się liczy', at: a.core, enter: true }, { text: 'podręczna pamięć', more: 'Tu procesor odkłada to, co zaraz znów się przyda. Sięga tu dużo szybciej niż do zwykłej pamięci komputera.', at: a.l3 }, { text: 'część od obrazu', more: 'Liczy to, co widać na ekranie. Ma wielu małych pracowników: każdy maluje swój kawałek obrazu, wszyscy naraz.', at: a.gpu }, { text: 'drzwi do pamięci', more: 'Tędy procesor wymienia dane ze zwykłą pamięcią komputera, która jest osobną częścią.', at: a.edge },
          { text: 'zapasy prądu', more: 'Gdy procesor nagle potrzebuje więcej prądu, dostaje go od razu stąd. Nazwa ze szkoły: kondensatory.', at: a.caps }, { text: 'płytka z kabelkami', more: 'Miedziane kreski to płaskie kabelki. Łączą procesor z resztą komputera.', at: a.board },
        ],
      },
      {
        show: 'Co tu się dzieje?',
        name: 'Z bliska: piętra kabelków', note: 'To miasto z kabelków. Na samym dole są krany dla prądu, a nad nimi kilkanaście pięter miedzianych dróg, którymi biegną sygnały.',
        model: 'Piętra odsłonięto, żeby było je widać. Świecące impulsy to sygnały; naprawdę są ok. 10 miliardów razy szybsze.',
        anchor: s.view, radius: 6 * UM, view: V(0.2, 0.36, 1).normalize(), up: V(0, 1, 0), look: { ...LOOK, top: '#28344e', bottom: '#0a0d18', fog: [6, 160], blur: 0.15, exposure: 1.1 },
        labels: [
          { text: 'na dole: krany dla prądu', at: s.floor, enter: true }, { text: 'na górze: grube, dla prądu', more: 'Te kabelki są najgrubsze, bo rozprowadzają prąd po całym procesorze. Przez cienkie płynąłby z trudem.', at: s.top }, { text: 'niżej: coraz cieńsze', more: 'Najcieńsze łączą sąsiadów, jak małe uliczki. Grubsze, wyżej, prowadzą dalej, jak autostrady.', at: s.step },
          { text: 'sygnał w drodze', more: 'Procesor pracuje w równym rytmie, kilka miliardów uderzeń na sekundę. Z każdym uderzeniem sygnały ruszają dalej.', at: s.pulse },
        ],
      },
      {
        show: 'Co tu się dzieje?', pace: 0.5,
        name: 'Cztery krany razem', note: 'Cztery krany pilnują jednej zasady: wyjście gaśnie tylko wtedy, gdy oba sygnały są włączone. Z samych takich zespołów można zbudować cały procesor.',
        model: 'Świecący na żółto kabelek ma sygnał, niebieski kran jest otwarty, a białe kulki to prąd. Część kabelków zdjęto, żeby było widać środek.',
        anchor: g.center, radius: 122 * NM, view: V(0.36, 1.3, 1).normalize(), up: V(0, 1, 0), look: { ...LOOK, top: '#202a44', bottom: '#070912', blur: 0.8, fog: [1.6, 7], exposure: 1.0, power: 2.3, from: [-0.3, 0.9, 0.7] },
        labels: [L.a, L.b, L.y, L.n, L.p, { text: 'stąd płynie prąd', more: 'Tu prąd jest zawsze. Gdy otworzy się górny kran, wyjście dostaje go stąd i się zapala. Nazwa ze szkoły: zasilanie.', at: g.hi }, { text: 'tędy prąd odpływa', more: 'To jakby odpływ w zlewie. Gdy oba dolne krany się otworzą, sygnał z wyjścia ucieka tędy i wyjście gaśnie.', at: g.lo }],
      },
      {
        show: 'Co tu się dzieje?', pace: 0.7,
        name: 'Jeden kran dla prądu', note: 'Sygnał z góry otwiera drogę i prąd płynie. Bez sygnału droga znika. Cały kran jest szeroki na 16 atomów.',
        model: 'Przód zdjęto, żeby było widać środek. Białe kulki to elektrony, czyli prąd; naprawdę są ok. 10 bilionów razy szybsze.',
        anchor: f.center, radius: 34 * NM, view: V(0.42, 0.5, 0.76).normalize(), up: V(0, 1, 0), look: { ...LOOK, top: '#1a2540', bottom: '#05070e', blur: 0.45, fog: [1.6, 6], exposure: 1.05 },
        labels: [
          L.gate, L.channel, L.source, L.drain, { text: 'szerokość: 16 atomów', more: 'Włos jest ponad 10 tysięcy razy grubszy. Dlatego na jednym paznokciu mieszczą się miliardy takich kranów.', at: f.section }, { text: 'cieniutka przegroda', more: 'Oddziela sygnał od drogi dla prądu. Sygnał działa przez nią, tak jak magnes działa przez kartkę.', at: f.film },
        ],
      },
    ],
  };
}
