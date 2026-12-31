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
    { level: 1, set: play('czlowiek'), focus: { at: m.scene, radius: 1.22 }, tags: [{ text: 'jedna komórka, powiększona', at: m.cell, side: 1 }],
      say: 'Twoje ciało składa się z maleńkich komórek.', more: 'Masz ich biliony. Każda komórka żyje: je, pracuje i sprząta po sobie. Zajrzyjmy do jednej i zobaczmy, skąd ma na to siłę.', note: 'Komórki w ciele narysowano dużo większe niż naprawdę.' },
    { level: 1, set: play('elektrownie'), focus: { at: m.c_whole, radius: 0.84 }, tags: [{ text: 'elektrownia komórki', at: m.c_plant }, { text: 'zajrzymy do tej elektrowni', at: m.center }],
      say: 'W komórkach ciała są maleńkie elektrownie.', more: 'To te pomarańczowe kształty. Dają komórce siłę z tego, co jesz. Tu widać ich kilkadziesiąt, a w komórce wątroby bywa ponad tysiąc.', term: 'mitochondria' },

    { level: 2, set: play('dostawa'), focus: { at: m.center, radius: 0.155 }, tags: [{ text: 'okruchy jedzenia', at: m.food }, { text: 'tlen z powietrza', at: m.air, tone: 'cold' }, { text: 'naładowane bateryjki', at: m.power }],
      say: 'Elektrownia komórki dostaje jedzenie i tlen.', more: 'Krew przynosi każdej komórce ciała okruchy jedzenia i tlen. Maleńka elektrownia w komórce bierze z nich energię i ładuje nią cząsteczki, które działają jak bateryjki.', note: 'Okruchy, tlen i bateryjki narysowano dużo większe niż naprawdę.' },
    { level: 2, set: play('falda'), focus: { at: m.fold, radius: 0.06 }, tags: [{ text: 'maszynki na ścianie', at: m.row, side: -1 }, { text: 'tę fałdę przetniemy', at: m.fold, side: 1 }],
      say: 'Elektrownia komórki ma pofałdowaną ścianę.', more: 'W komórkach ciała są maleńkie elektrownie, które biorą energię z jedzenia. Robią to maszynki na ścianie, a dzięki fałdom mieści się ich dużo. Przetnijmy jedną fałdę.' },

    { level: 3, set: play('rzeka'), focus: cut(m.c_wide, 0.0047, views.wide), tags: [{ text: 'tu napiera woda', at: m.c_water }, { text: 'koło w tamie', at: m.c_mill, tone: 'plain', near: true }, { text: 'tu napierają kulki', at: m.c_inside }, { text: 'koło w ścianie', at: m.c_wheel, tone: 'plain' }],
      say: 'Elektrownia komórki działa jak tama na rzece.', more: 'Woda napiera na tamę i kręci w niej kołem. W komórce ciała na ścianę elektrowni napierają maleńkie drobinki, białe kulki. Też kręcą kołem i stąd masz energię.', note: 'Tama stoi tu tylko do porównania.' },
    { level: 3, set: play('pompy'), focus: cut(m.c_center, 0.0031), tags: [{ text: 'okruch jedzenia', at: m.c_crumb, tone: 'plain' }, { text: 'pompa w ścianie', at: m.c_pump }, { text: 'tu coraz więcej kulek', at: m.c_inside }, { text: 'tu coraz mniej kulek', at: m.c_outside, tone: 'cold' }],
      say: 'Pompy w komórce ciała robią ścisk za ścianą.', more: 'W komórkach ciała są maleńkie elektrownie. Fioletowe pompy upychają w nich białe kulki po jednej stronie ściany, żeby potem napędziły turbinę. Siłę biorą z okruchów jedzenia.', term: 'protony (białe kulki)', note: 'Kształt pomp uproszczono.' },
    { level: 3, set: play('powrot'), focus: cut(m.c_gate, 0.0023), tags: [{ text: 'tu kulkom jest ciasno', at: m.c_tight }, { text: 'tu jest luźno', at: m.c_out, tone: 'cold' }, { text: 'jedyne wyjście dla kulek', at: m.c_wheel }],
      say: 'Kulki uciekają tylko przez koło turbiny.', more: 'W maleńkiej elektrowni w komórce ciała jest ścisk. Białe kulki odpychają się i uciekają tam, gdzie luźniej. Pomarańczowa odbija się od ściany, aż trafi na koło turbiny.' },

    { level: 4, set: play('kolo'), focus: one(m.s_ring, 0.0008, views.wheel), tags: [{ text: 'tu kulka wsiada', at: m.s_enter }, { text: 'tu kulka wysiada', at: m.s_exit, tone: 'cold' }, { text: 'koło turbiny', at: m.s_wheel, tone: 'plain' }],
      say: 'Drobinki kręcą turbiną w komórce ciała.', more: 'Każda drobinka, biała kulka, wsiada na dole koła, jedzie prawie cały obrót i wysiada na górze, jak w drzwiach obrotowych. Tak komórka robi zapas energii.', note: 'Górę turbiny na chwilę schowaliśmy.' },
    { level: 4, set: play('kieszen'), focus: one(m.s_upper, 0.0009, views.pocket), tags: [{ text: 'kieszeń na bateryjkę', at: m.s_pocket, tone: 'plain', side: 1 }, { text: 'oś, którą kręci koło', at: m.s_axle, tone: 'plain', side: 1 }, { text: 'pusta bateryjka', at: m.s_empty, tone: 'cold', side: -1, when: () => count.coming }, { text: 'pełna bateryjka', at: m.s_full, side: -1, when: () => count.leaving }],
      say: 'Maleńka turbina w ciele ładuje „bateryjki”.', more: 'W komórkach ciała kręcą się maleńkie turbiny. Do kieszeni wpada pusta bateryjka, czyli cząsteczka, która nosi energię. Oś się obraca, ściska kieszeń i ładuje cząsteczkę.', term: 'ATP (bateryjka)', note: 'Naprawdę to cząsteczka, a nie prawdziwa bateria.' },
    { level: 4, set: play('trzy'), focus: one(m.s_whole, 0.00135, views.above), tags: [{ text: made, at: m.s_head }],
      say: 'Jeden obrót turbiny ładuje trzy bateryjki.', more: 'W komórce ciała kręci się maleńka turbina. Przy każdym obrocie ładuje energią trzy cząsteczki, które zasilają ciało jak bateryjki. Naprawdę robi około stu obrotów na sekundę.' },

    { level: 1, set: play('roznosza'), focus: { at: m.c_whole, radius: 0.84 }, tags: [{ text: () => (courier.full ? 'pełna bateryjka' : 'zużyta bateryjka'), at: m.courier, near: true }],
      say: 'Bateryjki rozwożą energię po komórce ciała.', more: 'Te bateryjki to cząsteczki, które noszą energię. Oddają ją tam, gdzie trzeba siły, a puste wracają do elektrowni komórki i ładują się od nowa, nawet setki razy dziennie.' },
    { level: 1, set: play('sila'), focus: { at: m.finale, radius: 1.42 }, tags: [{ text: 'mózg myśli', at: m.brain, side: -1 }, { text: 'serce bije', at: m.heart, side: -1 }],
      say: 'Siłę masz z jedzenia i tlenu.', more: 'W każdej komórce ciała pracują takie maleńkie maszyny. Z jedzenia i tlenu wydobywają energię, dzięki której serce bije, a mózg myśli.' },
  ];
  return { steps, end: play('zwykle') };
}
