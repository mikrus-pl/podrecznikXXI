import { TOPICS } from './index';
import { TopicView } from './view';

/** Podgląd jednego tematu na cały ekran: `?temat=komorka`, opcjonalnie `&poziom=2` albo `&miejsce=mars`. */
const params = new URLSearchParams(location.search);
const topic = TOPICS.find((t) => t.id === params.get('temat'));
document.body.replaceChildren();
document.body.style.cssText = 'margin:0;height:100dvh;overflow:hidden;background:#07090c;color:#f3f1ec;font-family:system-ui,sans-serif;color-scheme:dark';
const host = Object.assign(document.createElement('main'), { className: 'topic-host' });
host.style.cssText = 'height:100%';
document.body.append(host);

if (!topic) {
  host.style.cssText = 'padding:6vw;font-size:24px;line-height:1.7';
  host.append(Object.assign(document.createElement('h1'), { textContent: 'Wybierz temat' }));
  for (const t of TOPICS) {
    const a = Object.assign(document.createElement('a'), { href: `?temat=${t.id}`, textContent: t.title });
    a.style.cssText = 'display:block;color:#ffc46b';
    host.append(a);
  }
} else {
  document.title = `${topic.title} · Świat 3D`;
  void TopicView.open(host, topic, {
    globalKeys: true, place: params.get('miejsce') ?? undefined, quality: (['low', 'medium', 'high'] as const).find((q) => q === params.get('jakosc')) }).then((view) => {
    for (let i = 1; i < Number(params.get('poziom') ?? 1); i++) view.deeper();
    if (import.meta.env.DEV) {
      // Uchwyt dla zrzutów i pomiarów: czas przesuwa skrypt, a nie zegar.
      Object.assign(window, { __temat: {
        view,
        async show(level: number, seconds: number, yaw = 0, pitch = 0, zoom = 1, place = view.stage.item.place) {
          view.running = false;
          if (level > 1 && place) view.stage.travel(place, level);
          while (view.level < level) view.deeper();
          while (view.level > level) view.higher();
          view.stage.arrive();
          view.stage.orbit(yaw, pitch, 0);
          view.stage.zoom(zoom);
          view.skip(seconds);
          for (let i = 0; i < 3; i++) view.frame(1 / 60);
        },
        /** Kadr w trakcie przelotu między poziomami. */
        fly(from: number, to: number, part: number) {
          view.running = false;
          while (view.level < from) view.deeper();
          while (view.level > from) view.higher();
          view.stage.arrive();
          if (to > from) view.deeper(); else view.higher();
          for (let i = 0; i < part * 90 && view.stage.flying; i++) view.frame(1 / 45);
        },
        /** Pokaz obecnego poziomu: staje na kroku i-tym i przesuwa czas o tyle sekund. Zwraca liczbę kroków i zdanie. */
        async lesson(i: number, seconds: number) {
          view.running = false;
          view.startShow();
          const at = () => document.querySelector('.topic-steps')!.textContent!.split(' z ').map(Number), press = (s: string) => (document.querySelector(`.topic-show ${s}`) as HTMLElement).click();
          while (at()[0] < Math.min(i, at()[1])) press('.topic-main');
          while (at()[0] > i) press('button');
          // Dwie klatki, żeby okno zdążyło podać nowy rozmiar płótna.
          for (let k = 0; k < 2; k++) { await new Promise((r) => requestAnimationFrame(r)); view.frame(1 / 30); view.stage.arrive(); }
          // Model ma już tempo tego poziomu, więc `seconds` to prawdziwe sekundy, a nie przyspieszony początek.
          view.stage.flow = view.levels[view.level - 1].pace ?? 1;
          view.skip(seconds);
          for (let k = 0; k < 12; k++) view.frame(1 / 30);
          return { steps: at()[1], say: document.querySelector('.topic-show h3')!.textContent };
        },
        /** Kadr w drodze do kroku i-tego; `part` to część przelotu. Kolejne części tego samego przelotu idą dalej od miejsca, w którym jest. */
        async pass(i: number, part: number, first: boolean) {
          if (first) {
            await this.lesson(i - 1, 1);
            (document.querySelector('.topic-show .topic-main') as HTMLElement).click();
          }
          while (view.stage.way < part) view.frame(1 / 30);
          return { steps: 0, say: `do kroku ${i}` };
        },
        faults: () => view.stage.faults(), bench: (n?: number) => view.stage.bench(n),
      } });
    }
  });
}
