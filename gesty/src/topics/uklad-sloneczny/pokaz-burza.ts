import type * as THREE from 'three';
import type { Show, Step } from '../../playground/objects/shapes';
import type { ActName } from './burza';

type Spots = Record<'site' | 'earth' | 'nose' | 'core' | 'pole' | 'loss' | 'jet' | 'magnet' | 'front' | 'side' | 'tail', THREE.Object3D>;

/** Burza słoneczna: co nas chroni przed wybuchami na Słońcu. Zagadka jest w połowie, a potem model odsłania to, czego nie widać. */
export function stormShow(play: (act: ActName) => void, at: Spots, focus: Record<'loops' | 'planet' | 'inside' | 'north', NonNullable<Step['focus']>>): Show {
  const step = (act: ActName, s: Omit<Step, 'level' | 'place' | 'set'>): Step => ({ level: 2, place: 'burza', set: () => play(act), ...s });
  return {
    end: () => play('zwykle'),
    steps: [
      step('spokoj', { focus: focus.loops, tags: [{ text: 'pętle gazu', at: at.site, side: 1 }], say: 'Słońce ciągle się gotuje.', more: 'Rozżarzony gaz wypływa i opada jak woda w garnku. Nad ciemnymi plamami tworzy pętle. Trzyma je niewidzialna siła, taka jak w magnesie.' }),
      step('skret', { focus: focus.loops, say: 'Pętle skręcają się jak gumka.', more: 'Gaz pod spodem płynie i nakręca je coraz mocniej. Zbiera się w nich energia, jak w nakręcanej gumce.' }),
      step('pekniecie', { focus: focus.loops, say: 'Aż nagle pękają!', more: 'Błysk! Pętle od razu łączą się na nowo, a w kosmos leci chmura gorącego gazu. Waży miliardy ton, tyle co wielka góra.', term: 'rozbłysk i koronalny wyrzut masy', rare: true }),
      step('lot', { tags: [{ text: 'chmura: od 2 do 4 dni', at: at.front, near: true }, { text: 'samolot: 19 lat', at: at.jet, tone: 'plain', near: true }, { text: 'my', at: at.earth, near: 'below' }], say: 'Chmura pędzi prosto na nas.', more: 'Samolot leciałby ze Słońca na Ziemię 19 lat. Chmura jest tu zwykle po kilku dniach.', note: 'Odległości i rozmiary nie są w skali: naprawdę chmura jest tysiące razy szersza od Ziemi.' }),
      step('oplyw', { tags: [{ text: 'co ją rozdziela?', at: at.nose, near: true }], say: 'I… opływa Ziemię bokami?', more: 'Rozstępuje się jak woda przed kamieniem, choć do Ziemi ma jeszcze daleko. Coś tam jest, ale niczego nie widać.' }),
      step('tarcza', { focus: focus.planet, tags: [{ text: 'niewidzialna tarcza', at: at.nose, side: -1 }, { text: 'Ziemia działa jak magnes', at: at.magnet, tone: 'plain', side: 1 }], say: 'Bo Ziemia ma niewidzialną tarczę.', more: 'Cała planeta działa tak, jakby w środku tkwił wielki magnes. Linie narysowaliśmy, żeby pokazać, dokąd sięga jego siła.', term: 'pole magnetyczne' }),
      step('uderzenie', { focus: focus.planet, say: 'Chmura uderza i spływa po tarczy.', more: 'Drobinki chmury są naelektryzowane, a magnes takim skręca drogę. Strzałki pokazują, którędy lecą. Tarcza ugina się jak parasol na wietrze.' }),
      step('rdzen', { focus: focus.inside, tags: [{ text: 'gorące, płynne żelazo', at: at.core, side: 1 }], say: 'Skąd ten magnes? Z wnętrza Ziemi.', more: 'Głęboko pod nami miesza się płynne żelazo. Płynie w nim prąd, tak jak pokazują strzałki, a prąd robi magnes.', note: 'W samym środku tej kuli żelazo jest twarde.' }),
      step('zorza', { focus: focus.north, tags: [{ text: 'zorza', at: at.pole, side: 1 }], say: 'Przy biegunach część chmury wpada.', more: 'Tam siła magnesu prowadzi drobinki w dół. Uderzają w powietrze, a ono świeci na zielono i czerwono, jak gaz w neonie.', term: 'zorza polarna' }),
      step('mars', { focus: focus.planet, tags: [{ text: 'uciekające powietrze', at: at.loss, side: 1, tone: 'cold' }], say: 'Mars stracił swoją tarczę.', more: 'Jego magnes zgasł 4 miliardy lat temu. Mały Mars słabo trzyma powietrze, więc drobinki i promienie ze Słońca zabrały mu większość.' }),
      step('calosc', { tags: [{ text: 'tarcza', at: at.tail, tone: 'cold', near: true }, { text: 'chmura spływa bokiem', at: at.side, near: true }], say: 'Chronią nas magnes i powietrze.', more: 'Magnes kieruje chmurę bokiem, a powietrze zatrzymuje groźne promienie. Mimo to w 1989 roku taka chmura odcięła prąd sześciu milionom ludzi.' }),
    ],
  };
}
