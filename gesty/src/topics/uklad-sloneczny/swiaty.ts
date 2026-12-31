import * as THREE from 'three';
import { fading, type Fade, type Label, type Level, type Look, mark, type Place, V } from '../../playground/objects/shapes';
import { air, aurora, axle, type Moon, moon, POLE, rings, toward, turning } from './dodatki';
import { ball, type Planet, type PlanetId, spot } from './planety';
import { PLANETS } from './powierzchnie';
import type { Skin } from './skora';

/** Planety z bliska: jak je wtedy ustawić, co przy nich widać i co o tym powiedzieć. Saturn ma osobny plik. */

/** Ustawienie planety na poziomie 2. */
interface Pose {
  /** Który południk patrzy na widza. */
  lon: number;
  /** Skąd patrzeć i ile promieni planety ma się zmieścić. */
  view: THREE.Vector3; radius: number;
  /** Kąt między kierunkiem do Słońca a kierunkiem do widza: im większy, tym więcej widać nocy. */
  phase: number;
}
const POSES: Record<PlanetId, Pose> = {
  merkury: { lon: 146, view: V(0, 0.4, 1), radius: 1.3, phase: 56 },
  wenus: { lon: -8, view: V(0, 0.1, 1), radius: 1.3, phase: 34 },
  ziemia: { lon: 14, view: V(0, 0.14, 1), radius: 1.5, phase: 58 },
  mars: { lon: -99, view: V(0, -0.12, 1), radius: 1.38, phase: 40 },
  jowisz: { lon: 8, view: V(0, 0.16, 1), radius: 1.7, phase: 36 },
  uran: { lon: 0, view: V(-0.3, 0.12, 1), radius: 2.05, phase: 34 },
  neptun: { lon: 6, view: V(0, -0.16, 1), radius: 1.55, phase: 40 },
};
const COLORS: Record<PlanetId, string> = { merkury: '#a8a099', wenus: '#e8d3a2', ziemia: '#5a9be6', mars: '#d0713f', jowisz: '#d9b48c', uran: '#9fdbe0', neptun: '#5b8ee0' };

export interface World {
  planet: Planet; pose: Pose;
  /** Otoczenie, które się nie obraca (`around`), i to, co ma oś razem z planetą (`near`). */
  around: THREE.Group; near: THREE.Group;
  /** Kierunek do Słońca na poziomie 2: w osiach modelu i w osiach pochylonej planety. */
  lit: THREE.Vector3; lean: THREE.Vector3;
  moons: Moon[];
  /** Kiedy ktoś tu wszedł: księżyce ruszają zawsze z tych samych miejsc. */
  since: number;
  labels: Label[];
  /** Tylko przy Jowiszu: Ziemia w tej samej skali. */
  twin?: THREE.Object3D;
  /** Kąt wokół osi planety, który patrzy na widza. */
  front: number;
  /** Punkty po dziennej i po nocnej stronie; powietrze Marsa. */
  day: THREE.Object3D; night: THREE.Object3D; sky?: THREE.Mesh;
  /** Ustawia światło po tej stronie, po której naprawdę jest Słońce (−1 z lewej, 1 z prawej). */
  light: (side: number) => void;
}

/** `tour`: trwa podróż po planetach, więc rysunki pomocnicze, o których nie mówi, są schowane. */
export function worlds(list: Planet[], time: { value: number }, fade: (id: string) => Fade, tour: { on: boolean }): Record<PlanetId, World> & { force: { value: number } } {
  const aside = () => (tour.on ? 0 : 1), force = { value: 0 }, out = { force } as Record<PlanetId, World> & { force: { value: number } };
  for (const planet of list) {
    const { id, holder } = planet, pose = POSES[id], around = fading(new THREE.Group(), fade(id)), near = fading(new THREE.Group(), fade(id));
    const lit = V(1, 0, 0), lean = V(1, 0, 0), back = holder.quaternion.clone().invert(), eye = pose.view.clone().normalize(), across = V(0, 1, 0).cross(eye).normalize();
    const day = toward(around), night = toward(around);
    const light = (side: number) => {
      const a = THREE.MathUtils.degToRad(pose.phase);
      // Słońce świeci z boku i trochę z góry, więc widać zarówno dzień, jak i kawałek nocy.
      lit.copy(eye).multiplyScalar(Math.cos(a)).addScaledVector(across, Math.sin(a) * side * 0.94).addScaledVector(V(0, 1, 0), Math.sin(a) * 0.34).normalize();
      lean.copy(lit).applyQuaternion(back);
      day.set(eye.x * 0.75 + lit.x, eye.y * 0.75 + lit.y - 0.95, eye.z * 0.75 + lit.z);
      night.set(eye.x * 0.62 - across.x * side * 0.95, eye.y * 0.62 - 0.12, eye.z * 0.62 - across.z * side * 0.95);
    };
    light(-1);
    const seen = eye.clone().applyQuaternion(back), front = Math.atan2(-seen.z, seen.x);
    around.scale.copy(holder.scale);
    holder.parent!.add(around);
    holder.add(near);
    out[id] = { planet, pose, around, near, lit, lean, moons: [], since: 0, labels: [], front, light, day: day.mark, night: night.mark };
  }
  const at = (id: PlanetId, lon: number, lat: number, r = 1) => mark(out[id].planet.spin, spot(lon, lat, r));
  const add = (id: PlanetId, ...labels: [string, THREE.Object3D, string][]) => { for (const [text, where, more] of labels) out[id].labels.push({ text, at: where, more }); };
  const orbiter = (id: PlanetId, m: Moon, tilted = true) => { out[id].moons.push(m); (tilted ? out[id].near : out[id].around).add(m.orbit); fading(m.line, aside); return m.holder; };

  // --- Merkury ---
  add('merkury',
    ['dzień na Merkurym: 430°C', out.merkury.day, 'Słońce świeci na Merkurym bardzo mocno i bardzo długo: od jednego wschodu do drugiego mija 176 naszych dni. Grunt zdąży się nagrzać.'],
    ['noc na Merkurym: −180°C', out.merkury.night, 'Merkury prawie nie ma powietrza, które jak kołdra zatrzymałoby ciepło. Po zachodzie Słońca całe ciepło ucieka w kosmos.'],
    ['krater po uderzeniu skały w Merkurego', at('merkury', 170, 30.5), 'Dawno temu w tę planetę uderzyła ogromna skała. Krater ma 1550 km szerokości, tyle co dwie Polski obok siebie. Nazwa: basen Caloris.'],
    ['kratery na Merkurym', at('merkury', 138, 2), 'To ślady po uderzeniach skał z kosmosu. Na tej planecie nie ma wiatru ani deszczu, które by je zatarły, więc niektóre mają miliardy lat.'],
    ['urwisko na Merkurym', at('merkury', 118.6, -13), 'Ta planeta stygnie i się kurczy, więc jej skorupa marszczy się jak skórka wysychającego jabłka. Stąd takie długie urwiska.'],
    ['lód w kraterach Merkurego', at('merkury', 165, 76), 'Na dno kraterów przy biegunie Słońce nigdy nie zagląda. Dlatego nawet na tak gorącej planecie leży tam najpewniej zamarznięta woda.'],
  );

  // --- Wenus ---
  out.wenus.around.add(air('#ffe2a6', 0.012, 0.55, out.wenus.lit));
  // Oś jest odwrócona prawie do góry nogami, więc ten sam obrót wokół niej daje kierunek przeciwny niż na innych planetach.
  out.wenus.near.add(fading(turning(0.86, out.wenus.front - 0.85, out.wenus.front + 0.75, 0.64), aside));
  add('wenus',
    ['gruba warstwa gazu wokół Wenus', at('wenus', -52, 34), 'To prawie sam dwutlenek węgla. Wpuszcza światło Słońca, ale prawie nie wypuszcza ciepła, więc Wenus jest najgorętszą planetą.'],
    ['chmury z kwasu na Wenus', at('wenus', 38, -38), 'Chmury tej planety to kropelki kwasu siarkowego. Pada z nich kwaśny deszcz, ale wyparowuje, zanim dotrze do gruntu.'],
    ['zastygła lawa pod chmurami Wenus', at('wenus', -4, -10), 'Grunt tej planety to zastygła lawa. Rozsunęliśmy tu chmury, żeby było go widać. Znamy go głównie z radaru, bo chmury wszystko zasłaniają.'],
    ['wulkan na Wenus', at('wenus', -17, 3), 'Na Wenus jest ok. 85 tysięcy wulkanów. Jeden z nich, Maat Mons, na zdjęciach zrobionych w odstępie ośmiu miesięcy ma inny kształt, więc pewnie wtedy wybuchał.'],
    ['Wenus kręci się odwrotnie', mark(out.wenus.near, V(Math.cos(out.wenus.front + 0.75) * 0.86, 0.64, -Math.sin(out.wenus.front + 0.75) * 0.86)), 'Wenus obraca się w przeciwną stronę niż Ziemia, więc Słońce wschodzi tam na zachodzie.'],
  );

  // --- Ziemia ---
  out.ziemia.around.add(air('#5ea2ff', 0.013, 0.95, out.ziemia.lit));
  const light = aurora(out.ziemia.planet.mesh.sun, force, time);
  out.ziemia.planet.spin.add(fading(light, fade('ziemia')));
  const luna = orbiter('ziemia', moon('moon', { at: 1.95, size: 0.273, days: 27.32, start: 38, tilt: 5.1, seconds: 9 }, time), false);
  // Podpis zorzy stoi na jej pierścieniu, tam gdzie jest noc, bo w dzień ginie ona w blasku.
  const glow = mark(out.ziemia.around, V(0, 1, 0)), sea = at('ziemia', -24, 4), lightEarth = out.ziemia.light;
  out.ziemia.light = (which) => {
    lightEarth(which);
    // Ocean pokazujemy tam, gdzie jest dzień: Atlantyk albo Indyjski.
    sea.position.copy(which < 0 ? spot(-24, 4) : spot(66, -14));
    glow.position.copy(auroraAt(out.ziemia, out.ziemia.lit.clone().multiplyScalar(-1).addScaledVector(out.ziemia.pose.view, 0.5), 0.35));
  };
  out.ziemia.light(-1);
  add('ziemia',
    ['tu jest Polska', at('ziemia', 19.4, 52.1), 'Z kosmosu nie widać granic państw, za to dobrze widać Morze Bałtyckie. Leży tuż przy Polsce, na północ od niej.'],
    ['Księżyc, sąsiad Ziemi', luna, 'Księżyc okrąża Ziemię w 27 dni. Naprawdę jest dużo dalej niż na modelu: między nimi zmieściłoby się 30 takich kul jak Ziemia.'],
    ['zorza, czyli świecące powietrze', glow, 'Przy biegunach drobinki gazu ze Słońca wpadają w powietrze nad Ziemią, a ono świeci jak kolorowy neon.'],
    ['oceany na Ziemi', sea, 'Woda zakrywa 71% powierzchni Ziemi. Bez niej nie byłoby żadnego znanego nam życia.'],
    ['światła miast w nocy', out.ziemia.night, 'Na nocnej stronie Ziemi widać, gdzie mieszkają ludzie: najjaśniej świecą wielkie miasta.'],
  );

  // --- Mars ---
  out.mars.around.add(out.mars.sky = air('#e8a878', 0.008, 0.4, out.mars.lit));
  const phobos = orbiter('mars', moon('rock', { at: 1.5, size: 0.055, days: 0.319, start: 205, seconds: 170, shape: [1.2, 0.82, 1] }, time)), deimos = orbiter('mars', moon('rock', { at: 2.05, size: 0.036, days: 1.263, start: 318, seconds: 170, shape: [1.15, 0.8, 0.95] }, time));
  add('mars',
    ['najwyższy wulkan na Marsie', at('mars', -133.8, 18.6), 'Wulkan Olympus Mons ma ok. 22 km wysokości, czyli dwa i pół Mount Everestu. Jest tak szeroki, że zakryłby prawie całą Polskę.'],
    ['wielki kanion na Marsie', at('mars', -66, -11.5), 'Kanion Valles Marineris ma ok. 4000 km długości, czyli tyle, ile z Warszawy do Dubaju. Miejscami jest głębszy niż 7 km.'],
    ['czapa lodu na biegunie Marsa', at('mars', -100, 84), 'Leży tu zamarznięta woda, a zimą także zamarznięty dwutlenek węgla, czyli suchy lód.'],
    ['rdzawy pył na Marsie', at('mars', -92, 26), 'W piasku na Marsie jest żelazo, które zardzewiało. Dlatego cała planeta jest czerwona.'],
    ['Fobos, księżyc Marsa', phobos, 'Fobos jest wielkości miasta. Okrąża Marsa trzy razy na dobę i z każdym stuleciem jest o 2 metry bliżej niego.'],
    ['Deimos, mniejszy księżyc Marsa', deimos, 'Deimos tak słabo przyciąga, że z rozbiegu dałoby się z niego wyskoczyć w kosmos.'],
  );

  // --- Jowisz ---
  const jove = { tilt: 0, seconds: 26 };
  const io = orbiter('jowisz', moon('io', { at: 1.42, size: 0.052, days: 1.769, start: 158, ...jove }, time)), europa = orbiter('jowisz', moon('europa', { at: 1.78, size: 0.046, days: 3.551, start: 322, ...jove }, time));
  const ganymede = orbiter('jowisz', moon('ganymede', { at: 2.16, size: 0.075, days: 7.155, start: 24, ...jove }, time)), callisto = orbiter('jowisz', moon('callisto', { at: 2.6, size: 0.068, days: 16.69, start: 192, ...jove }, time));
  // Ziemia obok Jowisza w prawdziwej proporcji.
  const earth = out.ziemia.planet.mesh.material.uniforms, twin = ball(PLANETS.earth, { uTime: time, uMap: earth.uMap, uCut: { value: 0 }, uCutA: { value: V(1, 0, 0) }, uCutB: { value: V(1, 0, 0) } }, 48);
  twin.scale.setScalar(0.0892);
  twin.position.copy(V(-1.42, -0.86, 0.35));
  twin.rotation.set(0.3, -1.9, 0);
  out.jowisz.around.add(twin);
  out.jowisz.moons.push({ holder: new THREE.Group(), mesh: twin, orbit: new THREE.Group(), line: new THREE.Group(), place: () => {} });
  out.jowisz.twin = twin;
  add('jowisz',
    ['burza na Jowiszu, szersza od Ziemi', at('jowisz', 22.9, -22), 'Wielka Czerwona Plama to wir, który kręci się od prawie 200 lat. Na Ziemi huragan żyje najwyżej kilka tygodni.'],
    ['pasy chmur na Jowiszu', at('jowisz', -14, 11), 'W sąsiednich pasach wiatr wieje w przeciwne strony, z prędkością nawet ponad 500 km/h. Pod chmurami Jowisza nie ma gruntu, tylko gaz.'],
    ['Ziemia przy Jowiszu, w tej samej skali', twin, 'Jowisz jest 11 razy szerszy od Ziemi. Waży dwa i pół raza więcej niż wszystkie inne planety razem.'],
    ['Io, księżyc Jowisza z setkami wulkanów', io, 'Jowisz przyciąga Io raz mocniej, raz słabiej i tak go ugniata. Od tego topią się skały w środku księżyca. Wulkanów jest tam ok. 400.'],
    ['Europa, lodowy księżyc Jowisza', europa, 'Pod popękanym lodem tego księżyca jest najpewniej słony ocean. Może mieć dwa razy więcej wody niż wszystkie oceany Ziemi.'],
    ['Ganimedes, największy księżyc Jowisza', ganymede, 'To największy księżyc w całym Układzie Słonecznym, większy nawet od planety Merkury.'],
    ['Kallisto, księżyc Jowisza pełen kraterów', callisto, 'Jest cały w śladach po uderzeniach kosmicznych skał. Od miliardów lat prawie nic się na nim nie zmienia.'],
  );

  // --- Uran ---
  out.uran.near.add(axle(1.5), fading(turning(1.13, out.uran.front - 1.1, out.uran.front + 0.75), aside));
  out.uran.near.add(rings([[1.637, 0.004, 0.3], [1.652, 0.004, 0.3], [1.666, 0.004, 0.32], [1.75, 0.005, 0.42], [1.786, 0.005, 0.42], [1.846, 0.004, 0.32], [1.863, 0.004, 0.34], [1.89, 0.005, 0.42], [1.957, 0.003, 0.22], [2.006, 0.012, 0.75]], '#9aa7b4', out.uran.lean, 0.98));
  const miranda = orbiter('uran', moon('miranda', { at: 2.45, size: 0.1, days: 1.413, start: 205, seconds: 45 }, time)), titania = orbiter('uran', moon('titania', { at: 3, size: 0.13, days: 8.706, start: 12, seconds: 14 }, time));
  add('uran',
    ['oś planety Uran, która leży na boku', mark(out.uran.near, V(0, 1.42, 0)), 'Oś to linia, wokół której planeta się kręci. Inne planety kręcą się jak bączki, a Uran na leżąco. Może kiedyś uderzyła w niego inna planeta.'],
    ['biegun planety Uran: dzień trwa 42 lata', mark(out.uran.near, V(0, 0.985, 0)), 'Uran krąży przewrócony na bok, więc ten biegun długo jest zwrócony do Słońca. Dzień trwa tu 42 lata, a potem 42 lata trwa noc.'],
    ['ciemne pierścienie planety Uran', mark(out.uran.near, V(-0.62, 0, 1.908)), 'Uran ma 13 wąskich pierścieni, ciemnych jak węgiel. Pierwsze odkryto dopiero w 1977 roku.'],
    ['zielonkawy kolor planety Uran', at('uran', 60, 30), 'To przez metan, gaz wokół Urana. Pochłania czerwoną część światła Słońca, więc wraca do nas głównie niebieska i zielona.'],
    ['Miranda, mały księżyc planety Uran', miranda, 'Ten księżyc ma jedno z najwyższych znanych urwisk. Przyciąga tak słabo, że kamień spadałby z tego urwiska ok. 10 minut.'],
    ['Tytania, największy księżyc Urana', titania, 'Jest ponad dwa razy mniejsza od naszego Księżyca, a pozostałe księżyce planety Uran są jeszcze mniejsze.'],
  );

  // --- Neptun ---
  out.neptun.near.add(rings([[1.69, 0.02, 0.05], [2.15, 0.006, 0.14], [2.541, 0.006, 0.2]], '#9ab0cc', out.neptun.lean, 0.983, true));
  const triton = orbiter('neptun', moon('triton', { at: 2.3, size: 0.15, days: -5.877, start: 338, tilt: 23, seconds: 18 }, time));
  add('neptun',
    ['Neptun, planeta najszybszych wiatrów', at('neptun', -26, 2), 'Wiatr pędzi tam ponad 2000 km/h, szybciej niż na jakiejkolwiek innej planecie. Najsilniejszy huragan na Ziemi ma ok. 300 km/h.'],
    ['ciemna plama na Neptunie', at('neptun', 17, -20.6), 'To burza szeroka mniej więcej jak Ziemia. Takie plamy pojawiają się na Neptunie i znikają po kilku latach.'],
    ['białe obłoki na Neptunie', at('neptun', 2, 26), 'To kryształki zamarzniętego metanu, czyli gazu z kuchenki. Unoszą się wysoko nad innymi chmurami tej planety.'],
    ['Tryton, księżyc Neptuna krążący na opak', triton, 'Krąży w przeciwną stronę, niż kręci się Neptun. Pewnie był kiedyś osobną małą planetą, aż Neptun przyciągnął go do siebie i nie puścił.'],
    ['Neptun, planeta znaleziona na papierze', at('neptun', 40, -48), 'Najpierw obliczono, gdzie powinna być, a dopiero potem zobaczono ją przez teleskop. To był 1846 rok.'],
  );
  return out;
}

/** Maleńka Ziemia obok Słońca, w tej samej skali co ono. */
export function speckOf(earth: Planet, parent: THREE.Object3D, fade: Fade): Skin {
  const m = fading(ball(PLANETS.earth, { uTime: { value: 0 }, uMap: earth.mesh.material.uniforms.uMap, uCut: { value: 0 }, uCutA: { value: V(1, 0, 0) }, uCutB: { value: V(1, 0, 0) } }, 40), fade);
  m.position.set(1.32, -0.62, 0.4);
  m.rotation.set(0.35, -1.9, 0);
  m.scale.setScalar(1 / 109);
  parent.add(m);
  // Ziemia ma tu kilka punktów obrazu, więc kółko pokazuje, gdzie jej szukać, a podpis stoi obok, żeby jej nie zasłonić.
  const ring = fading(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { uFade: { value: 1 } },
    vertexShader: 'varying vec2 vP; void main() { vP = position.xy; vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); mv.xy += position.xy * 0.052 * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'varying vec2 vP; uniform float uFade; void main() { float d = length(vP), px = fwidth(d); gl_FragColor = vec4(vec3(0.75, 0.86, 1.0), 0.85 * smoothstep(px * 1.6, 0.0, abs(d - 0.9)) * uFade); }',
  })), fade);
  ring.position.copy(m.position);
  ring.userData.untouchable = true;
  ring.renderOrder = 3;
  parent.add(ring);
  m.userData.spot = mark(parent, m.position.clone().add(V(0.05, 0, 0)));
  return m;
}

const TEXTS: Record<PlanetId, Pick<Level, 'name' | 'note' | 'model'>> = {
  merkury: { name: 'Merkury', note: 'Merkury to najmniejsza planeta i najbliższa Słońcu. Prawie nie ma na nim powietrza, więc w dzień jest jak w piekarniku, a w nocy jak w zamrażarce.', model: 'Na dnie głębokich kraterów, gdzie nigdy nie świeci Słońce, jest lód. Podświetliliśmy go na niebiesko.' },
  wenus: { name: 'Wenus', note: 'Wenus jest wielkości Ziemi, ale gorętsza niż piekarnik: ok. 465°C w dzień i w nocy. Całą planetę zawsze zasłaniają chmury.', model: 'Chmury Wenus rozsunęliśmy, żeby było widać grunt. Jego kolory wybraliśmy sami, a wulkany narysowaliśmy wyższe, niż są.' },
  ziemia: { name: 'Ziemia', note: 'Ziemia to jedyne znane miejsce, w którym jest życie. Nie jest tu za gorąco ani za zimno, więc woda może płynąć.', model: 'Księżyc przysunęliśmy, a powietrze i zorzę, czyli świecące niebo, narysowaliśmy grubsze niż naprawdę.' },
  mars: { name: 'Mars', note: 'Mars to zimna i sucha pustynia. Kiedyś płynęły po nim rzeki, a dziś prawie cała jego woda to lód.', model: 'Na modelu góry Marsa są wyższe, kanion głębszy, a księżyce większe i bliższe niż naprawdę.' },
  jowisz: { name: 'Jowisz', note: 'Jowisz to największa planeta krążąca wokół Słońca. Składa się z gazu, w głębi coraz gęstszego, ale nigdzie nie ma gruntu, na którym dałoby się stanąć.', model: 'Księżyce Jowisza powiększyliśmy dwa razy i przysunęliśmy do planety: naprawdę każdy jest dużo mniejszy od Ziemi. Ich kolejność jest prawdziwa.' },
  uran: { name: 'Uran', note: 'Uran to wielka, lodowata planeta, która kręci się na leżąco. Krąży wokół Słońca tak, jakby się toczyła.', model: 'Oś i strzałkę dorysowaliśmy. Pierścienie Urana rozjaśniliśmy, a jego księżyce powiększyliśmy i przysunęliśmy.' },
  neptun: { name: 'Neptun', note: 'Neptun to planeta najdalsza od Słońca. Słońce świeci tam 900 razy słabiej niż na Ziemi, a rok trwa 165 naszych lat.', model: 'Tryton, księżyc Neptuna, jest na modelu większy i bliżej niż naprawdę. Światła jest na Neptunie tyle, co u nas o zmierzchu.' },
};

/** Punkt na pierścieniu zorzy od strony `toward_`, w osiach modelu i w promieniach Ziemi; Ziemia stoi wtedy tak, jak ogląda się ją z bliska. */
export function auroraAt(w: World, toward_: THREE.Vector3, colat: number): THREE.Vector3 {
  const eye = w.pose.view.clone().normalize().applyQuaternion(w.planet.holder.quaternion.clone().invert());
  const turn = new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), Math.atan2(-eye.z, eye.x) - THREE.MathUtils.degToRad(w.pose.lon));
  const pole = POLE.clone().applyQuaternion(turn).applyQuaternion(w.planet.holder.quaternion), side = toward_.clone().addScaledVector(pole, -toward_.dot(pole)).normalize();
  return pole.multiplyScalar(Math.cos(colat)).addScaledVector(side, Math.sin(colat)).multiplyScalar(1.05);
}

/** Miejsce na pasku dla każdej z siedmiu planet. */
export function placeOf(w: World, look: Look, enter: () => void, more: Partial<Level> = {}, extra: Label[] = []): Place {
  const { planet, pose } = w;
  return {
    id: planet.id, name: planet.orbit.name, color: COLORS[planet.id],
    levels: [{ ...TEXTS[planet.id], anchor: planet.holder, radius: pose.radius * planet.orbit.size, view: pose.view, up: V(0, 1, 0), look, enter, labels: [...w.labels, ...extra], ...more }],
  };
}
