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
      { level: 1, set: play('gora'), focus: { at: at.whole, radius: 0.66 }, tags: [{ text: 'tu jest ponad 1000°C', at: at.chamber, when: () => is.open }],
        say: 'Pod wulkanem jest zbiornik płynnej skały.', more: 'W piekarniku kamień tylko by się nagrzał. Pod wulkanem jest tak gorąco, że robi się płynny. Zobaczmy, dlaczego nie zostaje spokojnie na dole.', term: 'magma' },
      { level: 2, set: play('lzejsza'), focus: { at: at.vault, radius: 0.28 }, tags: [{ text: 'lekka roztopiona skała', at: at.light, side: -1 }, { text: 'ciężkie skały dookoła', at: at.rock, tone: 'cold', side: 1 }],
        say: 'Pod wulkanem roztopiona skała płynie w górę.', more: 'Głęboko pod ziemią skała się topi, trochę puchnie i robi się lżejsza od skał dookoła. Dlatego wypływa w górę, jak krople oleju w wodzie.' },
      { level: 2, set: play('gaz'), focus: { at: at.gas, radius: 0.17, view: V(-0.5, 0.14, 0.86) }, tags: [{ text: () => (is.loose ? 'słabszy ucisk: bąble rosną' : 'maleńkie bąbelki gazu'), at: at.dots, side: -1 }],
        say: 'W roztopionej skale pod wulkanem siedzi gaz.', more: 'W głębi mocno ściskają ją inne skały, więc gazu prawie nie widać, jak w zakręconej butelce napoju. Gdy ucisk słabnie, bąble gazu od razu rosną.' },
      { level: 2, only: true, set: play('tonie'), focus: { at: at.floor, radius: 0.105 }, tags: [{ text: 'kryształ rośnie i tonie', at: at.jewel, side: 1 }],
        say: 'Pod wulkanem rosną kryształy.', more: 'Roztopiona skała stygnie i robią się w niej kryształy, jak grudki cukru w starym miodzie. Zielone kryształy są ciężkie, więc toną w płynnej skale.' },
      { level: 1, set: play('ucisk'), focus: { at: at.vent, radius: 0.5, view: V(0, 0.1, 1) }, tags: [{ text: 'tu skały cisną słabo', at: at.high, side: 1 }, { text: 'tu skały cisną mocno', at: at.low, side: 1 }],
        say: 'Im wyżej w wulkanie, tym większe bąble gazu.', more: 'W roztopionej skale jest gaz. Na dole ściskają go kilometry skał. Wyżej ucisk słabnie, co pokazują krótsze strzałki, więc bąble rosną.', note: 'Komin wulkanu narysowano dużo szerszy niż naprawdę.' },
      { level: 1, set: play('babel'), focus: { at: at.hero, radius: 0.17, view: V(0, 0.1, 1) }, tags: [{ text: 'wciąż ten sam bąbel gazu', at: at.hero, side: 1 }],
        say: 'W kominie wulkanu bąbel gazu rośnie.', more: 'Popłyńmy z nim w górę. Skały ściskają go coraz słabiej, więc puchnie jak bąbelki w odkręconym napoju. Miliony bąbli wypychają z wulkanu płynną skałę.' },
      { level: 1, set: play('syrop'), focus: { at: at.slope, radius: 0.36 }, tags: [{ text: 'bąble gazu łatwo uciekają', at: at.mouth, side: 1 }, { text: 'skała spływa po zboczu', at: at.flow, side: -1, when: () => is.flowing }],
        say: 'Gdy lawa jest rzadka, wypływa spokojnie.', more: 'Lawa to roztopiona skała z wulkanu. Gdy leje się jak syrop, gaz łatwo z niej ucieka, bąbel po bąblu, a ona spływa po zboczu i powoli stygnie.', term: 'magma pod ziemią, a lawa na wierzchu' },
      { level: 1, set: play('pasta'), focus: { at: at.sky, radius: 0.33, view: V(-0.35, 0.2, 1) }, tags: [{ text: 'bąble gazu nie mogą uciec', at: at.lid, side: 1, when: () => !is.blown }, { text: 'bąble gazu wyrywają korek', at: at.mouth, side: 1, when: () => is.blown }],
        say: 'Gdy lawa jest gęsta, wulkan wybucha!', more: 'Roztopiona skała, gęsta jak pasta do zębów, zatyka wulkan jak korek. Gaz pod spodem wyrywa korek, a skała rozpada się na szary pył.', term: 'popiół wulkaniczny (szary pył)' },
      { level: 1, set: play('warstwy'), focus: { at: at.young, radius: 0.5 }, tags: [{ text: 'taka góra jest dzisiaj', at: at.today, tone: 'plain', side: 1 }],
        say: 'Wulkan sam zbudował swoją górę.', more: 'Przy każdym wybuchu wyrzuca lawę, czyli płynną skałę, i popiół. Wszystko to stygnie i twardnieje. Tak przez tysiące lat, warstwa po warstwie, rośnie góra.', note: 'Naprawdę warstw jest dużo więcej.' },
      { level: 1, set: play('calosc'), focus: { at: at.chain, radius: 0.62 }, tags: [{ text: '1. gaz jest ściśnięty', at: at.chamber, side: 1 }, { text: '2. bąble gazu rosną', at: at.middle, side: 1 }, { text: '3. bąble wypychają skałę', at: at.mouth, side: 1 }],
        say: 'Wulkan wybucha przez bąble gazu.', more: 'Głęboko pod ziemią skały mocno ściskają gaz. Wyżej bąble mają luźniej, więc rosną i wypychają płynną skałę, jak w za szybko odkręconej butelce wody gazowanej.', term: 'erupcja, czyli wybuch wulkanu' },
      { level: 3, only: true, set: play('rosnie'), focus: { at: at.gem, radius: 4.9e-6 }, tags: [{ text: 'kryształ: 2 milimetry', at: at.gem, side: 1 }],
        say: 'Skąd wiemy, co jest głęboko pod wulkanem?', more: 'Nikt tam nie zejdzie. Ale wulkan wyrzuca na wierzch kryształy, które rosły w głębi, w roztopionej skale. Po takim krysztale badacze poznają, co się tam działo.', note: 'Wzrost kryształu bardzo przyspieszono.' },
      { level: 3, only: true, set: play('zamyka'), focus: { at: at.drop, radius: 2.7e-6 }, tags: [{ text: 'kropla roztopionej skały', at: at.drop, side: 1 }],
        say: 'Kryształ pod wulkanem łapie kroplę skały.', more: 'W roztopionej skale pod wulkanem rosną kryształy. Ten urósł dookoła kropli takiej skały i uwięził ją jak bursztyn owada. Dzięki temu można ją dziś zbadać.' },
      { level: 3, only: true, set: play('skala'), focus: { at: at.gem, radius: 5.4e-6 }, tags: [{ text: 'zastygła skała', at: at.stone, tone: 'plain', side: -1 }],
        say: 'Wybuch wulkanu wyrzuca kryształ na wierzch.', more: 'Kryształ urósł głęboko pod ziemią, w roztopionej skale. Teraz skała stygnie i ciemnieje, a on zostaje w niej jak rodzynek w cieście.' },
      { level: 3, only: true, set: play('kropla'), focus: { at: at.drop, radius: 1.6e-6 }, tags: [{ text: 'tam było ponad 1000°C', at: at.drop, side: 1 }, { text: 'było to 3 km pod ziemią', at: at.drop, side: 1 }, { text: 'w kropli był też gaz', at: at.bubble, side: -1 }],
        say: 'Kropla skały zdradza, co jest pod wulkanem.', more: 'Kryształ z wulkanu uwięził kroplę roztopionej skały. Badacze poznają po niej, z jakiej głębokości pochodzi i jak gorąco tam było.' },
    ],
  };
}
