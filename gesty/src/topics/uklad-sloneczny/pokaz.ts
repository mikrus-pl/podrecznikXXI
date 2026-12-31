import type * as THREE from 'three';
import type { Show, Step } from '../../playground/objects/shapes';
import type { Guide, TourAct } from './wyjasnienia';

type Focus = NonNullable<Step['focus']>;

/** Podróż po planetach: czy dałoby się żyć gdzie indziej? `close`: kadry tych planet, przy których dzieje się coś szerszego albo węższego niż zwykle. */
export function journey(tips: Guide, home: THREE.Object3D, close: Record<'ziemia' | 'jowisz' | 'uran' | 'neptun', Focus>): Show {
  const m = tips.marks, set = (act: TourAct) => () => tips.play(act);
  const stop = (act: TourAct, place: string, s: Omit<Step, 'level' | 'place' | 'set'> & { level?: number }): Step => ({ level: 2, place, set: set(act), ...s });
  return {
    end: () => tips.play(null),
    steps: [
      { level: 1, set: set('calosc'), tags: [{ text: 'Ziemia: tu mieszkamy', at: home, near: true }], say: 'Osiem planet krąży wokół Słońca.', more: 'Mieszkamy na trzeciej od Słońca, czyli na Ziemi. A czy dałoby się żyć na innej planecie? Odwiedzimy je po kolei i sprawdzimy.', note: 'Rozmiary i odległości planet nie są prawdziwe.' },
      { level: 1, set: set('cieplo'), tags: [{ text: 'blisko Słońca: gorąco', at: m.warm, near: true }, { text: 'daleko od Słońca: zimno', at: m.cold, tone: 'cold', near: true }], say: 'Słońce grzeje planety jak piec.', more: 'Im dalej od Słońca, tym zimniej. Najgoręcej powinno więc być na planecie, która krąży najbliżej niego. Sprawdźmy, czy tak jest.' },
      stop('merkury', 'merkury', { tags: [{ text: 'w dzień jest 430°C', at: m.hot, side: -1 }, { text: 'w nocy jest −180°C', at: m.night, tone: 'cold', side: 1 }, { text: 'ciepło ucieka w kosmos', at: m.escape, side: 1 }], say: 'Merkury: w dzień piekarnik, nocą zamrażarka.', more: 'Merkury krąży najbliżej Słońca, więc w dzień jest gorący. Ale prawie nie ma powietrza, które jak kołdra zatrzymałoby ciepło, dlatego w nocy jest tam straszny mróz.', note: 'Kolory pokazują temperaturę.' }),
      stop('wenus', 'wenus', { tags: [{ text: 'w dzień jest 465°C', at: m.venusDay, side: -1 }, { text: 'w nocy też jest 465°C', at: m.venusNight, side: 1 }, { text: 'gaz, który trzyma ciepło', at: m.gas, tone: 'plain', side: -1 }], say: 'Planeta Wenus jest gorętsza niż Merkury.', more: 'Merkury krąży bliżej Słońca, a jednak Wenus jest gorętsza. Gruba warstwa gazu wokół niej wpuszcza światło, a ciepła nie wypuszcza, jak szyby auta.', term: 'efekt cieplarniany', note: 'Chmury zdjęliśmy, żeby było widać grunt.' }),
      stop('ziemia', 'ziemia', { tags: [{ text: 'część ciepła zostaje', at: m.stays, side: 1 }, { text: 'część ciepła ucieka', at: m.leaves, side: 1 }, { text: 'ciekła woda', at: m.sea, tone: 'plain', side: -1 }], say: 'Na Ziemi nie jest za gorąco ani za zimno.', more: 'Powietrze Ziemi trzyma tyle ciepła, ile trzeba: średnio jest tu 15°C. Dlatego woda jest ciekła, a bez wody nie ma życia.' }),
      stop('mars', 'mars', { tags: [{ text: 'kiedyś były tu rzeki', at: m.river, side: 1, when: () => tips.wet }, { text: 'dziś jest lód i pustynia', at: m.ice, side: 1, tone: 'cold', when: () => !tips.wet }], say: 'Na Marsie płynęły kiedyś rzeki.', more: 'Potem Mars stracił prawie całe powietrze i zrobiło się tam zimno. Część wody uciekła w kosmos, a część zamarzła.', note: 'Rzeki narysowaliśmy szersze, niż były.' }),
      stop('jowisz', 'jowisz', { focus: close.jowisz, tags: [{ text: 'spadający lądownik', at: m.probe, side: 1 }, { text: 'coraz gęstszy gaz', at: m.bottom, tone: 'plain', side: 1 }], say: 'Na Jowiszu nie ma na czym stanąć.', more: 'Jowisz to kula gazu. Im głębiej, tym gaz jest gęstszy, ale gruntu nie ma nigdzie. Lądownik spadałby, aż zgniótłby go gęsty gaz.', note: 'Lądownik i drobinki gazu są ogromnie powiększone.' }),
      stop('saturn', 'saturn', { tags: [{ text: 'pierścienie: jak płyta', at: m.plate, tone: 'plain', side: 1 }], say: 'Na Saturnie nie da się stanąć.', more: 'Saturn to planeta z gazu, bez twardego gruntu. Krążą wokół niej pierścienie, które z daleka wyglądają jak twarda płyta. Podlećmy do nich.' }),
      stop('saturn', 'saturn', { level: 3, tags: [{ text: 'bryła lodu', at: m.boulder, side: -1 }], say: 'Pierścienie Saturna to rój brył lodu.', more: 'Są tu kawałki lodu: od ziarenek po bryły wielkie jak dom. Każdy krąży osobno, więc po pierścieniach nie dałoby się spacerować.' }),
      stop('uran', 'uran', { focus: close.uran, tags: [
        { text: 'na tym biegunie dzień', at: m.north, side: 1, when: () => !tips.flipped }, { text: 'na tym biegunie noc', at: m.south, side: -1, tone: 'cold', when: () => !tips.flipped },
        { text: 'na tym biegunie noc', at: m.north, side: 1, tone: 'cold', when: () => tips.flipped }, { text: 'na tym biegunie dzień', at: m.south, side: -1, when: () => tips.flipped },
      ], say: 'Planeta Uran kręci się na leżąco.', more: 'Dlatego przez 42 lata jeden biegun Urana jest zwrócony do Słońca i ma dzień, a drugi ma noc. Potem się zamieniają. Jest tam ok. −200°C.' }),
      stop('neptun', 'neptun', { focus: close.neptun, tags: [{ text: 'samolot: 900 km/h', at: m.jet, tone: 'plain', near: true }, { text: 'wiatr: ponad 2000 km/h', at: m.gust, side: -1 }, { text: 'stąd świeci Słońce', at: m.star, side: -1, tone: 'plain' }], say: 'Na Neptunie jest zmierzch i wieczna wichura.', more: 'Neptun to planeta najdalsza od Słońca. Widać je stamtąd jak bardzo jasną gwiazdę i prawie nie grzeje. A wiatr jest ponad dwa razy szybszy niż samolot.' }),
      stop('dom', 'ziemia', { focus: close.ziemia, tags: [{ text: 'magnetyczna tarcza Ziemi', at: m.nose, side: -1 }, { text: 'ciekła woda', at: m.sea, tone: 'plain', side: -1 }, { text: 'powietrze do oddychania', at: m.stays, tone: 'plain', side: 1 }], say: 'Drugiego takiego domu jak Ziemia nie znamy.', more: 'Tylko Ziemia ma naraz ciepło, wodę, powietrze i twardy grunt. Przed wybuchami na Słońcu chroni ją niewidzialna magnetyczna tarcza.' }),
    ],
  };
}

/** Jedno pytanie przy każdej planecie, która nie ma własnego pokazu: odpowiada na nie jej krok z podróży. */
const ASKED: Record<string, { ask: string; say?: string }> = {
  merkury: { ask: 'Dlaczego na Merkurym nocą jest mróz?' }, wenus: { ask: 'Dlaczego na Wenus jest najgoręcej?', say: 'Wenus jest jak auto stojące na słońcu.' }, mars: { ask: 'Gdzie podziały się rzeki na Marsie?' },
  jowisz: { ask: 'Co jest w środku Jowisza?' }, uran: { ask: 'Gdzie dzień trwa 42 lata?' }, neptun: { ask: 'Jak szybki jest wiatr na Neptunie?' },
};
export function planetShow(tour: Show, place: string): { show: string; play: Show } | undefined {
  const asked = ASKED[place], step = tour.steps.find((s) => s.place === place);
  return asked && step && { show: asked.ask, play: { end: tour.end, steps: [{ ...step, say: asked.say ?? step.say }] } };
}

/** Pokaz Saturna: na poziomie 2 cały, głębiej tylko krok o tym poziomie. `tug`: pokaż, jak księżyc szarpie lód w przerwie. */
export function ringShow(at: Record<'patch' | 'gap' | 'moon' | 'inner' | 'outer' | 'block' | 'bus', THREE.Object3D>, wide: Focus, tug: (on: boolean) => void): Record<2 | 3 | 4, Show> {
  const step = (level: number, s: Omit<Step, 'level' | 'place'>): Step => ({ level, place: 'saturn', set: () => tug(false), ...s }), end = () => tug(false);
  const ride = step(3, { tags: [{ text: 'bliżej Saturna: szybciej', at: at.inner, side: -1 }, { text: 'dalej od Saturna: wolniej', at: at.outer, side: 1, tone: 'cold' }], say: 'Bryły w pierścieniach Saturna krążą osobno.', more: 'Każda bryła lodu jedzie własnym pasem, jak auto na rondzie. Te bliżej planety wyprzedzają resztę.' });
  const block = step(4, { focus: wide, tags: [{ text: 'bryła lodu i śniegu', at: at.block, side: -1 }, { text: 'autobus dla porównania', at: at.bus, tone: 'plain', side: 1 }], say: 'Ta bryła lodu jest duża jak autobus.', more: 'Pierścienie Saturna to mnóstwo brył lodu. Większość jest mała jak kamyk albo śnieżka, ale zdarzają się i takie, wielkie jak autobus.' });
  return {
    2: { end, steps: [
      step(2, { tags: [{ text: 'w to miejsce podlecimy', at: at.patch, side: -1 }], say: 'Pierścienie Saturna to nie twarda płyta.', more: 'Tylko z daleka tak wyglądają. Naprawdę to chmara osobnych kawałków lodu. Zobaczmy je z bliska.' }), ride, block,
      step(2, { set: () => tug(true), tags: [{ text: 'księżyc Mimas', at: at.moon, near: 'below' }, { text: 'tu Mimas szarpie lód', at: at.gap, side: 1 }], say: 'Skąd przerwa w pierścieniach Saturna?', more: 'Pierścienie to krążące bryły lodu. Księżyc Mimas ciągnął je w tym miejscu wciąż od nowa, aż stamtąd uciekły i została ciemna przerwa.' }),
    ] },
    3: { end, steps: [ride] }, 4: { end, steps: [block] },
  };
}
