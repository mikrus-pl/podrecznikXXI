import * as THREE from 'three';
import { between, type Body, fading, type Level, type Look, mark, V } from '../../playground/objects/shapes';
import { chamberRoom, TARGET } from './komora';
import { conduit, plume, sparks, SUN } from './erupcja';
import { olivine, passage } from './oliwin';
import { land, PARASITE } from './teren';
import { veil } from '../matter';
import { plug } from './korek';
import { foam } from './piana';
import { scenes } from './sceny';
import { BEAT, dials, f, FLOOR, HALF, noiseTexture, profile, TEXNOISE, way } from './wspolne';
import { lesson } from './pokaz';

/**
 * Wulkan zasilany magmą bazaltową, budową zbliżony do Etny. 1 jednostka = 5 km.
 * Trzy poziomy, jeden w drugim: góra w przekroju, komora magmowa ok. 3 km pod jej podstawą i kryształ oliwinu w tej komorze.
 * Pokaz: słowa w `pokaz.ts`, ruch w `sceny.ts`, a rzeczy tylko do pokazu w `piana.ts`, `korek.ts` i `ucisk.ts`.
 */
const R2 = 0.2, R3 = 5.2e-6, CRYSTAL = 4.1e-6, BIG = 0.017;

export function volcano(): Body {
  const root = new THREE.Group();
  const time = { value: 0 }, pulse = { value: 0 }, eye = { value: V(0, 1, 4) }, sight = { value: V(0, 1, 4) }, show = dials();

  const out = fading(new THREE.Group(), between(0, 2.25));
  const mountain = land(time, pulse, show), { group: earth, ground } = mountain;
  // Wybuch: słup popiołu i iskry. W pokazie wulkan bywa niższy, więc jadą razem z jego wierzchołkiem.
  const burst = new THREE.Group();
  burst.add(plume(time, pulse, sight, show), sparks(time, show));
  const column = foam(eye, show), cork = plug();
  out.add(earth, fading(conduit(time, pulse, show), () => (show.uWide.value > 0 ? 0 : 1)), column.group, cork.group);
  // Niebo po zachodzie: ciepły pas nad widnokręgiem od strony słońca, wyżej granat, smugi chmur.
  const sky = veil(new THREE.SphereGeometry(30, 48, 32), {
    side: THREE.BackSide, uniforms: { uN: { value: noiseTexture() } },
    fragment: /* glsl */ `
      varying vec3 vAt;
      uniform float uFade;
      uniform mediump sampler3D uN;
      ${TEXNOISE}
      void main() {
        vec3 d = normalize(vAt);
        float y = d.y + 0.03, near = 0.5 + 0.5 * dot(normalize(d.xz + 1e-5), normalize(vec2(${f(SUN.x)}, ${f(SUN.z)})));
        near *= near;
        vec3 high = mix(vec3(0.055, 0.075, 0.135), vec3(0.018, 0.026, 0.060), smoothstep(0.1, 0.8, y));
        vec3 warm = mix(vec3(0.16, 0.115, 0.15), vec3(0.62, 0.27, 0.12), near);
        vec3 c = mix(warm, high, smoothstep(0.0, 0.42, y));
        float band = smoothstep(0.05, 0.42, tfbm(vec3(d.x * 3.0, d.y * 26.0, d.z * 3.0), 4)) * smoothstep(-0.02, 0.06, y) * smoothstep(0.42, 0.1, y);
        c = mix(c, mix(vec3(0.075, 0.07, 0.105), vec3(0.80, 0.34, 0.17), near * 0.8), band * 0.55);
        // Poniżej widnokręgu mrok, w którym zawieszony jest wycinek skorupy.
        c = mix(c, vec3(0.030, 0.031, 0.050), smoothstep(0.02, -0.40, y));
        float g = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
        gl_FragColor = vec4(c * (1.0 + g * 0.05), uFade);
      }`,
  });
  sky.renderOrder = -20;
  // Gdy schodzimy pod ziemię, dymu nie ma już w kadrze.
  const air = fading(new THREE.Group(), between(0, 1.4));
  air.add(sky, burst);
  root.add(out, air);

  const room = chamberRoom(time, eye, show);
  const deep = fading(new THREE.Group(), between(0, 2.4));
  deep.add(room.group);
  root.add(deep);

  const distance = (level: number) => Math.exp(Math.log(R2 * 3.8) + (Math.log(R3 * 3.8) - Math.log(R2 * 3.8)) * (level - 2));
  root.add(passage(TARGET, distance));
  const gem = olivine(), scene = scenes(show, time, { column, burst, cork, room: room.show, land: mountain, gem });
  root.add(scene.group);
  const small = fading(new THREE.Group(), (l) => Math.max(0, Math.min(1, (l - 2.74) / 0.2)));
  small.position.copy(TARGET);
  small.scale.setScalar(CRYSTAL);
  small.add(gem.around);
  // Ten sam kryształ widać już w komorze, bardzo powiększony. Im bliżej podchodzimy, tym mniejsze powiększenie.
  const jewel = fading(new THREE.Group(), (l) => (scene.gem ? Math.max(0, Math.min(1, (l - 1.3) / 0.4)) : 0));
  jewel.position.copy(TARGET);
  jewel.add(gem.crystal);
  root.add(small, jewel);
  const shell = fading(gem.shell, (l) => Math.max(0, Math.min(1, (l - 2.12) / 0.26)));
  shell.position.copy(TARGET);
  root.add(shell);

  root.userData.tick = (t: number, level: number, dt: number, look?: { camera?: THREE.Camera }) => {
    time.value = t;
    const k = (t / BEAT) % 1;
    pulse.value = Math.exp(-k * 6) * Math.min(1, k * 40);
    scene.tick(t, dt, pulse);
    if (look?.camera) root.worldToLocal(eye.value.setFromMatrixPosition(look.camera.matrixWorld));
    sight.value.copy(eye.value).sub(burst.position).divideScalar(burst.scale.x);
    if (level < 2.4) room.tick(t, level);
    if (level > 2.1) {
      const far = distance(Math.max(2, level));
      shell.scale.setScalar(far * 9);
      shell.material.uniforms.uZoom.value = (Math.log(far) / Math.log(2)) / -2.2;
    }
    if (level > 1.25) {
      const near = Math.max(0, level - 2);
      jewel.scale.setScalar(Math.exp(Math.log(BIG) + (Math.log(CRYSTAL) - Math.log(BIG)) * near) * scene.jewel.grown);
      jewel.position.copy(TARGET).y -= scene.jewel.sunk;
      gem.tick(t, level, look?.camera);
    }
  };

  const face = (side: 1 | -1, r: number, y: number) => way(side * HALF).multiplyScalar(r).setY(y);
  const top = (a: number, r: number) => { const p = way(a).multiplyScalar(r); return p.setY(ground.height(p.x, p.z)); };
  const flow = ground.paths[0][Math.floor(ground.paths[0].length * 0.42)];
  const SUNSET: [number, number, number] = [SUN.x, SUN.y, SUN.z];
  const UP = V(0, 1, 0);
  const S: Look = { key: '#ffb884', power: 3.6, from: SUNSET, fixed: 1, sky: '#8fa9e0', ground: '#4a2c22', ambient: 0.7, env: 0.5, glow: 0.3 };
  const levels: Level[] = [
      {
        show: 'Dlaczego wulkan wybucha?',
        name: 'Wulkan w przekroju', note: 'Wulkan to góra z zastygłej lawy i popiołu. Głęboko pod nią jest zbiornik roztopionej skały, którą bąble gazu wypychają na zewnątrz.',
        model: 'Komin i szczeliny poszerzono, zbocza są trochę za strome, a ruch jest przyspieszony.',
        anchor: mark(root, V(-0.03, 0.02, 0)), radius: 0.75, view: V(-0.60, 0.29, 1), up: UP,
        look: { ...S, top: '#46536f', bottom: '#10131f', blur: 0, exposure: 1.05, shadow: 0.9, hollow: 0.9 },
        labels: [
          { text: 'zbiornik roztopionej skały pod wulkanem', at: mark(root, TARGET), enter: true }, { text: 'komin wulkanu', more: 'Tędy roztopiona skała płynie spod ziemi w górę. Im wyżej, tym większe robią się w niej bąble gazu.', at: mark(root, V(0, -0.16, 0.015)) },
          { text: 'warstwy lawy i popiołu', more: 'Przy każdym wybuchu wulkanu przybywa nowa warstwa, raz lawy, raz popiołu. Tak urosła cała góra.', at: mark(root, face(1, 0.24, profile(0.24) - 0.09)) }, { text: 'mały wulkan na zboczu dużego', more: 'Czasem roztopiona skała wychodzi bokiem i na zboczu dużego wulkanu wyrasta drugi, mniejszy.', at: mark(root, top(HALF + 0.02, PARASITE.r - 0.05)) },
          { text: 'potok lawy', more: 'Lawa to roztopiona skała, która wypłynęła z wulkanu. Z wierzchu stygnie i ciemnieje, a pod skorupą płynie dalej.', at: mark(root, flow) }, { text: 'krater na szczycie wulkanu', more: 'To zagłębienie, w którym kończy się komin wulkanu. Wydobywają się z niego lawa, popiół i gazy.', at: mark(root, V(-0.02, FLOOR + 0.03, 0.02)) },
        ],
      },
      {
        show: 'Dlaczego ta skała wypływa z wulkanu?',
        name: 'Zbiornik roztopionej skały pod wulkanem', note: 'Głęboko pod wulkanem jest ponad 1000 stopni, więc skała jest płynna. Rosną w niej kryształy, a najcięższe opadają na dno.',
        model: 'Naprawdę nic by tu nie było widać: roztopiona skała nie jest przejrzysta, a kryształy są dużo mniejsze.',
        anchor: mark(root, V(0.01, -0.6, 0)), radius: R2, view: V(-0.16, 0.16, 1), up: UP,
        look: { ...S, top: '#2a1712', bottom: '#0c0605', key: '#ffdcc0', power: 1.7, from: [-0.5, 0.75, 0.8], fixed: 0, sky: '#c9b0a4', ground: '#7a2c10', ambient: 0.7, blur: 0.35, exposure: 1.05, shadow: 0.6, glow: 0.25 },
        labels: [
          { text: 'zielony kryształ w roztopionej skale', at: mark(root, TARGET), enter: true }, { text: 'miejsce pełne kryształów pod wulkanem', more: 'Gdy roztopiona skała pod wulkanem stygnie, rosną w niej kryształy. Tu jest ich tyle, że skała prawie nie płynie i przypomina mokry piasek.', at: mark(root, room.marks.mush) }, { text: 'kryształy na dnie zbiornika pod wulkanem', more: 'Pod wulkanem jest zbiornik roztopionej skały. Zielone kryształy są od niej cięższe, więc toną jak kamyki w wodzie i zbierają się na dnie.', at: mark(root, room.marks.floor) },
          { text: 'roztopiona skała pod wulkanem (magma)', more: 'To kamień tak gorący, że zrobił się płynny: ma ponad 1000 stopni. Gdy trochę ostygnie, zaczynają w nim rosnąć kryształy.', at: mark(root, room.marks.melt) }, { text: 'bąble gazu w skale pod wulkanem', more: 'Głęboko pod ziemią gaz jest ściśnięty jak w zakręconej butelce napoju. Gdy roztopiona skała podchodzi wyżej, robią się bąble. To przez nie wulkan wybucha.', at: mark(root, room.marks.gas) }, { text: 'świeża roztopiona skała z głębi Ziemi', more: 'Pod wulkan dopływa nowa porcja roztopionej skały, gorętsza od tej, która już tam jest. Czasem to ona budzi wulkan.', at: mark(root, room.marks.feed) },
        ],
      },
      {
        pace: 0.6, show: 'Skąd wiemy, co jest pod wulkanem?',
        name: 'Zielony kryształ spod wulkanu', note: 'Ten kryształ ma ok. 2 milimetry i rośnie w roztopionej skale pod wulkanem. Zamyka w sobie jej krople, a wybuch wynosi go na górę. Dlatego wiemy, co jest tak głęboko.',
        model: 'Kryształ rośnie tu dziesiątki tysięcy razy szybciej niż naprawdę. W gorącej skale też by się żarzył, a tu widać jego własny kolor.',
        anchor: small, radius: R3, view: V(0.1, 0.12, 1), up: UP,
        look: { top: '#7d2a0b', bottom: '#5a1807', key: '#fff1e0', power: 2.2, from: [-0.55, 0.72, 0.5], fixed: 0, sky: '#ffd2b0', ground: '#ff7a30', ambient: 0.55, env: 0.8, blur: 0.5, glow: 0.22, hollow: 0.5, shadow: 0, exposure: 1.05, fog: [1.1, 2.3] },
        labels: [
          { text: 'kropla roztopionej skały w krysztale', more: 'Kryształ rósł w roztopionej skale pod wulkanem i zamknął w sobie jej kroplę. Badacze poznają po niej, z jakiej głębokości pochodzi i jak gorąco tam było.', at: gem.marks.inclusion }, { text: 'ciemny kryształek w większym, zielonym', more: 'Oba wyrosły w roztopionej skale pod wulkanem. Najpierw powstał ten mały, a potem obrósł go zielony. Ten mały nazywa się spinel chromowy.', at: gem.marks.spinel }, { text: 'nowa warstwa kryształu spod wulkanu', more: 'Kryształ rośnie w roztopionej skale warstwa po warstwie, jak słoje drzewa. Badacze czytają z tych warstw, co działo się pod wulkanem.', at: gem.marks.rim },
          { text: 'jasny kryształek w roztopionej skale', more: 'Gdy roztopiona skała pod wulkanem stygnie, rosną w niej różne kryształy. Ten jasny to plagioklaz, najczęstszy minerał w skorupie Ziemi.', at: gem.marks.lath }, { text: 'bąbel gazu w skale pod wulkanem', more: 'To głównie para wodna. Mnóstwo takich bąbli wypycha roztopioną skałę na zewnątrz i wtedy wulkan wybucha.', at: gem.marks.bubble },
        ],
      },
    ];
  return { root, levels, show: lesson(scene, {
    chamber: mark(root, TARGET), whole: mark(root, V(-0.02, -0.08, 0)), chain: mark(root, V(-0.02, -0.03, 0)), vault: mark(root, V(0, -0.5, 0)), vent: mark(root, V(0, 0.02, 0)), slope: mark(root, V(-0.03, 0.3, 0)),
    sky: mark(root, V(0, 0.47, 0)), young: mark(root, V(-0.02, 0.1, 0)), flow: mark(root, flow), floor: mark(root, V(0.03, -0.625, 0)),
    drop: gem.marks.drop, bubble: gem.marks.inclusion, gem: mark(small, V(0.12, -0.12, 0)), stone: mark(small, V(-1.25, 0.1, 0)),
  }) };
}
