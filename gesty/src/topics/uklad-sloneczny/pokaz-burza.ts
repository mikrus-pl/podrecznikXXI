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
      step('spokoj', { focus: focus.loops, tags: [{ text: 'pętle gorącego gazu', at: at.site, side: 1 }], say: 'Słońce ciągle się gotuje.', more: 'Gorący gaz wypływa na jego wierzch i opada jak woda w garnku. Czasem wygina się w ogromne pętle, które trzyma siła taka jak w magnesie.' }),
      step('skret', { focus: focus.loops, say: 'Pętle gazu na Słońcu skręcają się jak gumka.', more: 'Nad Słońcem wiszą ogromne pętle gorącego gazu. Ruch pod powierzchnią Słońca skręca je coraz mocniej, aż któraś pęknie i wyrzuci gaz w kosmos.' }),
      step('pekniecie', { focus: focus.loops, say: 'Na Słońcu wybucha gaz!', more: 'Pętle gorącego gazu były napięte jak gumki i pękły. W kosmos leci z nich chmura gazu ciężka jak wielka góra: waży miliardy ton.', term: 'rozbłysk i koronalny wyrzut masy', rare: true }),
      step('lot', { tags: [{ text: 'chmura leci od 2 do 4 dni', at: at.front, near: true }, { text: 'samolot leciałby 19 lat', at: at.jet, tone: 'plain', near: true }, { text: 'Ziemia: tu jesteśmy', at: at.earth, near: 'below' }], say: 'Po wybuchu na Słońcu leci ku nam gorący gaz.', more: 'Samolot leciałby ze Słońca na Ziemię 19 lat. Chmura gazu z takiego wybuchu dociera tu zwykle w kilka dni.', note: 'Odległości i rozmiary nie są prawdziwe: naprawdę chmura jest tysiące razy szersza od Ziemi.' }),
      step('oplyw', { tags: [{ text: 'co odpycha chmurę?', at: at.nose, near: true }], say: 'Chmura gazu ze Słońca omija Ziemię!', more: 'Wyrzucił ją wybuch na Słońcu. Daleko przed Ziemią chmura rozdziela się na boki jak woda przed kamieniem. Coś ją odpycha, ale co?' }),
      step('tarcza', { focus: focus.planet, tags: [{ text: 'magnetyczna tarcza Ziemi', at: at.nose, side: -1 }, { text: 'Ziemia działa jak magnes', at: at.magnet, tone: 'plain', side: 1 }], say: 'Ziemia jest jak magnes i to nas chroni.', more: 'Siła tego magnesu odpycha groźne drobinki lecące ze Słońca. Nie widać jej, więc narysowaliśmy linie, które pokazują, dokąd sięga.', term: 'pole magnetyczne' }),
      step('uderzenie', { focus: focus.planet, say: 'Ziemia odpycha na bok gaz lecący ze Słońca.', more: 'Po wybuchu gazu na Słońcu leci do nas wielka chmura. Ziemia działa jak ogromny magnes i spycha ją na boki. Strzałki pokazują, którędy gaz nas omija.' }),
      step('rdzen', { focus: focus.inside, tags: [{ text: 'płynne żelazo w Ziemi', at: at.core, side: 1 }], say: 'Płynne żelazo robi z Ziemi magnes.', more: 'Głęboko pod nami miesza się płynne żelazo i płynie w nim prąd. Dlatego Ziemia działa jak magnes, który osłania nas przed gazem wyrzucanym przez Słońce.', note: 'W samym środku Ziemi żelazo jest twarde.' }),
      step('zorza', { focus: focus.north, tags: [{ text: 'zorza: świecące powietrze', at: at.pole, side: 1 }], say: 'Skąd się bierze zorza, czyli świecące niebo?', more: 'Słońce wyrzuca drobinki gazu. Ziemia jest jak magnes i prowadzi część z nich ku biegunom. Uderzają tam w powietrze, a ono świeci na zielono i czerwono.', term: 'zorza polarna' }),
      step('mars', { focus: focus.planet, tags: [{ text: 'powietrze ucieka z Marsa', at: at.loss, side: 1, tone: 'cold' }], say: 'Mars stracił swoją magnetyczną tarczę.', more: 'Kiedyś Mars był jak wielki magnes, tak jak dziś Ziemia, i to go osłaniało. Cztery miliardy lat temu osłona znikła, a drobinki ze Słońca porwały mu prawie całe powietrze.' }),
      step('calosc', { tags: [{ text: 'magnetyczna tarcza Ziemi', at: at.tail, tone: 'cold', near: true }, { text: 'chmura gazu spływa bokiem', at: at.side, near: true }], say: 'Co chroni nas przed wybuchami na Słońcu?', more: 'Wybuch wyrzuca ze Słońca chmurę gazu. Ziemia jak magnes spycha ją na bok, a powietrze zatrzymuje groźne promienie. Mimo to w 1989 roku taka chmura odcięła prąd 6 milionom ludzi.' }),
    ],
  };
}
