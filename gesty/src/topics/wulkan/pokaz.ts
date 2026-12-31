import type * as THREE from 'three';
import { type Show, V } from '../../playground/objects/shapes';
import type { SceneName, scenes } from './sceny';

/**
 * Pokaz „Dlaczego wulkan wybucha”: roztopiona skała jest lekka, siedzi w niej gaz, a im wyżej, tym słabiej coś go ściska.
 * Co się przy tym dzieje na modelu, jest w `sceny.ts`.
 */
type Scene = ReturnType<typeof scenes>;
type Spot = 'chamber' | 'whole' | 'chain' | 'vault' | 'vent' | 'slope' | 'sky' | 'young' | 'flow' | 'floor' | 'drop' | 'bubble' | 'gem' | 'stone';

export function lesson(scene: Scene, spot: Record<Spot, THREE.Object3D>): Show {
  const at = { ...scene.marks, ...spot }, { is } = scene, play = (name: SceneName) => () => scene.play(name);
  return {
    end: play('zwykle'),
    steps: [
      { level: 1, set: play('gora'), focus: { at: at.whole, radius: 0.66 }, tags: [{ text: 'ponad 1000°C', at: at.chamber, when: () => is.open }],
        say: 'Pod tą górą jest zbiornik roztopionej skały.', more: 'W piekarniku kamień tylko by się nagrzał. Tutaj jest tak gorąco, że robi się płynny. Dlaczego nie zostaje spokojnie na dole?', term: 'magma' },
      { level: 2, set: play('lzejsza'), focus: { at: at.vault, radius: 0.28 }, tags: [{ text: 'lekka roztopiona skała', at: at.light, side: -1 }, { text: 'ciężkie skały', at: at.rock, tone: 'cold', side: 1 }],
        say: 'Roztopiona skała pcha się w górę.', more: 'Skała, która się topi, trochę puchnie, więc robi się lżejsza od innych. Wypływa w górę tak samo jak krople oleju w wodzie.' },
      { level: 2, set: play('gaz'), focus: { at: at.gas, radius: 0.17, view: V(-0.5, 0.14, 0.86) }, tags: [{ text: () => (is.loose ? 'słabszy ucisk: rosną' : 'maleńkie bąbelki gazu'), at: at.dots, side: -1 }],
        say: 'W dodatku siedzi w niej gaz.', more: 'Skały mocno go ściskają, więc prawie go nie widać, jak w zakręconej butelce napoju. Gdy choć trochę odpuszczą, bąble od razu rosną.' },
      { level: 2, only: true, set: play('tonie'), focus: { at: at.floor, radius: 0.105 }, tags: [{ text: 'rośnie i tonie', at: at.jewel, side: 1 }],
        say: 'Gdy skała stygnie, rosną w niej kryształy.', more: 'Podobnie robi się cukier w starym miodzie. Zielone kryształy są ciężkie: im większy, tym szybciej tonie. Na dnie leży ich już cała warstwa.' },
      { level: 1, set: play('ucisk'), focus: { at: at.vent, radius: 0.5, view: V(0, 0.1, 1) }, tags: [{ text: 'słaby ucisk', at: at.high, side: 1 }, { text: 'mocny ucisk', at: at.low, side: 1 }],
        say: 'Im wyżej, tym słabszy ucisk.', more: 'Na dole cisną kilometry skał, a na górze już prawie nic. Popatrz na bąble: im krótsze strzałki, tym są większe.', note: 'Komin narysowano dużo szerszy niż naprawdę.' },
      { level: 1, set: play('babel'), focus: { at: at.hero, radius: 0.17, view: V(0, 0.1, 1) }, tags: [{ text: 'ten sam bąbel', at: at.hero, side: 1 }],
        say: 'Popłyńmy w górę z jednym bąblem.', more: 'Skały ściskają go coraz słabiej, więc puchnie, jak po odkręceniu butelki. Miliony takich bąbli wypychają roztopioną skałę na zewnątrz.' },
      { level: 1, set: play('syrop'), focus: { at: at.slope, radius: 0.36 }, tags: [{ text: 'bąble łatwo uciekają', at: at.mouth, side: 1 }, { text: 'spływa po zboczu', at: at.flow, side: -1, when: () => is.flowing }],
        say: 'Gdy jest rzadka jak syrop, po prostu wypływa.', more: 'Bąble bez trudu dochodzą na wierzch i tam pękają, jeden po drugim. A roztopiona skała leje się po zboczu i powoli stygnie.', term: 'lawa, czyli magma na powierzchni' },
      { level: 1, set: play('pasta'), focus: { at: at.sky, radius: 0.33, view: V(-0.35, 0.2, 1) }, tags: [{ text: 'bąble nie mogą uciec', at: at.lid, side: 1, when: () => !is.blown }, { text: 'puszczają wszystkie naraz', at: at.mouth, side: 1, when: () => is.blown }],
        say: 'Gdy jest gęsta jak pasta do zębów, wybucha!', more: 'Zatyka komin, a bąble tłoczą się pod spodem, aż wyrywają korek. Ta szara chmura to nie dym, tylko skała rozbita na pył.', term: 'popiół wulkaniczny' },
      { level: 1, set: play('warstwy'), focus: { at: at.young, radius: 0.5 }, tags: [{ text: 'dzisiejsza góra', at: at.today, tone: 'plain', side: 1 }],
        say: 'Potem wszystko stygnie i twardnieje.', more: 'Każdy wybuch dokłada nową warstwę na starą. Tak przez tysiące lat wulkan sam zbudował swoją górę.', note: 'Naprawdę warstw jest dużo więcej.' },
      { level: 1, set: play('calosc'), focus: { at: at.chain, radius: 0.62 }, tags: [{ text: '1. gaz jest ściśnięty', at: at.chamber, side: 1 }, { text: '2. bąble rosną', at: at.middle, side: 1 }, { text: '3. wypychają wszystko', at: at.mouth, side: 1 }],
        say: 'Wulkan wybucha przez bąble gazu.', more: 'Na dole skały je ściskają. Wyżej mają luźniej, więc rosną i pchają wszystko w górę. Tak samo tryska napój, gdy za szybko odkręcić butelkę.', term: 'erupcja, czyli wybuch wulkanu' },
      { level: 3, only: true, set: play('rosnie'), focus: { at: at.gem, radius: 4.9e-6 }, tags: [{ text: 'dorasta do 2 milimetrów', at: at.gem, side: 1 }],
        say: 'Skąd wiemy, co jest tak głęboko?', more: 'Nikt tam nie zejdzie i nie popatrzy. Ale w roztopionej skale rosną kryształy, warstwa po warstwie. Taki kryształ może nam o niej opowiedzieć.', note: 'Wzrost bardzo przyspieszono.' },
      { level: 3, only: true, set: play('zamyka'), focus: { at: at.drop, radius: 2.7e-6 }, tags: [{ text: 'kropla roztopionej skały', at: at.drop, side: 1 }],
        say: 'Kryształ rośnie i zamyka kroplę.', more: 'Trochę roztopionej skały utknęło w środku, jak owad w bursztynie. Już się stamtąd nie wydostanie.' },
      { level: 3, only: true, set: play('skala'), focus: { at: at.gem, radius: 5.4e-6 }, tags: [{ text: 'zastygła skała', at: at.stone, tone: 'plain', side: -1 }],
        say: 'Wybuch wyrzuca go na powierzchnię.', more: 'Skała dookoła stygnie i ciemnieje, a kryształ zostaje w niej jak rodzynek w cieście. Można go potem znaleźć na zboczu wulkanu.' },
      { level: 3, only: true, set: play('kropla'), focus: { at: at.drop, radius: 1.6e-6 }, tags: [{ text: 'było ponad 1000°C', at: at.drop, side: 1 }, { text: '3 km pod ziemią', at: at.drop, side: 1 }, { text: 'siedział w niej gaz', at: at.bubble, side: -1 }],
        say: 'Kropla opowiada, jak było na dole.', more: 'Badacze sprawdzają, z czego jest zrobiona. Stąd wiedzą, jak gorąco i jak głęboko było, gdy kryształ ją zamknął.' },
    ],
  };
}
