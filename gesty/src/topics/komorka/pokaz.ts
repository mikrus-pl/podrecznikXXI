import type * as THREE from 'three';
import type { Show, Step } from '../../playground/objects/shapes';
import type { Act, Film } from './film';
import type { Mitochondrion } from './mitochondrium';

/**
 * Pokaz „Skąd masz siłę”: w komórce pracuje elektrownia, w której zamiast wody płyną kulki. Droga prowadzi od człowieka w głąb,
 * aż do koła i bateryjek, a potem z powrotem do człowieka. To, co widać, ustawia `film.play`, a dodatki leżą przy swoich poziomach.
 */
export function lesson(film: Film, m: Record<string, THREE.Object3D>, views: Mitochondrion['views'], count: Mitochondrion['count'], courier: { full: boolean }): Show {
  const play = (act: Act) => () => film.play(act);
  const cut = (at: THREE.Object3D, radius: number, view = views.section) => ({ at, radius, view, up: views.sectionUp });
  const one = (at: THREE.Object3D, radius: number, view: THREE.Vector3) => ({ at, radius, view, up: views.synthaseUp });
  /** Po trzy na każdy obrót. */
  const made = () => `obrót ${Math.max(1, Math.ceil(count.made / 3))}: ${count.made ? ['1 bateryjka', '2 bateryjki', '3 bateryjki'][(count.made - 1) % 3] : 'zaczynamy'}`;
  const steps: Step[] = [
    { level: 1, set: play('czlowiek'), focus: { at: m.scene, radius: 1.22 }, tags: [{ text: 'jedna z nich, powiększona', at: m.cell, side: 1 }],
      say: 'Twoje ciało jest z takich drobin.', more: 'Masz ich biliony. Każda żyje: je, pracuje i sprząta po sobie. Zajrzyjmy do jednej i zobaczmy, skąd bierze na to siłę.', term: 'komórka', note: 'Drobiny w ciele narysowano dużo większe niż naprawdę.' },
    { level: 1, set: play('elektrownie'), focus: { at: m.c_whole, radius: 0.84 }, tags: [{ text: 'elektrownia', at: m.c_plant }, { text: 'zajrzymy do tej', at: m.center }],
      say: 'Ma w środku własne elektrownie.', more: 'To te pomarańczowe kształty. Tu widać kilkadziesiąt, a w jednej komórce wątroby bywa ich ponad tysiąc.', term: 'mitochondria' },

    { level: 2, set: play('dostawa'), focus: { at: m.center, radius: 0.155 }, tags: [{ text: 'okruchy jedzenia', at: m.food }, { text: 'tlen z powietrza', at: m.air, tone: 'cold' }, { text: 'naładowane bateryjki', at: m.power }],
      say: 'Elektrownia dostaje jedzenie i powietrze.', more: 'Okruchy śniadania i tlen przypływają z krwią. Elektrownia wyciąga z nich energię i ładuje nią bateryjki. Ale jak?', note: 'Okruchy, tlen i bateryjki narysowano dużo większe niż naprawdę.' },
    { level: 2, set: play('falda'), focus: { at: m.fold, radius: 0.06 }, tags: [{ text: 'rzędy maszynek', at: m.row, side: -1 }, { text: 'tę fałdę przetniemy', at: m.fold, side: 1 }],
      say: 'W środku jest pofałdowana ściana.', more: 'Dzięki fałdom mieści się na niej dużo maszynek, które ładują bateryjki. Po przecięciu takiej fałdy widać, jak to robią.' },

    { level: 3, set: play('rzeka'), focus: cut(m.c_wide, 0.0047, views.wide), tags: [{ text: 'tu napiera woda', at: m.c_water }, { text: 'koło', at: m.c_mill, tone: 'plain', near: true }, { text: 'tu napierają kulki', at: m.c_inside }, { text: 'koło', at: m.c_wheel, tone: 'plain' }],
      say: 'To działa jak elektrownia na rzece.', more: 'Tama trzyma wodę, a woda może uciec tylko przez koło, więc nim kręci. Tu zamiast tamy jest ściana, a zamiast wody kulki.', note: 'Tama stoi tu tylko do porównania.' },
    { level: 3, set: play('pompy'), focus: cut(m.c_center, 0.0031), tags: [{ text: 'okruch jedzenia', at: m.c_crumb, tone: 'plain' }, { text: 'pompa', at: m.c_pump }, { text: 'coraz ciaśniej', at: m.c_inside }, { text: 'coraz luźniej', at: m.c_outside, tone: 'cold' }],
      say: 'Najpierw pompy robią ścisk.', more: 'Przerzucają kulki na jedną stronę ściany i nie wypuszczają ich z powrotem. Siłę do tego biorą z okruchów jedzenia.', term: 'protony (te kulki)', note: 'Kształt pomp uproszczono.' },
    { level: 3, set: play('powrot'), focus: cut(m.c_gate, 0.0023), tags: [{ text: 'ciasno', at: m.c_tight }, { text: 'luźno', at: m.c_out, tone: 'cold' }, { text: 'jedyne wyjście', at: m.c_wheel }],
      say: 'Kulki chcą wyjść, a droga jest jedna.', more: 'W ścisku się odpychają, więc pchają się tam, gdzie luźno. Ta pomarańczowa odbija się od ściany, aż trafia na koło.' },

    { level: 4, set: play('kolo'), focus: one(m.s_ring, 0.0008, views.wheel), tags: [{ text: 'wsiada', at: m.s_enter }, { text: 'wysiada', at: m.s_exit, tone: 'cold' }, { text: 'koło', at: m.s_wheel, tone: 'plain' }],
      say: 'Każda kulka popycha koło.', more: 'Działa to jak drzwi obrotowe: kulka wsiada na dole, jedzie prawie cały obrót i wysiada na górze. Za nią wsiadają następne.', note: 'Górę maszynki na chwilę schowano.' },
    { level: 4, set: play('kieszen'), focus: one(m.s_upper, 0.0009, views.pocket), tags: [{ text: 'kieszeń', at: m.s_pocket, tone: 'plain', side: 1 }, { text: 'oś', at: m.s_axle, tone: 'plain', side: 1 }, { text: 'pusta', at: m.s_empty, tone: 'cold', side: -1, when: () => count.coming }, { text: 'pełna', at: m.s_full, side: -1, when: () => count.leaving }],
      say: 'Koło kręci osią, a oś ściska kieszenie.', more: 'Do kieszeni wpada pusta bateryjka. Gdy oś się przekręci, kieszeń się zaciska i bateryjka jest naładowana.', term: 'ATP (bateryjka)', note: 'Naprawdę to cząsteczka, a nie walec z biegunem.' },
    { level: 4, set: play('trzy'), focus: one(m.s_whole, 0.00135, views.above), tags: [{ text: made, at: m.s_head }],
      say: 'Jeden obrót to trzy bateryjki.', more: 'Są trzy kieszenie i każda oddaje jedną na obrót. Naprawdę koło robi około stu obrotów na sekundę.' },

    { level: 1, set: play('roznosza'), focus: { at: m.c_whole, radius: 0.84 }, tags: [{ text: () => (courier.full ? 'pełna' : 'zużyta'), at: m.courier, near: true }],
      say: 'Bateryjki lecą tam, gdzie trzeba siły.', more: 'Oddają energię i gasną. Zużyte wracają do elektrowni i ładują się od nowa, nawet setki razy dziennie.' },
    { level: 1, set: play('sila'), focus: { at: m.finale, radius: 1.42 }, tags: [{ text: 'mózg myśli', at: m.brain, side: -1 }, { text: 'serce bije', at: m.heart, side: -1 }],
      say: 'I stąd masz siłę.', more: 'Jedzenie i tlen napędzają pompy, kulki kręcą kołem, a koło ładuje bateryjki. Dzieje się to teraz w bilionach Twoich komórek.' },
  ];
  return { steps, end: play('zwykle') };
}
