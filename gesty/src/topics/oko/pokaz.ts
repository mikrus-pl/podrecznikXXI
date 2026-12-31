import type * as THREE from 'three';
import { type Show, type Step, V } from '../../playground/objects/shapes';
import { arrow, at as place, circle, lamp, path, pic, rect, sun, text } from '../plansza';

/**
 * Pokaz „Jak to się dzieje, że widzisz?” dla kogoś, kto widzi to pierwszy raz: dziura, lupa, ekran z czujników i pstryczek.
 * Na modelu i na obrazkach światło biegnie zawsze od lewej do prawej, a wiadomość wraca.
 */
/** Stan oka w kroku; czego nie podano, to zmienia się samo. */
export interface Eye { pupil?: number; near?: number | 'swing'; light?: number; signal?: number; rain?: number; trap?: 'dark' | 'hit' }

/** Oko z przodu, takie jak w lustrze. */
const mirror = (x: number, y: number, w: number, pupil: number) => path(`M${x - w} ${y}Q${x} ${y - w * 0.92} ${x + w} ${y}Q${x} ${y + w * 0.92} ${x - w} ${y}z`, 'white')
  + circle(x, y, w * 0.42, 'iris') + circle(x, y, w * pupil, 'hole') + circle(x - w * 0.15, y - w * 0.16, w * 0.06, 'white');
const lens = (x: number, y: number, h: number, t: number) => path(`M${x} ${y - h}Q${x + t} ${y} ${x} ${y + h}Q${x - t} ${y} ${x} ${y - h}z`, 'glass');
const tree = (x: number, y: number, k: number) => place(x, y, k, rect(-9, -60, 18, 60, 3, 'wood'), circle(0, -92, 46, 'leafy'), circle(-30, -70, 28, 'leafy'), circle(30, -70, 28, 'leafy'));
const apple = (x: number, y: number, k: number, cls = 'red-apple') => place(x, y, k, path('M0-30C-14-46-52-42-52 0-52 36-24 54-8 48-3 46 3 46 8 48 24 54 52 36 52 0 52-42 14-46 0-30z', cls), path('M0-30C2-46 8-54 16-60', cls === 'grey-apple' ? 'stem-grey' : 'stem-thin'));
const ray = (d: string, cls = 'beam-y') => path(d, cls);
/** Oko z boku, jak na modelu: przód po lewej, dno po prawej. */
const side = (x: number, y: number, r: number) => circle(x, y, r, 'eye-wall') + path(`M${x - r * 0.86} ${y - r * 0.5}Q${x - r * 1.34} ${y} ${x - r * 0.86} ${y + r * 0.5}`, 'cornea') + lens(x - r * 0.62, y, r * 0.38, r * 0.34);

/** Czujniki: smukły i gruby. */
const slim = (x: number, y: number) => rect(x, y - 13, 46, 26, 13, 'pale') + path(`M${x + 44} ${y}h22`, 'neck') + rect(x + 62, y - 13, 92, 26, 11, 'rod');
const thick = (x: number, y: number, cls: string) => rect(x, y - 22, 62, 44, 22, cls) + path(`M${x + 60} ${y}h14`, 'neck') + path(`M${x + 70} ${y - 19}L${x + 144} ${y - 5}v10L${x + 70} ${y + 19}z`, cls);

/** Ekran z czujników: świecą te, na które pada odwrócony obraz drzewa. */
const screen = () => {
  const rows = ['.....##.....', '.....##.....', '.....##.....', '..########..', '.##########.', '.##########.', '..########..', '...######...'];
  return rows.flatMap((row, j) => [...row].map((c, i) => circle(58 + i * 40.4, 56 + j * 44, 15, c === '#' ? (j < 3 ? 'wood on' : 'leafy on') : 'lamp-off', c === '#' ? `style="animation-delay:${(0.5 + ((i * 7 + j * 5) % 11) * 0.09).toFixed(2)}s"` : ''))).join('');
};
/** Pstryczek na ścianie: wyłączony stoi do góry, trafiony światłem przeskakuje. */
const toggle = (on: boolean) => rect(196, 120, 120, 176, 18, 'case') + (on ? path('M228 220h56v44h-56z', 'warm-fill') + rect(228, 152, 56, 68, 6, 'box') : rect(228, 152, 56, 68, 6, 'metal') + path('M228 220h56v44h-56z', 'box'));

export function lesson(set: (s: Eye) => void, at: Record<'lens' | 'cornea' | 'pupil' | 'front' | 'low' | 'high' | 'nerve' | 'slim' | 'thick' | 'sensors' | 'wires' | 'start' | 'stack' | 'hook', THREE.Object3D>): Show {
  const steady: Eye = { pupil: 0.15, light: 1, near: 0 }, front = { at: at.front, radius: 0.5, view: V(-2.3, 0.35, 1).normalize() }, sensors = { at: at.sensors, radius: 0.0054 };
  const steps: Step[] = [
    { level: 1, set: () => set(steady), picture: pic(mirror(280, 210, 210, 0.19)), say: 'Jak to się dzieje, że widzisz?', more: 'Oko niczego nie wysyła. To światło wpada do niego z zewnątrz. Zobaczmy, co się z nim dzieje w środku.' },
    { level: 1, set: () => set(steady), picture: pic(sun(80, 78, 42), arrow(120, 112, 188, 184, 'warm', 9), tree(252, 384, 1.35), arrow(330, 268, 414, 246, 'warm', 9), side(482, 236, 58)), say: 'Światło odbija się od rzeczy i wpada do oka.', more: 'Słońce oświetla drzewo. Część tego światła odbija się od liści i gałęzi prosto do Twojego oka.' },
    { level: 1, set: () => set({ near: 0, light: 0.4 }), focus: front, tags: [{ text: 'dziura', at: at.pupil }], picture: pic(mirror(140, 214, 118, 0.11), mirror(420, 214, 118, 0.31), sun(140, 70, 28), path('M432 40a34 34 0 1 0 22 56 28 28 0 0 1-22-56z', 'moon'), text(140, 372, 'jasno', 36, 'one'), text(420, 372, 'ciemno', 36, 'zero')), say: 'Czarna kropka w oku to dziura.', more: 'Tędy wpada światło. Kolorowa zasłonka zwęża dziurę, gdy jest jasno, a poszerza, gdy jest ciemno. Dzięki temu światła jest w sam raz.', term: 'źrenica i tęczówka' },
    { level: 1, set: () => set(steady), tags: [{ text: 'soczewka', at: at.lens }, { text: 'przednia szybka', at: at.cornea }], picture: pic([-84, -42, 0, 42, 84].map((d) => ray(`M20 ${190 + d}H200L470 190`)).join(''), path('M200 312V404', 'grip-bar'), lens(200, 190, 118, 74), circle(200, 190, 122, 'loupe'), rect(470, 90, 16, 200, 4, 'paper'), circle(470, 190, 12, 'spark'), text(380, 372, 'jak lupa', 36, 'dim')), say: 'Przód oka skupia światło jak lupa.', more: 'Wypukła szybka i soczewka kierują światło z każdego miejsca drzewa w osobny punkt na dnie oka. Dlatego obraz jest ostry.', term: 'rogówka i soczewka' },
    { level: 1, set: () => set({ ...steady, near: 'swing' }), tags: [{ text: 'raz cienka, raz gruba', at: at.lens }], picture: pic(tree(90, 178, 0.92), lens(330, 110, 78, 30), text(440, 122, 'cienka', 34, 'dim', 'start'), text(180, 122, 'daleko', 34, '', 'start'), path('M40 300l56-14 56 14v82l-56-14-56 14z', 'paper'), path('M96 286v82', 'ink'), lens(330, 326, 78, 88), text(440, 338, 'gruba', 34, 'one', 'start'), text(180, 338, 'blisko', 34, '', 'start')), say: 'Oko samo ustawia ostrość.', more: 'Gdy patrzysz daleko, soczewka jest cienka. Gdy czytasz, mięsień dookoła pozwala jej zgrubieć, żeby mocniej skupiła światło.' },
    { level: 1, set: () => set(steady), tags: [{ text: 'światło z dołu', at: at.high }, { text: 'światło z góry', at: at.low }], picture: pic(tree(90, 330, 1.55), ray('M90 118L500 262'), ray('M90 326L500 126', 'beam-b'), `<g transform="translate(500 128) scale(1 -1)">${tree(0, 0, 0.98)}</g>`, rect(332, 70, 12, 108, 3, 'metal'), rect(332, 234, 12, 122, 3, 'metal')), say: 'Na dnie powstaje obraz do góry nogami.', more: 'Promienie krzyżują się w dziurze: te z góry trafiają na dół, a te z dołu na górę. Zobacz, gdzie kończą się żółte i niebieskie.' },

    { level: 2, set: () => set({ rain: 1 }), tags: [{ text: 'czujniki', at: at.slim }], picture: pic(screen()), say: 'Dno oka to miliony czujników światła.', more: 'W jednym oku jest ich około 100 milionów. Każdy pilnuje maleńkiego kawałka obrazu i sprawdza, ile światła tam pada.', term: 'siatkówka' },
    { level: 2, set: () => set({ rain: 1 }), focus: sensors, tags: [{ text: 'gruby', at: at.thick }, { text: 'smukły', at: at.slim }], picture: pic(thick(20, 108, 'cone-r'), sun(250, 108, 28), arrow(300, 108, 372, 108, 'warm', 8), apple(462, 116, 1.12), path('M20 212H540', 'rule'), slim(20, 312), path('M262 280a34 34 0 1 0 22 56 28 28 0 0 1-22-56z', 'moon'), arrow(300, 312, 372, 312, 'cold', 8), apple(462, 320, 1.12, 'grey-apple')), say: 'Są dwa rodzaje czujników.', more: 'Grube rozróżniają kolory, ale tylko w jasnym świetle. Smukłym wystarcza półmrok, lecz kolorów nie widzą. Dlatego nocą wszystko jest szare.', term: 'czopki (grube) i pręciki (smukłe)' },
    { level: 3, set: () => set({ rain: 1 }), tags: [{ text: 'stos krążków', at: at.stack }], picture: pic([0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<ellipse cx="${214 + i * 42}" cy="210" rx="19" ry="92" class="${i === 5 ? 'coin hit' : 'coin'}"/>`).join(''), `<g style="animation:topic-pierce 3s ease-in infinite both">${path('M30 210h70', 'beam-y wide')}</g>`, text(330, 372, 'jak monety w rulonie', 34, 'dim')), say: 'W smukłym czujniku leży stos krążków.', more: 'Światło, które przejdzie przez jeden krążek, może trafić w następny. Dzięki temu mniej się go marnuje.' },
    { level: 4, set: () => set({ trap: 'dark' }), tags: [{ text: 'zgięty haczyk', at: at.hook }], picture: pic(toggle(false), lamp(440, 200, false, 46), text(256, 366, 'wyłączone', 36, 'zero')), say: 'W ściankach krążków siedzą łapacze światła.', more: 'Każdy trzyma w środku mały, zgięty haczyk. To jak pstryczek ustawiony na „wyłączone”.', term: 'rodopsyna (łapacz)' },
    { level: 4, set: () => set({ trap: 'hit' }), tags: [{ text: 'haczyk', at: at.hook }], picture: pic(toggle(true), lamp(440, 200, true, 46), `<g style="animation:topic-tap 2.4s ease-in infinite both">${path('M20 208h92', 'beam-y wide')}</g>`, text(256, 366, 'pstryk!', 40, 'one')), say: 'Światło trafia w haczyk, a on się prostuje.', more: 'Pstryk! Łapacz zmienia kształt i wtedy rusza wiadomość: „tu jest światło”. Od tego zaczyna się całe widzenie.', term: 'retinal (haczyk)', note: 'Trafiony łapacz naprawdę traci fioletowy kolor.' },

    { level: 2, set: () => set({ rain: 1 }), tags: [{ text: 'stąd rusza', at: at.start }, { text: 'przewody do mózgu', at: at.wires }], picture: pic(path('M470 130H330', 'stream y'), path('M250 130H172', 'stream y'), path('M110 172V392', 'stream y'), rect(440, 98, 104, 64, 26, 'rod'), circle(290, 130, 38, 'mid-cell'), circle(110, 130, 46, 'send-cell'), text(492, 210, 'czujnik', 30, 'dim'), text(290, 210, 'pośrednik', 30, 'dim'), text(110, 62, 'nadawca', 30, 'dim'), text(140, 388, 'do mózgu', 34, 'one', 'start')), say: 'Wiadomość idzie z komórki do komórki.', more: 'Pośrednik zbiera wiadomości od wielu czujników i podaje je nadawcy. Stamtąd biegną do mózgu. Dlatego przewodów wystarczy milion.', note: 'Na modelu wiadomość świeci. Naprawdę to słaby prąd, a między komórkami odrobina substancji.' },
    { level: 1, set: () => set(steady), tags: [{ text: 'do mózgu', at: at.nerve }], picture: pic(side(92, 262, 70), path('M160 282C230 330 262 262 322 236', 'stream y'), path('M340 250c-34-10-40-58-8-74-6-40 40-64 70-44 22-34 84-30 96 8 42 0 60 50 34 76 16 36-20 70-54 56-20 28-70 26-84 0-22 10-46-2-54-22z', 'brain'), tree(430, 262, 0.82), text(300, 396, 'to drzewo!', 40, 'one')), say: 'Mózg składa z tego obraz. I wtedy widzisz.', more: 'Grubym kablem dostaje z oka milion wiadomości naraz i rozpoznaje w nich drzewo. Obraz do góry nogami wcale mu nie przeszkadza.', term: 'nerw wzrokowy' },
  ];
  return { steps, end: () => set({}) };
}
