import type * as THREE from 'three';
import type { Show, Step } from '../../playground/objects/shapes';
import type { Gravity, GravityAct } from './grawitacja';

/** Pokaz do lekcji o grawitacji: dlaczego Ziemia krąży i co by było, gdyby Słońce znikło. */
export function gravityShow(pull: Gravity, at: Record<'earth' | 'mars', THREE.Object3D>, close: NonNullable<Step['focus']>): Show {
  const step = (act: GravityAct, s: Omit<Step, 'level' | 'place' | 'set'>): Step => ({ level: 2, place: 'grawitacja', set: () => pull.play(act), ...s });
  const dim = 'Bez Słońca byłoby tu ciemno. Zostawiliśmy trochę światła, żeby było coś widać.';
  return {
    end: () => pull.play('strzalki'),
    steps: [
      step('sila', { tags: [{ text: 'Ziemia: tu jesteśmy', at: at.earth, near: true }], say: 'Słońce ciągnie Ziemię do siebie.', more: 'Pokazuje to fioletowa strzałka. Słońce ciągnie bez przerwy, tak jak Ziemia ściąga Cię w dół, gdy podskoczysz. Czemu więc Ziemia nie spada na Słońce?', term: 'grawitacja', note: 'Rozmiary i odległości nie są prawdziwe.' }),
      step('strzalki', { tags: [{ text: 'Ziemia: 30 km na sekundę', at: pull.rush, tone: 'cold', near: 'below' }], say: 'Ziemia nie spada na Słońce, bo pędzi w bok.', more: 'Niebieska strzałka to prędkość Ziemi. Słońce ciągnie Ziemię, ale ona mknie tak szybko, że zamiast spaść, wciąż je okrąża. W kosmosie nic jej nie hamuje.' }),
      step('zakret', { tags: [{ text: 'droga Ziemi bez Słońca', at: pull.ahead, tone: 'cold', side: 1 }], say: 'Słońce zakrzywia drogę Ziemi.', more: 'Bez Słońca Ziemia leciałaby prosto, wzdłuż przerywanej linii. Słońce cały czas ciągnie ją ku sobie, więc prosta droga zagina się w koło.' }),
      step('znika', { tags: [{ text: () => `ostatnie światło po ${pull.minutes} min`, at: pull.front, side: 1 }], say: 'A gdyby Słońce nagle znikło?', more: 'Przez 8 minut nic byśmy nie zauważyli, bo tyle leci do nas światło Słońca. Dopiero potem zrobiłoby się ciemno i Słońce przestałoby nas przyciągać.' }),
      step('prosto', { tags: [{ text: 'planeta Mars', at: at.mars, tone: 'plain', near: true }, { text: 'dawna droga Ziemi', at: pull.old, tone: 'plain', side: 1 }], say: 'Bez Słońca Ziemia poleciałaby prosto.', more: 'Słońce przyciąga Ziemię, dlatego krąży ona wokół niego. Gdyby znikło, Ziemia poleciałaby prosto, jak piłka kręcona na sznurku, gdy go puścisz.', note: dim }),
      step('zderzenie', { focus: close, say: 'Czy bez Słońca Ziemia wpadłaby na Marsa?', more: 'Prawie na pewno nie. Zderzenie na modelu to tylko zabawa. Planety są tak daleko od siebie, że szansa na nie byłaby mniejsza niż jedna na milion.', note: dim }),
      step('sklejanie', { focus: close, say: 'Po zderzeniu planet może powstać księżyc.', more: 'Gdy zderzą się dwie planety, ich okruchy przyciągają się i sklejają. Tak najpewniej powstał nasz Księżyc: w Ziemię uderzyła inna planeta.', term: 'teoria wielkiego zderzenia', rare: true }),
      step('strzalki', { tags: [{ text: 'Słońce ciągnie Ziemię', at: pull.pull, near: true }, { text: 'Ziemia pędzi w bok', at: pull.rush, tone: 'cold', near: 'below' }], say: 'Dlaczego Ziemia krąży wokół Słońca?', more: 'Słońce ciągnie Ziemię do siebie, a ona pędzi w bok. Dlatego ani nie spada na Słońce, ani nie odlatuje w ciemność.' }),
    ],
  };
}
