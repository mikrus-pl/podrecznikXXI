import * as THREE from 'three';
import { type Body, type Look, mark, V } from '../../playground/objects/shapes';
import { nand } from './bramka';
import { MM, NM, UM } from './miary';
import { chip } from './plytka';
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
  stack.group.userData.fade = (level: number) => (level > 1.12 && level < 3.7 ? 1 : 0);

  const a = plate.marks, s = stack.marks, g = gate.marks, f = fet.marks;
  const L = {
    a: { text: '', at: g.a }, b: { text: '', at: g.b }, y: { text: '', at: g.y }, n: { text: '', at: g.n, enter: true }, p: { text: '', at: g.p },
    gate: { text: '', at: f.gate }, channel: { text: '', at: f.channel },
  };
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
    if (level < 3.6) stack.tick(t, level);
    gate.tick(t, level);
    fet.tick(t, level, dt);
    tell();
  };

  return {
    root,
    levels: [
      {
        name: 'Mikroprocesor', note: 'Kawałek krzemu wielkości paznokcia, a w nim ponad 10 miliardów przełączników. Tęczę tworzą równe rzędy drucików.',
        model: 'Układ odwrócono: w komputerze strona z połączeniami leży pod spodem, przylutowana do płytki. Rozkład części uproszczono.',
        anchor: mark(root, a.center.position.clone().add(V(-0.6, 0, 1.6)).multiplyScalar(MM)), radius: 0.5, view: V(-0.2, 1.05, 1).normalize(), up: V(0, 1, 0), look: LOOK,
        labels: [
          { text: 'rdzeń', at: a.core, enter: true }, { text: 'wspólna pamięć podręczna', at: a.l3 }, { text: 'układ graficzny', at: a.gpu }, { text: 'kontrolery pamięci', at: a.edge },
          { text: 'kondensatory', at: a.caps }, { text: 'płytka z miedzianymi ścieżkami', at: a.board },
        ],
      },
      {
        name: 'Pojedynczy rdzeń', note: 'Rdzeń ma ok. 2 milimetrów i ciągnie się aż po horyzont. Nad jego tranzystorami leży kilkanaście pięter miedzianych połączeń.',
        model: 'Piętra odsłonięto, usuwając izolację. Świecące impulsy pokazują napięcie; takt zegara zwolniono ok. 10 miliardów razy.',
        anchor: s.view, radius: 6 * UM, view: V(0.2, 0.36, 1).normalize(), up: V(0, 1, 0), look: { ...LOOK, top: '#28344e', bottom: '#0a0d18', fog: [6, 160], blur: 0.15, exposure: 1.1 },
        labels: [
          { text: 'tranzystory', at: s.floor, enter: true }, { text: 'górne piętro: zasilanie', at: s.top }, { text: 'niższe piętra: coraz cieńsze ścieżki', at: s.step },
          { text: 'impuls w takt zegara', at: s.pulse },
        ],
      },
      {
        name: 'Bramka logiczna', note: 'Cztery tranzystory tworzą bramkę NAND. Jej wyjście ma 0 tylko wtedy, gdy oba wejścia mają 1.',
        model: 'Bursztynowy metal ma napięcie (1), błękitne grzbiety przewodzą, białe kulki to elektrony. Izolację i część metalu usunięto.',
        anchor: g.center, radius: 122 * NM, view: V(0.36, 1.3, 1).normalize(), up: V(0, 1, 0), look: { ...LOOK, top: '#202a44', bottom: '#070912', blur: 0.8, fog: [1.6, 7], exposure: 1.0, power: 2.3, from: [-0.3, 0.9, 0.7] },
        labels: [L.a, L.b, L.y, L.n, L.p, { text: 'zasilanie', at: g.hi }, { text: 'masa', at: g.lo }],
      },
      {
        name: 'Tranzystor', note: 'Żeberko krzemu ma tylko 16 atomów szerokości. Napięcie na bramce tworzy w nim kanał, którym płyną elektrony.',
        model: 'Przód bramki zdjęto. Elektrony są umownymi kulkami, a ich ruch zwolniono ok. 10 bilionów razy.',
        anchor: f.center, radius: 34 * NM, view: V(0.42, 0.5, 0.76).normalize(), up: V(0, 1, 0), look: { ...LOOK, top: '#1a2540', bottom: '#05070e', blur: 0.45, fog: [1.6, 6], exposure: 1.05 },
        labels: [
          L.gate, L.channel, { text: 'źródło', at: f.source }, { text: 'dren', at: f.drain }, { text: 'żeberko: 16 atomów w poprzek', at: f.section }, { text: 'cienka warstwa izolacji', at: f.film },
        ],
      },
    ],
  };
}
