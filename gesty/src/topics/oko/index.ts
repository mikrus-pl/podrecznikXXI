import * as THREE from 'three';
import { between, type Body, fading, type Level, type Look, mark, V } from '../../playground/objects/shapes';
import { type BallState, eyeball, SHELL, SPOT } from './galka';
import { catcher } from './lapacz';
import { surroundings } from './okolica';
import { Act, lesson } from './pokaz';
import { retina } from './siatkowka';

/**
 * Oko: całe w przekroju, jego dno, jeden czujnik i łapacz światła w tym czujniku. Na każdym poziomie światło biegnie w prawo.
 * Siatkówka i pręcik leżą w oku w swojej skali; dopiero krążki i łapacze są powiększone względem reszty.
 */
const MICRO = 0.001, NANO = 0.0043;

export function eye(): Body {
  const root = new THREE.Group(), body = new THREE.Group();
  body.position.set(-0.12, 0, 0);
  root.add(body);
  const act = new Act(), ball = eyeball(), near = surroundings(act), floor = retina(act), trap = catcher(act);
  fading(ball.group, between(0, 1.43));
  const turn = new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), SPOT), here = V(Math.cos(SPOT), Math.sin(SPOT), 0).multiplyScalar(SHELL.inner);
  floor.group.position.copy(here);
  floor.group.scale.setScalar(MICRO);
  floor.group.quaternion.copy(turn);
  trap.group.position.copy(floor.target).add(V(0, 0.05, 0.05));
  trap.group.scale.setScalar(NANO);
  fading(trap.group, between(3.6, 5));
  floor.group.add(trap.group);
  body.add(ball.group, near.group, floor.group);

  const now: BallState = { pupil: 0.14, near: 0, light: 1, signal: 1, whole: 0 };
  root.userData.tick = (t: number, level: number, dt: number) => {
    act.tick(dt, level);
    // Bez pokazu światło raz przygasa, raz jaśnieje, a dziura robi swoje.
    const dusk = 0.5 + 0.5 * Math.sin(t * 0.7), aim = near.tick(t, dt) ?? { pupil: 0.105 + 0.1 * dusk, near: 0, light: 1.05 - 0.6 * dusk, signal: 1, whole: 0 };
    const go = (k: 'pupil' | 'near' | 'light' | 'signal', speed: number) => { now[k] += (aim[k] - now[k]) * Math.min(1, dt * speed); };
    go('pupil', act.scene ? 8 : 2.6); go('near', 8); go('light', 3); go('signal', 3);
    now.whole = aim.whole;
    now.fan = aim.fan;
    if (level < 2) ball.tick(t, now);
    if (level > 1.2) floor.tick(t, level, dt);
    trap.tick(t, level, dt);
  };
  for (const l of [1, 2, 3, 4]) root.userData.tick(0, l, 0);

  const LOOK: Look = { top: '#1b2a36', bottom: '#06080b', key: '#fff3e4', power: 2.6, from: [-0.5, 0.75, 0.85], sky: '#c3d6ee', ground: '#33201c', ambient: 0.7, env: 0.65, glow: 0.24, blur: 0.25 };
  const local = (x: number, y: number, z: number) => V(x, y, z).normalize().applyQuaternion(turn), up = V(0, 1, 0).applyQuaternion(turn);
  const b = ball.marks, f = floor.marks, c = trap.marks;
  const levels: Level[] = [
    {
      show: 'Jak to się dzieje, że widzisz?',
      name: 'Oko w przekroju', note: 'Oko to kulka wielkości monety pięciozłotowej, wypełniona przezroczystą galaretką. Światło wpada do niej z przodu i trafia na tylną ścianę, czyli dno oka.',
      model: 'Promieni światła naprawdę nie widać z boku. Dwa kolory tylko odróżniają światło z góry od światła z dołu. Kabel, który łączy oko z mózgiem, trochę przesunęliśmy, żeby było go widać.',
      anchor: mark(root, V(0.02, 0, 0)), radius: 0.93, view: V(-0.86, 0.22, 1).normalize(), up: V(0, 1, 0), look: LOOK,
      labels: [
        { text: 'dno oka (siatkówka)', at: mark(body, here.clone().setZ(0.01)), enter: true },
        { text: 'przednia szybka oka (rogówka)', more: 'Jest przezroczysta i wypukła jak lupa. Skupia światło tak, że z tyłu oka powstaje obraz.', at: b.cornea, clear: ball.front },
        { text: 'czarny otwór w oku (źrenica)', more: 'Czarna kropka w oku to zwykły otwór, którym wpada światło. W środku oka jest ciemno, dlatego kropka wydaje się czarna.', at: b.pupil, clear: ball.front },
        { text: 'kolorowa część oka (tęczówka)', more: 'To ona bywa niebieska, zielona albo brązowa. Działa jak zasłonka: gdy jest jasno, zmniejsza czarny otwór w środku oka, a gdy ciemno, powiększa go.', at: b.iris, clear: ball.front },
        { text: 'soczewka w oku', more: 'Działa jak lupa, która zmienia kształt: robi się grubsza, gdy patrzysz na coś z bliska, i cieńsza, gdy patrzysz w dal. Dlatego widzisz ostro.', at: b.lens, clear: ball.front },
        { text: 'kabel z oka do mózgu (nerw wzrokowy)', more: 'To ponad milion cienkich przewodów. W miejscu, w którym wychodzą z oka, nie ma czujników światła, więc tam oko nic nie widzi.', at: b.nerve },
        { text: 'mięsień, który obraca oko', more: 'Każde oko ma sześć takich mięśni. Ruszają nim, gdy patrzysz w bok albo czytasz.', at: b.muscle },
      ],
    },
    {
      pace: 0.8, show: 'Jak dno oka łapie światło?',
      name: 'Dno oka, czyli jego tylna ściana', note: 'Jest cieńsza niż pół milimetra. Mieszczą się w niej miliony smukłych i grubych komórek, które czują światło. Dają o nim znać mózgowi i dzięki temu widzisz.',
      model: 'Komórki rozsunęliśmy, a część pominęliśmy, żeby było widać pojedyncze. Kolory wybraliśmy sami, a wiadomość do mózgu naprawdę nie świeci.',
      anchor: f.center, radius: 0.0112, view: local(-0.22, 0.2, 1), up, look: { ...LOOK, top: '#1d2230', bottom: '#07070c', blur: 0.7, exposure: 1.12, ambient: 0.8, fog: [1.25, 2.6] },
      labels: [
        { text: 'smukły czujnik światła w oku (pręcik)', at: f.rods, enter: true },
        { text: 'czujnik kolorów w oku (czopek)', more: 'Dzięki takim czujnikom widzisz kolory. Są trzy rodzaje: na światło czerwone, zielone i niebieskie. Nocą zawodzą, bo potrzebują dużo światła.', at: f.cone },
        { text: 'komórka oka, która zbiera wiadomości', more: 'Dostaje wiadomości od kilku czujników światła na dnie oka, łączy je i przekazuje dalej, w stronę mózgu.', at: f.middle },
        { text: 'komórka oka, która śle wiadomości do mózgu', more: 'Sprawdza, gdzie w oku jest jaśniej, a gdzie ciemniej, i wysyła o tym wiadomość do mózgu.', at: f.send },
        { text: 'przewody z oka do mózgu', more: 'Niosą do mózgu wiadomości o tym, co widzisz. W oku leżą na drodze światła, ale są przezroczyste, więc prawie mu nie przeszkadzają.', at: f.wires },
        { text: 'ciemna warstwa z tyłu oka', more: 'Leży za czujnikami światła. Pochłania światło, którego one nie złapały, żeby nie odbijało się w oku i nie psuło obrazu.', at: f.dark },
      ],
    },
    {
      pace: 0.8, show: 'Jak działa czujnik światła w oku?',
      name: 'Czujnik światła w oku, czyli pręcik', note: 'Dzięki takim czujnikom widzisz nawet po zmroku. W środku leży stos krążków, które łapią światło. Czego nie złapie jeden krążek, może złapać następny.',
      model: 'W rzeczywistości krążki są dużo cieńsze i jest ich około tysiąca. Światło narysowano jako smugę.',
      anchor: f.rod, radius: 0.00148, view: local(-0.2, 0.26, 1), up, look: { ...LOOK, top: '#251c34', bottom: '#08060d', blur: 0.4, exposure: 1.12, ambient: 0.8, fog: [1.15, 1.9] },
      labels: [
        { text: 'krążek, który łapie światło w oku', at: f.discs, enter: true },
        { text: 'ściana czujnika światła w oku', more: 'Czujnik światła to komórka oka. Gdy wpada do niej światło, zmienia się prąd na jej ścianie. Tak następna komórka dowiaduje się, że jest jasno.', at: f.wall },
        { text: 'szyjka czujnika światła w oku', more: 'Czujnik w oku łapie światło stosem krążków. Krążki ciągle się zużywają, więc tym wąskim przejściem płyną części na nowe.', at: f.neck },
        { text: 'elektrownie w komórce oka (mitochondria)', more: 'Komórka oka, która łapie światło, zużywa bardzo dużo energii. Dostaje ją od takich maleńkich elektrowni w swoim wnętrzu.', at: f.power },
      ],
    },
    {
      show: 'Jak oko zauważa światło?',
      name: 'Łapacz światła w oku', note: 'To cząsteczka z czujnika na dnie oka. Trzyma w środku zgięty haczyk. Gdy trafi w niego światło, haczyk się prostuje i tak zaczyna się widzenie.',
      model: 'Kształty uprościliśmy, a ruch bardzo zwolniliśmy. Łapacz jest tu kilkadziesiąt razy za duży w porównaniu z resztą czujnika.',
      anchor: c.center, radius: 0.0000245, view: local(-0.12, 0.16, 1), up, look: { ...LOOK, top: '#2a1d38', bottom: '#09060e', blur: 0.8, exposure: 1.1, ambient: 0.75, fog: [1.2, 2.3], glow: 0.36 },
      labels: [
        { text: 'haczyk w oku czeka na światło', more: 'Ten haczyk to zgięty kawałek cząsteczki na dnie oka. Światło go prostuje i od tego zaczyna się widzenie. Powstaje z witaminy A: bez niej gorzej widać o zmierzchu. Nazwa: retinal.', at: c.hook },
        { text: 'łapacz światła w oku (rodopsyna)', more: 'To cząsteczka w Twoim oku. Gdy trafi ją światło, haczyk w jej środku się prostuje, a do mózgu rusza wiadomość: tu jest jasno.', at: c.body },
        { text: 'tu zaczyna się sygnał z oka do mózgu', more: 'Cząsteczka w oku, która złapie światło, rozchyla się właśnie tutaj. Zaczepia sąsiednie cząsteczki, te zaczepiają następne i do mózgu idzie silny sygnał.', at: c.out },
        { text: 'ścianka krążka w czujniku światła', more: 'W czujniku światła w oku leży stos krążków. Ich ścianki są z tłuszczu, a tkwią w nich cząsteczki, które łapią światło.', at: c.membrane },
        { text: 'jeden z milionów łapaczy światła w oku', more: 'To cząsteczka, która wyłapuje światło. W jednym czujniku na dnie oka jest ich ok. stu milionów, więc wystarcza mu odrobina światła.', at: c.other },
      ],
    },
  ];
  const hook = levels[3].labels[0], tick = root.userData.tick;
  root.userData.tick = (t: number, level: number, dt: number) => { tick(t, level, dt); hook.text = trap.says.hook; };
  const show = lesson(act, { near: near.marks, ball: b, floor: f, trap: c }, { ...near.is, ...floor.is, ...trap.is });
  return { root, levels, show };
}
