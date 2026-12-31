import * as THREE from 'three';
import { between, type Body, fading, type Level, type Look, mark, V } from '../../playground/objects/shapes';
import { eyeball, SHELL, SPOT } from './galka';
import { catcher } from './lapacz';
import { type Eye, lesson } from './pokaz';
import { retina } from './siatkowka';

/**
 * Oko: całe w przekroju, jego dno, jeden czujnik i łapacz światła w tym czujniku. Na każdym poziomie światło biegnie w prawo.
 * Siatkówka i pręcik leżą w oku w swojej skali; dopiero krążki i łapacze są powiększone względem reszty.
 */
const MICRO = 0.001, NANO = 0.0043;
const ease = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };

export function eye(): Body {
  const root = new THREE.Group(), body = new THREE.Group();
  body.position.set(-0.12, 0, 0);
  root.add(body);
  const ball = eyeball(), floor = retina(), trap = catcher();
  fading(ball.group, between(0, 1.43));
  const turn = new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), SPOT), here = V(Math.cos(SPOT), Math.sin(SPOT), 0).multiplyScalar(SHELL.inner);
  floor.group.position.copy(here);
  floor.group.scale.setScalar(MICRO);
  floor.group.quaternion.copy(turn);
  trap.group.position.copy(floor.target).add(V(0, 0.05, 0.05));
  trap.group.scale.setScalar(NANO);
  fading(trap.group, between(3.6, 5));
  floor.group.add(trap.group);
  body.add(ball.group, floor.group);

  let state: Eye = {};
  const now = { pupil: 0.14, near: 0, light: 1, signal: 1, rain: 1 };
  root.userData.tick = (t: number, level: number, dt: number) => {
    // Bez pokazu światło raz przygasa, raz jaśnieje, a dziura robi swoje.
    const dusk = 0.5 + 0.5 * Math.sin(t * 0.7), aim = {
      pupil: state.pupil ?? 0.105 + 0.1 * dusk, near: state.near === 'swing' ? ease(0.5 - 0.85 * Math.cos(t * 0.9)) : state.near ?? 0, light: state.light ?? 1.05 - 0.6 * dusk, signal: state.signal ?? 1, rain: state.rain ?? 1,
    };
    const go = (k: keyof typeof now, speed: number) => { now[k] += (aim[k] - now[k]) * Math.min(1, dt * speed); };
    go('pupil', 2.6); go('near', 2); go('light', 3); go('signal', 3); go('rain', 4);
    if (level < 2) ball.tick(t, now);
    if (level > 1.2) floor.tick(t, level, now.rain);
    trap.tick(t, level, dt);
  };
  for (const l of [1, 2, 3, 4]) root.userData.tick(0, l, 0);

  const LOOK: Look = { top: '#1b2a36', bottom: '#06080b', key: '#fff3e4', power: 2.6, from: [-0.5, 0.75, 0.85], sky: '#c3d6ee', ground: '#33201c', ambient: 0.7, env: 0.65, glow: 0.24, blur: 0.25 };
  const local = (x: number, y: number, z: number) => V(x, y, z).normalize().applyQuaternion(turn), up = V(0, 1, 0).applyQuaternion(turn);
  const b = ball.marks, f = floor.marks, c = trap.marks;
  const levels: Level[] = [
    {
      show: 'Jak to się dzieje, że widzisz?',
      name: 'Oko w przekroju', note: 'Kulka wielkości monety pięciozłotowej, wypełniona przezroczystą galaretką. Światło wpada z przodu i trafia na dno.',
      model: 'Promieni naprawdę nie widać z boku. Dwa kolory tylko odróżniają światło z góry od światła z dołu. Nerw przesunięto, żeby był na przekroju.',
      anchor: mark(root, V(0.02, 0, 0)), radius: 0.93, view: V(-0.86, 0.22, 1).normalize(), up: V(0, 1, 0), look: LOOK,
      labels: [
        { text: 'dno oka (siatkówka)', at: mark(body, here.clone().setZ(0.01)), enter: true },
        { text: 'przednia szybka (rogówka)', more: 'Przezroczysta i wypukła. To ona skupia światło najmocniej, a soczewka dodaje resztę i ustawia ostrość.', at: b.cornea },
        { text: 'dziura (źrenica)', more: 'Czarna kropka w oku to zwykły otwór. W środku jest ciemno, dlatego wydaje się czarna.', at: b.pupil },
        { text: 'kolorowa zasłonka (tęczówka)', more: 'Zmniejsza dziurę, gdy jest jasno, i powiększa, gdy ciemno. To jej kolor nazywamy kolorem oczu.', at: b.iris },
        { text: 'soczewka', more: 'Miękka i przezroczysta. Robi się grubsza, gdy patrzysz na coś z bliska.', at: b.lens },
        { text: 'kabel do mózgu (nerw wzrokowy)', more: 'Ponad milion cienkich przewodów. Tam, gdzie wychodzą z oka, nie ma czujników, więc to miejsce nic nie widzi.', at: b.nerve },
        { text: 'mięsień, który obraca oko', more: 'Każde oko ma sześć takich mięśni. Ruszają nim, gdy patrzysz w bok albo czytasz.', at: b.muscle },
      ],
    },
    {
      pace: 0.8, show: 'Co tu się dzieje?',
      name: 'Dno oka z bliska', note: 'Warstwa cieńsza niż pół milimetra. Smukłe i grube czujniki łapią światło, a wiadomość wraca w lewo i biegnie do mózgu.',
      model: 'Komórki rozsunięto i część pominięto, żeby było widać pojedyncze. Barwy są umowne, a wiadomość naprawdę nie świeci.',
      anchor: f.center, radius: 0.0112, view: local(-0.22, 0.2, 1), up, look: { ...LOOK, top: '#1d2230', bottom: '#07070c', blur: 0.7, exposure: 1.12, ambient: 0.8, fog: [1.25, 2.6] },
      labels: [
        { text: 'smukły czujnik (pręcik)', at: f.rods, enter: true },
        { text: 'gruby czujnik (czopek)', more: 'Rozróżnia kolory, ale potrzebuje dużo światła. Są trzy rodzaje: na czerwony, zielony i niebieski.', at: f.cone },
        { text: 'pośrednik', more: 'Zbiera wiadomości od kilku czujników naraz i podaje je dalej.', at: f.middle },
        { text: 'nadawca', more: 'Sprawdza, czy obok jest jaśniej, czy ciemniej, i wysyła gotową wiadomość do mózgu.', at: f.send },
        { text: 'przewody do mózgu', more: 'Biegną po wierzchu, przed czujnikami. Są przezroczyste, więc prawie nie przeszkadzają światłu.', at: f.wires },
        { text: 'ciemne tło', more: 'Pochłania resztę światła, żeby nie odbijało się w oku i nie psuło obrazu.', at: f.dark },
      ],
    },
    {
      pace: 0.8, show: 'Co tu się dzieje?',
      name: 'Jeden czujnik, czyli pręcik', note: 'W środku leży stos krążków. Światło, które przejdzie przez jeden, może trafić w następny, więc mniej się go marnuje.',
      model: 'Krążki są naprawdę dużo cieńsze i jest ich około tysiąca. Światło narysowano jako smugę.',
      anchor: f.rod, radius: 0.00148, view: local(-0.2, 0.26, 1), up, look: { ...LOOK, top: '#251c34', bottom: '#08060d', blur: 0.4, exposure: 1.12, ambient: 0.8, fog: [1.15, 1.9] },
      labels: [
        { text: 'krążek z łapaczami światła', at: f.discs, enter: true },
        { text: 'ściana czujnika', more: 'Gdy światło trafi w krążek, zmienia się na niej prąd. To właśnie jest wiadomość dla następnej komórki.', at: f.wall },
        { text: 'szyjka', more: 'Wąskie przejście. Tędy trafiają do stosu części na nowe krążki, bo stare ciągle się zużywają.', at: f.neck },
        { text: 'elektrownie (mitochondria)', more: 'Czujnik zużywa bardzo dużo energii, więc ma ich pełno tuż obok stosu.', at: f.power },
      ],
    },
    {
      show: 'Co tu się dzieje?',
      name: 'Łapacz światła', note: 'Fioletowa cząsteczka trzyma w środku zgięty haczyk. Światło go prostuje i to jest początek widzenia.',
      model: 'Kształty uproszczono, a ruch bardzo zwolniono. Względem krążka cząsteczkę powiększono kilkadziesiąt razy.',
      anchor: c.center, radius: 0.0000245, view: local(-0.12, 0.16, 1), up, look: { ...LOOK, top: '#2a1d38', bottom: '#09060e', blur: 0.8, exposure: 1.1, ambient: 0.75, fog: [1.2, 2.3], glow: 0.36 },
      labels: [
        { text: 'haczyk zgięty: czeka', more: 'Powstaje z witaminy A, którą ciało robi na przykład z marchewki. Gdy jej brakuje, trudniej widzieć o zmierzchu. Nazwa: retinal.', at: c.hook },
        { text: 'łapacz światła', more: 'Trzyma haczyk w środku. Gdy haczyk się prostuje, łapacz zmienia kształt. Nazwa ze szkoły: rodopsyna.', at: c.body },
        { text: 'stąd rusza wiadomość', more: 'Rozchylona część zaczepia sąsiednie cząsteczki, a one następne. Tak z odrobiny światła robi się silny sygnał.', at: c.out },
        { text: 'ściana krążka', more: 'Dwie warstwy cząsteczek tłuszczu. Łapacze tkwią w nich jeden obok drugiego i mogą się przesuwać.', at: c.membrane },
        { text: 'drugi łapacz', more: 'W jednym czujniku jest ich około stu milionów. Dzięki temu wystarcza mu odrobina światła.', at: c.other },
      ],
    },
  ];
  const hook = levels[3].labels[0], tick = root.userData.tick;
  root.userData.tick = (t: number, level: number, dt: number) => { tick(t, level, dt); hook.text = trap.says.hook; };
  return { root, levels, show: lesson((s) => { state = s; trap.put(s.trap ?? null); }, { lens: b.lens, cornea: b.cornea, pupil: b.pupil, front: b.front, low: b.low, high: b.high, nerve: b.nerve, slim: f.slim, thick: f.thick, sensors: f.sensors, wires: f.wires, start: f.start, stack: f.stack, hook: c.top }) };
}
