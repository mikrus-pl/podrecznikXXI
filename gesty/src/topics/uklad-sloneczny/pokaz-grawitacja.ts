import type * as THREE from 'three';
import type { Show, Step } from '../../playground/objects/shapes';
import type { Gravity, GravityAct } from './grawitacja';

/** Pokaz do lekcji o grawitacji: dlaczego Ziemia krąży i co by było, gdyby Słońce znikło. */
export function gravityShow(pull: Gravity, at: Record<'earth' | 'mars', THREE.Object3D>, close: NonNullable<Step['focus']>): Show {
  const step = (act: GravityAct, s: Omit<Step, 'level' | 'place' | 'set'>): Step => ({ level: 2, place: 'grawitacja', set: () => pull.play(act), ...s });
  const dim = 'Po zniknięciu Słońca zostawiliśmy trochę światła, żeby było coś widać.';
  return {
    end: () => pull.play('strzalki'),
    steps: [
      step('sila', { tags: [{ text: 'tu jesteśmy', at: at.earth, near: true }], say: 'Słońce ciągnie Ziemię do siebie.', more: 'Pokazuje to fioletowa strzałka. Ciągnie bez przerwy, tak jak Ziemia ściąga Cię w dół, gdy podskoczysz. Czemu więc Ziemia nie spada na Słońce?', term: 'grawitacja', note: 'Rozmiary i odległości nie są w skali.' }),
      step('strzalki', { tags: [{ text: '30 km na sekundę', at: pull.rush, tone: 'cold', near: 'below' }], say: 'Bo cały czas pędzimy w bok.', more: 'Niebieska strzałka to nasza prędkość. Ziemia pędzi tak od miliardów lat, bo w kosmosie nic jej nie hamuje.' }),
      step('zakret', { tags: [{ text: 'tędy bez Słońca', at: pull.ahead, tone: 'cold', side: 1 }], say: 'Słońce tylko zakręca jej drogę.', more: 'Sama Ziemia leciałaby prosto, kreskowaną drogą. Słońce ściąga ją z niej po trochu, cały czas do środka. Tak wychodzi kółko.' }),
      step('znika', { tags: [{ text: () => `ostatnie światło: ${pull.minutes} min`, at: pull.front, side: 1 }], say: 'A gdyby Słońce nagle znikło?', more: 'Przez 8 minut nic byśmy nie zauważyli. Tyle leci do nas ostatnie światło. Przyciąganie Słońca też zniknęłoby dla nas dopiero wtedy.' }),
      step('prosto', { tags: [{ text: 'Mars', at: at.mars, tone: 'plain', near: true }, { text: 'dawna droga', at: pull.old, tone: 'plain', side: 1 }], say: 'Potem Ziemia poleciałaby prosto.', more: 'Nic już nie zakręca jej drogi. Nie krąży dalej i nie odskakuje od środka, tylko leci tam, dokąd pędziła. Jak piłka po puszczeniu sznurka.', note: dim }),
      step('zderzenie', { focus: close, say: 'A gdyby po drodze trafiła na Marsa?', more: 'Bum! To jednak tylko zabawa. Planety są tak daleko od siebie, że szansa na to byłaby mniejsza niż jedna na milion.', note: dim }),
      step('sklejanie', { focus: close, say: 'Okruchy skleiłyby się w nową kulę.', more: 'One też się przyciągają. A z tych, które krążą dookoła, zlepia się księżyc. Tak najpewniej powstał nasz Księżyc.', term: 'teoria wielkiego zderzenia', rare: true }),
      step('strzalki', { tags: [{ text: 'Słońce ciągnie', at: pull.pull, near: true }, { text: 'Ziemia pędzi', at: pull.rush, tone: 'cold', near: 'below' }], say: 'Słońce wraca na miejsce.', more: 'Ono ciągnie, a my pędzimy w bok, więc krążymy. Dlatego Ziemia ani nie spada na Słońce, ani nie odlatuje w ciemność.' }),
    ],
  };
}
