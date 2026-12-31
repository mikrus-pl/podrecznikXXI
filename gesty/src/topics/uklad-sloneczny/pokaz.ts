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
      { level: 1, set: set('calosc'), tags: [{ text: 'tu mieszkamy', at: home, near: true }], say: 'Osiem planet krąży wokół Słońca.', more: 'Mieszkamy na trzeciej. A czy dałoby się żyć na innej? Polecimy po kolei i sprawdzimy.', note: 'Rozmiary i odległości planet nie są w skali.' },
      { level: 1, set: set('cieplo'), tags: [{ text: 'gorąco', at: m.warm, near: true }, { text: 'zimno', at: m.cold, tone: 'cold', near: true }], say: 'Słońce grzeje planety jak piec.', more: 'Im dalej od pieca, tym zimniej. Najgoręcej powinno więc być na planecie, która krąży najbliżej. Sprawdźmy, czy tak jest.' },
      stop('merkury', 'merkury', { tags: [{ text: 'w dzień 430°C', at: m.hot, side: -1 }, { text: 'w nocy −180°C', at: m.night, tone: 'cold', side: 1 }, { text: 'ciepło ucieka', at: m.escape, side: 1 }], say: 'Merkury: piekarnik i zamrażarka.', more: 'Słońce mocno go grzeje, ale prawie nie ma tu powietrza. Nic nie trzyma ciepła, więc w nocy całe ucieka w kosmos.', note: 'Barwy pokazują temperaturę.' }),
      stop('wenus', 'wenus', { tags: [{ text: 'w dzień 465°C', at: m.venusDay, side: -1 }, { text: 'w nocy tak samo', at: m.venusNight, side: 1 }, { text: 'gruba warstwa gazu', at: m.gas, tone: 'plain', side: -1 }], say: 'Wenus jest dalej, a jeszcze gorętsza!', more: 'Ma grubą warstwę gazu. Trochę światła przez nią przechodzi i grzeje grunt, ale ciepło zostaje w środku. Jak w aucie stojącym na słońcu.', term: 'efekt cieplarniany', note: 'Chmury zdjęliśmy, żeby było widać grunt.' }),
      stop('ziemia', 'ziemia', { tags: [{ text: 'część ciepła zostaje', at: m.stays, side: 1 }, { text: 'a część ucieka', at: m.leaves, side: 1 }, { text: 'ciekła woda', at: m.sea, tone: 'plain', side: -1 }], say: 'Ziemia: w sam raz.', more: 'Powietrze trzyma tyle ciepła, ile trzeba: średnio jest tu 15°C. Woda nie zamarzła ani się nie wygotowała, a bez niej nie ma życia.' }),
      stop('mars', 'mars', { tags: [{ text: 'kiedyś: rzeki', at: m.river, side: 1, when: () => tips.wet }, { text: 'dziś: lód i pustynia', at: m.ice, side: 1, tone: 'cold', when: () => !tips.wet }], say: 'Na Marsie płynęły kiedyś rzeki.', more: 'Potem stracił prawie całe powietrze i zrobiło się zimno. Część wody uciekła w kosmos, a część zamarzła.', note: 'Rzeki narysowaliśmy szersze, niż były.' }),
      stop('jowisz', 'jowisz', { focus: close.jowisz, tags: [{ text: 'lądownik', at: m.probe, side: 1 }, { text: 'coraz gęstszy gaz', at: m.bottom, tone: 'plain', side: 1 }], say: 'Na Jowiszu nie ma na czym stanąć.', more: 'To kula gazu. Im głębiej, tym ciaśniej w nim drobinkom, ale gruntu nie ma nigdzie. Lądownik spadałby, aż by go zgniotło.', note: 'Lądownik i drobinki są ogromnie powiększone.' }),
      stop('saturn', 'saturn', { tags: [{ text: 'wygląda jak płyta', at: m.plate, tone: 'plain', side: 1 }], say: 'Na Saturnie też nie ma gruntu.', more: 'To druga taka kula gazu. Ma za to pierścienie, które z daleka wyglądają jak twarda płyta. Podlećmy do nich.' }),
      stop('saturn', 'saturn', { level: 3, tags: [{ text: 'bryła lodu', at: m.boulder, side: -1 }], say: 'Z bliska płyta okazuje się rojem brył.', more: 'To kawałki lodu: od ziarenek po bryły wielkie jak dom. Każdy krąży osobno, więc tu też nie ma na czym zamieszkać.' }),
      stop('uran', 'uran', { focus: close.uran, tags: [
        { text: 'tu dzień', at: m.north, side: 1, when: () => !tips.flipped }, { text: 'tu noc', at: m.south, side: -1, tone: 'cold', when: () => !tips.flipped },
        { text: 'tu noc', at: m.north, side: 1, tone: 'cold', when: () => tips.flipped }, { text: 'tu dzień', at: m.south, side: -1, when: () => tips.flipped },
      ], say: 'Uran leży na boku.', more: 'Dlatego jeden biegun ma 42 lata dnia, a drugi w tym czasie noc. Potem się zamieniają. Mróz jest po obu stronach: ok. −200°C.' }),
      stop('neptun', 'neptun', { focus: close.neptun, tags: [{ text: 'samolot: 900 km/h', at: m.jet, tone: 'plain', near: true }, { text: 'wiatr: ponad 2000 km/h', at: m.gust, side: -1 }, { text: 'tam świeci Słońce', at: m.star, side: -1, tone: 'plain' }], say: 'Neptun: zmierzch i wieczna wichura.', more: 'Słońce jest stąd tylko bardzo jasną gwiazdą, więc prawie nie grzeje. A wiatr zostawia samolot daleko w tyle.' }),
      stop('dom', 'ziemia', { focus: close.ziemia, tags: [{ text: 'magnetyczna tarcza', at: m.nose, side: -1 }, { text: 'ciekła woda', at: m.sea, tone: 'plain', side: -1 }, { text: 'powietrze', at: m.stays, tone: 'plain', side: 1 }], say: 'Drugiego takiego domu nie znamy.', more: 'Tylko tu wszystko jest naraz: dobra temperatura, woda, powietrze i grunt. A co robi tarcza? Zobacz „burzę słoneczną”.' }),
    ],
  };
}

/** Jedno pytanie przy każdej planecie, która nie ma własnego pokazu: odpowiada na nie jej krok z podróży. */
const ASKED: Record<string, { ask: string; say?: string }> = {
  merkury: { ask: 'Dlaczego w nocy jest tu mróz?' }, wenus: { ask: 'Dlaczego jest tu najgoręcej?', say: 'Wenus jest jak auto stojące na słońcu.' }, mars: { ask: 'Gdzie podziały się rzeki?' },
  jowisz: { ask: 'Co jest w środku Jowisza?' }, uran: { ask: 'Dlaczego dzień trwa tu 42 lata?' }, neptun: { ask: 'Jak szybki jest tu wiatr?' },
};
export function planetShow(tour: Show, place: string): { show: string; play: Show } | undefined {
  const asked = ASKED[place], step = tour.steps.find((s) => s.place === place);
  return asked && step && { show: asked.ask, play: { end: tour.end, steps: [{ ...step, say: asked.say ?? step.say }] } };
}

/** Pokaz Saturna: na poziomie 2 cały, głębiej tylko krok o tym poziomie. `tug`: pokaż, jak księżyc szarpie lód w przerwie. */
export function ringShow(at: Record<'patch' | 'gap' | 'moon' | 'inner' | 'outer' | 'block' | 'bus', THREE.Object3D>, wide: Focus, tug: (on: boolean) => void): Record<2 | 3 | 4, Show> {
  const step = (level: number, s: Omit<Step, 'level' | 'place'>): Step => ({ level, place: 'saturn', set: () => tug(false), ...s }), end = () => tug(false);
  const ride = step(3, { tags: [{ text: 'bliżej Saturna: szybciej', at: at.inner, side: -1 }, { text: 'dalej: wolniej', at: at.outer, side: 1, tone: 'cold' }], say: 'Każdy kawałek krąży osobno.', more: 'To bryły lodu, trochę przybrudzone. Jadą własnymi pasami, jak auta na rondzie. Te bliżej środka wyprzedzają resztę.' });
  const block = step(4, { focus: wide, tags: [{ text: 'wielka śnieżka', at: at.block, side: -1 }, { text: 'mały autobus', at: at.bus, tone: 'plain', side: 1 }], say: 'Ta bryła jest jak mały autobus.', more: 'Większość jest jak kamyk albo śnieżka. Lód odbija światło, więc pierścienie widać z Ziemi przez teleskop.' });
  return {
    2: { end, steps: [
      step(2, { tags: [{ text: 'tu podlecimy', at: at.patch, side: -1 }], say: 'To nie jest twarda płyta.', more: 'Pierścienie Saturna tylko tak wyglądają. Naprawdę to chmara osobnych kawałków. Zobaczmy je z bliska.' }), ride, block,
      step(2, { set: () => tug(true), tags: [{ text: 'księżyc Mimas', at: at.moon, near: 'below' }, { text: 'tu zawsze szarpie lód', at: at.gap, side: 1 }], say: 'A skąd ta ciemna przerwa?', more: 'Lód krążył tu dwa razy szybciej niż Mimas, więc mijał go wciąż w tym samym miejscu. Mimas szarpał go, aż lód stamtąd uciekł.' }),
    ] },
    3: { end, steps: [ride] }, 4: { end, steps: [block] },
  };
}
