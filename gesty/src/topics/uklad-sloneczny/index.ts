import * as THREE from 'three';
import { between, type Body, fading, type Level, type Look, mark, V } from '../../playground/objects/shapes';
import { belt, ORBITS, place, planets, track } from './planety';
import { swarm } from './roj';
import { saturn, SUN } from './saturn';
import { stars, sun } from './slonce';
import { lesson } from './pokaz';

/**
 * Układ Słoneczny. Poziom 1: umowna skala odległości i rozmiarów, prawdziwe okresy, mimośrody i nachylenia.
 * Poziom 2: Saturn i pierścienie w prawdziwych proporcjach. Poziomy 3 i 4: metry wnętrza pierścienia A, powiększone
 * względem planety ok. 7500 razy, bo w prawdziwej skali pierścień byłby cieńszy niż da się policzyć.
 */
/** Jeden rok ziemski w sekundach. */
const YEAR = 60;

const LOOK: Look = { top: '#070a12', bottom: '#010204', key: '#fff3e2', power: 0, ambient: 0, env: 0, fixed: 1, hollow: 0, blur: 0, shadow: 0, glow: 0.24, exposure: 1 };

export function solarSystem(): Body {
  const root = new THREE.Group();
  const time = { value: 0 }, years = { value: 0 };
  root.add(stars());

  // --- poziom 1: Słońce, planety i pas planetoid ---
  const system = fading(new THREE.Group(), between(0, 1.3));
  root.add(system);
  const star = sun(time);
  star.group.scale.setScalar(0.125);
  system.add(star.group);
  const list = planets(time);
  for (const p of list) system.add(p.holder);
  system.add(belt(years));
  const tracks = Object.values(ORBITS).map((o) => { const line = track(o); system.add(line); return { o, line }; });

  // --- Saturn: ten sam obiekt na poziomach 1–4 ---
  const ringed = saturn(time);
  root.add(ringed.group);
  ringed.group.scale.setScalar(ORBITS.saturn.size);
  const sunward = place(ORBITS.saturn, 0, V(0, 0, 0)).negate().normalize();
  // Oś odchylona o prawdziwe 26,7° tak, żeby na początku Słońce świeciło na północną stronę pierścieni pod kątem 22°.
  const tilt = (ORBITS.saturn.tilt * Math.PI) / 180, side = V(-sunward.z, 0, sunward.x);
  const lean = Math.acos(Math.min(1, SUN.y / (Math.sin(tilt) * Math.hypot(sunward.x, sunward.z))));
  const axis = V(0, Math.cos(tilt), 0).addScaledVector(V(sunward.x, 0, sunward.z).normalize(), Math.sin(tilt) * Math.cos(lean)).addScaledVector(side.normalize(), -Math.sin(tilt) * Math.sin(lean)).normalize();
  const frame = (up: THREE.Vector3, to: THREE.Vector3) => { const x = to.clone().addScaledVector(up, -to.dot(up)).normalize(); return new THREE.Matrix4().makeBasis(x, up, x.clone().cross(up)); };
  const pose = new THREE.Quaternion().setFromRotationMatrix(frame(axis, sunward).multiply(frame(V(0, 1, 0), SUN).transpose()));
  ringed.group.quaternion.copy(pose);
  /** Stały kierunek do Słońca na poziomach 2–4, w osiach modelu. */
  const steady = SUN.clone().applyQuaternion(pose);
  const local = (x: number, y: number, z: number) => V(x, y, z).normalize().applyQuaternion(pose);

  // --- poziomy 3 i 4: wnętrze pierścienia ---
  const inside = swarm(time);
  fading(inside.group, between(2.62, 9));
  ringed.site.add(inside.group);

  // Podpis „Saturn” na poziomie 3 stoi w głębi oglądanego miejsca, dokładnie na linii od oka do tarczy planety.
  const disc = mark(ringed.site, V(0, 0, 0)), eye = V(0, 0, 0), spot = V(0, 0, 0);

  // Na poziomie 1 planety krążą; przy wejściu do Saturna orbity stają, żeby cel przelotu nie uciekał.
  let still = false, rush = 1, haste = 1;
  const at = V(0, 0, 0), light = V(0, 0, 0), far = V(0, 0, 0), toward = V(0, 0, 0);
  root.userData.tick = (t: number, level: number, dt: number, look?: { camera?: THREE.Camera }) => {
    time.value = t;
    // W pokazie planety na chwilę przyspieszają, żeby było widać różnicę między bliskimi a dalekimi.
    haste += (rush - haste) * Math.min(1, dt * 1.5);
    if (!still) years.value += (dt / YEAR) * haste;
    if (level < 1.5) {
      for (const p of list) {
        place(p.orbit, years.value, p.holder.position);
        p.mesh.sun.copy(p.holder.position).negate().transformDirection(root.matrixWorld);
        // Doba skrócona tak, żeby obrót był widoczny, ale nie migał; kierunek obrotu wynika z nachylenia osi.
        p.spin.rotation.y = p.orbit.turn + t * 0.35 * Math.sqrt(24 / p.orbit.day);
      }
      for (const { o, line } of tracks) line.material instanceof THREE.ShaderMaterial && (line.material.uniforms.uNow.value = years.value / o.years);
    }
    place(ORBITS.saturn, years.value, at);
    ringed.group.position.copy(at);
    const k = THREE.MathUtils.smoothstep(level, 1, 1.7);
    light.copy(at).negate().normalize().lerp(steady, k).transformDirection(root.matrixWorld);
    for (const s of ringed.skins) s.sun.copy(light);
    ringed.tick(t, level);
    toward.copy(steady).transformDirection(root.matrixWorld);
    // Z miejsca wejścia Saturn leży w kierunku −X tego układu.
    inside.tick(t, level, dt, toward, far.set(-1, 0, 0).transformDirection(ringed.site.matrixWorld), look?.camera);
    if (level > 2.5 && look?.camera) {
      eye.setFromMatrixPosition(look.camera.matrixWorld);
      const reach = eye.distanceTo(ringed.site.getWorldPosition(spot));
      ringed.marks.sky.getWorldPosition(spot).sub(eye).setLength(reach).add(eye);
      disc.position.copy(ringed.site.worldToLocal(spot));
    }
  };
  root.updateMatrixWorld(true);
  root.userData.tick(0, 1, 0);
  root.updateMatrixWorld(true);

  const planet = (name: string) => list.find((p) => p.orbit.name === name)!.holder;
  const m = ringed.marks, s = inside.marks, up = local(0, 1, 0);
  const meter = ORBITS.saturn.size * 1.25e-4;
  const from: [number, number, number] = [steady.x, steady.y, steady.z];
  const DEEP: Look = { ...LOOK, power: 4, from, ambient: 0.05, sky: '#ffdfae', ground: '#2a2a33', env: 0.05, hollow: 0.9, shadow: 1, glow: 0.22 };
  const levels: Level[] = [
      {
        show: 'Dlaczego nie spadamy na Słońce?',
        name: 'Układ Słoneczny', note: 'Osiem planet krąży wokół Słońca: im dalej, tym wolniej. Pierścienie Saturna wyglądają stąd jak gładka tarcza.',
        model: 'Odległości i rozmiary są umowne, planetoidy powiększone. Rok na Ziemi trwa tu minutę.',
        anchor: mark(root, V(0.05, 0, 0.02)), radius: 0.59, view: V(0.05, 0.55, 1).normalize(), look: LOOK, enter: () => { still = false; },
        labels: [
          { text: 'Saturn', at: m.center, enter: true }, { text: 'Ziemia', more: 'Trzecia planeta od Słońca i jedyne znane miejsce, w którym jest życie. Okrąża Słońce w rok.', at: planet('Ziemia') }, { text: 'Mars', more: 'Jest czerwony od rdzy, czyli tlenków żelaza. Jego rok trwa prawie dwa lata ziemskie.', at: planet('Mars') }, { text: 'Jowisz', more: 'Największa planeta. Waży ponad dwa razy więcej niż wszystkie pozostałe razem.', at: planet('Jowisz') },
          { text: 'Uran', more: 'Jego oś jest prawie położona, więc krąży wokół Słońca, jakby się toczył. Jeden obieg trwa 84 lata.', at: planet('Uran') }, { text: 'Neptun', more: 'Najdalsza planeta. Światło ze Słońca leci do niej ponad 4 godziny, a jeden obieg trwa 165 lat.', at: planet('Neptun') }, { text: 'pas planetoid', more: 'Miliony skał między Marsem a Jowiszem. Naprawdę są tak daleko od siebie, że sondy przelatują tędy bez przeszkód.', at: mark(system, V(-0.36, 0, 0.34)) },
        ],
      },
      {
        show: 'Co tu się dzieje?',
        name: 'Saturn i jego księżyce', note: 'Pierścienie wyglądają jak płyta, ale to rój kawałków lodu. Są szerokie jak 22 Ziemie ustawione w rzędzie.',
        model: 'Pierścienie mają prawdziwe proporcje. Księżyce powiększono i przysunięto, ich kolejność jest prawdziwa.',
        anchor: m.center, radius: 1.98 * ORBITS.saturn.size, view: local(0, 0.35, 1), up, look: { ...LOOK, power: 0, from, exposure: 0.95, glow: 0.12 }, enter: () => { still = true; },
        labels: [
          { text: 'zewnętrzny pierścień', at: m.patch, enter: true }, { text: 'ciemna przerwa', more: 'Szeroka na 4800 km. Zrobił ją księżyc Mimas, który wytrąca stąd lód. Nazwa: przerwa Cassiniego.', at: m.cassini }, { text: 'najjaśniejszy pierścień', more: 'Jest w nim najwięcej lodu, więc odbija najwięcej światła.', at: m.b }, { text: 'sześciokąt na biegunie', more: 'To wiatr, który ułożył się w sześciokąt. Każdy bok jest dłuższy niż średnica Ziemi.', at: m.hexagon },
          { text: 'Mimas: krater Herschel', more: 'Krater zajmuje jedną trzecią szerokości księżyca. Trochę silniejsze uderzenie mogłoby go rozbić.', at: m.mimas }, { text: 'Enceladus: gejzery', more: 'Spod lodu tryska woda z ukrytego oceanu. Zamarza w kosmosie i tworzy kolejny pierścień Saturna.', at: m.enceladus }, { text: 'Tytan: gęsta mgła', more: 'Jest większy od Merkurego. Pod mgłą ma rzeki i jeziora, ale nie z wody, tylko z ciekłego metanu.', at: m.titan },
        ],
      },
      {
        show: 'Co tu się dzieje?',
        name: 'Pierścienie Saturna', note: 'Z bliska nie ma żadnej płyty, tylko tysiące osobnych brył lodu. Skupiają się, zderzają i znów rozchodzą.',
        model: 'Bryły są ogromnie powiększone względem Saturna, a ruch przyspieszono ok. 200 razy.',
        anchor: s.center, radius: 29 * meter, view: local(0, 0.235, 1), up, look: { ...DEEP, blur: 0 }, enter: () => { still = true; },
        labels: [
          { text: 'bryła lodu', at: inside.hero.group, enter: true }, { text: 'Saturn', more: 'Przyciąga każdą bryłę osobno i utrzymuje ją na jej własnej drodze.', at: disc }, { text: 'grupka brył', more: 'Bryły przyciągają się bardzo słabo, więc takie skupisko trwa krótko. Saturn zaraz je rozciąga i rozprasza.', at: s.clump }, { text: 'bliżej Saturna: szybciej', more: 'Im bliżej planety, tym silniej ona przyciąga. Trzeba krążyć szybciej, żeby na nią nie spaść.', at: s.inner }, { text: 'dalej: wolniej', more: 'Tu przyciąganie Saturna jest trochę słabsze, więc wystarcza mniejsza prędkość.', at: s.outer },
        ],
      },
      {
        show: 'Co tu się dzieje?',
        name: 'Pojedyncza bryła lodu', note: 'Ma ok. 6 metrów, tyle co mały autobus. To zlepek śniegu i mniejszych brył lodu z odrobiną pyłu.',
        model: 'Kształt jest przykładowy: z tak bliska nikt jeszcze żadnej bryły nie sfotografował. Ruch przyspieszono.',
        anchor: inside.hero.group, radius: 3.7 * meter, view: local(-0.1, 0.3, 1), up, look: { ...DEEP, blur: 0.3 },
        labels: [
          { text: 'śnieg i szron', more: 'Lodowy pył osiada na bryle po zderzeniach. Dlatego pierścienie są jasne i dobrze odbijają światło.', at: inside.hero.labels.snow }, { text: 'przyklejona mniejsza bryła', more: 'Po łagodnym zderzeniu bryły potrafią się skleić. Mocniejsze znowu je rozdziela.', at: inside.hero.labels.lump },
          { text: 'odsłonięty lód', more: 'Tu uderzenie strąciło śnieg. Pierścienie to prawie czysty lód z wody.', at: inside.hero.labels.ice }, { text: 'okruchy na powierzchni', more: 'Trzyma je tylko bardzo słabe przyciąganie bryły. Wystarczy lekkie trącenie, żeby odleciały.', at: inside.hero.labels.crumb },
        ],
      },
    ];
  return { root, levels, show: lesson({ rush: (times) => { rush = times; }, at: { star: star.group, earth: planet('Ziemia'), neptune: planet('Neptun'), gap: m.cassini, block: inside.hero.group }, near: levels[1].radius }) };
}
