import './style.css';
import { localAssets } from '../../vite-assets';
import { SPACE_GESTURES, SpaceGestures, type Feedback } from '../adapters/space';
import { HandScan } from '../calibration/scan';
import { cameraProblem, closeCamera, openCamera } from '../core/camera';
import { parseProfile, type Profile } from '../core/profile';
import type { P3 } from '../core/smoothing';
import { HandTracker, type Hand, type Rect } from '../core/tracker';
import { copyTuning, DEFAULT_TUNING } from '../core/tuning';
import { GuideCard } from '../ui/guide';
import { MISSIONS, MissionTracker } from './missions';
import { Overlay } from './overlay';
import { ProfileList, profileName } from './profiles';
import { RecorderPanel } from './recorder/panel';
import { tipGaps, type Frame } from './recorder/recorder';
import { Stage } from './stage';
import type { Item } from './world';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const video = $<HTMLVideoElement>('camera');
const legend = $('legend');
const hint = $('hint');
const stats = $('stats');
const recorderRoot = $('recorder');
const profileDialog = $<HTMLDialogElement>('profile');

/** Co teraz robi ekran: zabawa, samouczek, skan dłoni albo nagrywarka. */
type Mode = 'play' | 'welcome' | 'scan' | 'missions' | 'recorder';
let mode: Mode = 'play';

const profiles = new ProfileList();
const stage = new Stage($<HTMLCanvasElement>('scene'));
const overlay = new Overlay($<HTMLCanvasElement>('overlay'));
const gestures = new SpaceGestures<Item>(stage);
const guide = new GuideCard(document.body);
const recorder = new RecorderPanel();
const missions = new MissionTracker(stage);
let tracker: HandTracker | null = null;
let running = true;
/** Kamera jako okno w czerni zamiast na cały ekran. */
let framed = false;
let lastHandAt = 0;
let fps = 60;
let last = performance.now();
let flashUntil = 0;
const nothing = (): Feedback<Item> => ({ hands: new Map(), hovered: null, pins: [], axis: null, joining: null, active: new Set() });

function flash(text: string) {
  hint.textContent = text;
  flashUntil = performance.now() + 5000;
}

// --- układ ekranu ---

function videoRect(): Rect {
  const aspect = (video.videoWidth || 16) / (video.videoHeight || 9);
  const k = framed ? 0.68 : 1;
  const boxW = stage.width * k, boxH = stage.height * k;
  // W skanie i nagrywarce widać całe ujęcie: ręce bywają przy samej krawędzi.
  const whole = framed || mode === 'recorder' || mode === 'scan';
  const fitWidth = whole ? boxW / boxH < aspect : boxW / boxH > aspect;
  const w = fitWidth ? boxW : boxH * aspect;
  const h = w / aspect;
  return { x: (stage.width - w) / 2, y: (stage.height - h) / 2, w, h };
}

let resized = true;
/** Płótna zmieniają rozmiar dopiero w pętli, tuż przed rysowaniem; inaczej przez chwilę byłyby czarne. */
function resize() { resized = true; }

function fit() {
  resized = false;
  // Panel nagrywarki i skanu zabiera miejsce scenie, zamiast zasłaniać dłonie.
  const side = mode === 'recorder' ? recorderRoot : mode === 'scan' || mode === 'welcome' ? guide.root : null;
  const panel = side && innerWidth > 900 ? side.offsetWidth : 0;
  document.documentElement.style.setProperty('--panel', `${panel}px`);
  stage.resize(innerWidth - panel, innerHeight);
  overlay.resize(innerWidth - panel, innerHeight);
}

function setMode(next: Mode) {
  if (mode === 'recorder' && next !== 'recorder') recorder.stop();
  if (mode === 'scan' && next !== 'scan') scan.stop();
  shownTime = 0;
  mode = next;
  gestures.clear();
  recorderRoot.hidden = next !== 'recorder';
  $('recorder-toggle').setAttribute('aria-expanded', String(next === 'recorder'));
  legend.hidden = next !== 'play';
  $('tools').hidden = next === 'welcome' || next === 'scan';
  if (next === 'play' || next === 'recorder') guide.hide();
  if (next === 'recorder') void recorder.open();
  resize();
}

// --- profil osoby i skan ---

async function useProfile(p: Profile | null) {
  const saving = profiles.use(p);
  const tuning = p?.tuning ?? copyTuning(DEFAULT_TUNING);
  gestures.clear();
  gestures.tuning = tuning;
  if (tracker) tracker.tuning = tuning;
  await saving.catch(() => flash('Dopasowanie działa, ale nie udało się go zapisać na dysku.'));
}

const scan = new HandScan(
  (result) => {
    const { version, createdAt, tuning, accuracy } = result;
    void useProfile({ version, createdAt, tuning, accuracy });
  },
  // Punkty dłoni ze skanu zostają na dysku tylko w trybie programisty, do ulepszania kalibracji.
  (data) => { if (import.meta.env.DEV) void fetch('/__samples?skan', { method: 'POST', body: JSON.stringify(data) }).catch(() => {}); },
);

const share = (n: number) => `${Math.round(n * 100)}%`;

function startScan() {
  if (!tracker) return;
  scan.start();
  setMode('scan');
  showScan();
  resize();
}

function startMissions(index = 0) {
  stage.reset();
  passed = false;
  setMode('missions');
  missions.begin(index);
}

function welcome() {
  setMode('welcome');
  guide.show({
    key: 'welcome', wide: true, title: 'Nauczę się Twoich rąk', drawing: ['loose', 'loose'], motion: 'sway',
    text: 'Osiem krótkich ćwiczeń. Każde najpierw spokojnie przeczytasz, a nagranie zacznie się dopiero, gdy dasz znak. Potem zobaczysz, co się nagrało, i możesz to powtórzyć.',
    actions: [{ text: 'Zaczynamy', key: 'spacja', main: true, run: startScan }, { text: 'Pomiń', run: () => startMissions() }],
  });
  resize();
}

function showScan() {
  const v = scan.view;
  if (!v) return;
  if (v.phase === 'fit') { guide.show({ key: 'fit', wide: true, title: 'Dopasowuję się', text: 'Szukam ustawień, przy których rozpoznaję Twoje gesty najlepiej.' }, v.progress, '', true); return; }
  if (v.phase === 'done') {
    const { before, after } = v.result.accuracy;
    const better = after - before >= 0.01;
    // Słaby wynik to zwykle światło albo kadr, więc podpowiadamy to, a nie poprawianie gestów.
    guide.show({
      key: 'done', wide: true, title: 'Gotowe',
      text: `Rozpoznaję Twoje gesty przez ${share(after)} czasu${better ? `, przed dopasowaniem było ${share(before)}` : ''}.`
        + (after < 0.8 ? ' Przy lepszym świetle i z dłońmi bliżej środka kadru będzie jeszcze lepiej.' : ''),
      actions: [{ text: 'Poznaj gesty', key: 'spacja', main: true, run: () => startMissions() }, { text: 'Od razu do zabawy', run: play }, { text: 'Powtórz skan', run: startScan }],
    });
    return;
  }
  const go = () => scan.go(performance.now());
  const again = () => scan.again(performance.now());
  const skip = { text: 'Pomiń ćwiczenie', run: () => scan.skip() };
  const taking = v.phase === 'ready' || v.phase === 'record';
  const actions = v.phase === 'read' ? [{ text: 'Nagraj', key: 'spacja', main: true, run: go }, skip, { text: 'Przerwij skan', run: play }]
    : taking ? [{ text: 'Zatrzymaj', key: 'Esc', run: () => scan.back() }]
      : v.usable ? [{ text: 'Dobrze, dalej', key: 'spacja', main: true, run: go }, { text: 'Nagraj jeszcze raz', key: 'P', run: again }]
        : [{ text: 'Nagraj jeszcze raz', key: 'spacja', main: true, run: go }, skip];
  // Polecenie i rysunek stoją w miejscu przez całe ćwiczenie; zmieniają się tylko przyciski i uwaga pod spodem.
  guide.show({
    key: `scan${v.index}${taking ? 'taking' : v.phase}${v.usable}`, wide: true, label: `Ćwiczenie ${v.index + 1} z ${v.count}`,
    title: v.step.title, text: v.step.text, drawing: v.step.drawing, motion: v.step.motion, actions,
  }, v.phase === 'record' ? v.progress : null,
  v.phase === 'review' && v.usable ? 'Po lewej widzisz swoje nagranie. Czy ruch jest taki jak na rysunku?' : v.note, true);
}

/** Zadanie zaliczone; następne pojawi się dopiero na znak, żeby był czas je przeczytać. */
let passed = false;
function nextMission() {
  passed = false;
  missions.begin(missions.index + 1);
}

function showMissions(fb: Feedback<Item>) {
  if (!passed) passed = missions.update(fb);
  const m = missions.mission;
  if (!m) {
    guide.show({
      key: 'end', title: 'Umiesz już wszystko, co potrzebne', text: 'Jest jeszcze kilka gestów dla dwóch rąk. Ich listę otworzysz klawiszem H.',
      actions: [{ text: 'Do zabawy', key: 'spacja', main: true, run: play }],
    });
    return;
  }
  const end = { text: 'Zakończ samouczek', run: play };
  guide.show({
    key: `mission${missions.index}${passed}`, label: `Zadanie ${missions.index + 1} z ${MISSIONS.length}`, title: m.title, text: m.text, drawing: m.drawing,
    actions: [passed ? { text: 'Dalej', key: 'spacja', main: true, run: nextMission } : { text: 'Pomiń zadanie', run: nextMission }, end],
  }, passed ? 1 : missions.progress, passed ? 'Udało się. Możesz jeszcze poćwiczyć.' : '', true);
}

function play() {
  passed = false;
  // Po samouczku scena wraca do porządku.
  if (mode === 'missions') stage.reset();
  setMode('play');
}

function button(text: string, className: string, run: () => void): HTMLButtonElement {
  const b = Object.assign(document.createElement('button'), { type: 'button', textContent: text, className });
  b.addEventListener('click', run);
  return b;
}

function showProfile(message = '') {
  const p = profiles.active;
  $('profile-state').textContent = p ? `Używam: ${profileName(p)}. Gesty rozpoznane przez ${share(p.accuracy.after)} czasu skanu.` : 'Używam ustawień domyślnych, bez skanu dłoni.';
  $('profile-naming').hidden = $('profile-save').hidden = !p;
  $<HTMLInputElement>('profile-name').value = p?.name ?? '';
  $<HTMLInputElement>('profile-name').placeholder = p ? profileName(p) : '';
  const pick = (name: string, value: Profile | null) => {
    const b = button(name, 'pick', () => { void useProfile(value); showProfile(); });
    b.setAttribute('aria-pressed', String(value === p));
    return b;
  };
  const row = (...parts: HTMLElement[]) => { const li = document.createElement('li'); li.append(...parts); return li; };
  $('profile-list').replaceChildren(
    ...profiles.items.map((x) => row(pick(profileName(x), x), button('Usuń', '', async () => {
      if (!confirm(`Usunąć dopasowanie „${profileName(x)}”? Nie da się tego cofnąć.`)) return;
      const failed = await profiles.remove(x).then(() => '', () => 'Nie udało się zapisać listy.');
      if (!profiles.active) void useProfile(null);
      showProfile(failed);
    }))),
    row(pick('Ustawienia domyślne', null)),
  );
  $('profile-message').textContent = message;
}
$('profile-name').addEventListener('change', async (e) => {
  if (!profiles.active) return;
  const failed = await profiles.rename(profiles.active, (e.target as HTMLInputElement).value).then(() => 'Nazwa zapisana.', () => 'Nie udało się zapisać nazwy.');
  showProfile(failed);
});
$('profile-toggle').addEventListener('click', () => { showProfile(); profileDialog.showModal(); });
$('profile-close').addEventListener('click', () => profileDialog.close());
$('profile-scan').addEventListener('click', () => { profileDialog.close(); startScan(); });
$('profile-missions').addEventListener('click', () => { profileDialog.close(); startMissions(); });
$('profile-save').addEventListener('click', () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(profiles.active, null, 2)], { type: 'application/json' }));
  a.download = 'profil-gestow.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
$<HTMLInputElement>('profile-file').addEventListener('change', async (e) => {
  const input = e.target as HTMLInputElement;
  const file = input.files?.[0];
  input.value = '';
  if (!file) return;
  const p = parseProfile(await file.text().then(JSON.parse).catch(() => null));
  if (!p) { $('profile-message').textContent = 'To nie jest plik profilu gestów.'; return; }
  await useProfile(p);
  showProfile('Profil wczytany.');
});

// --- kamera, start i pauza ---

/** `then` mówi, co ma się zacząć, gdy kamera i rozpoznawanie będą gotowe. */
async function start(then: () => void) {
  const buttons = $('choices').querySelectorAll('button');
  const status = $('status');
  buttons.forEach((b) => { b.disabled = true; });
  try {
    status.textContent = 'Czekam na zgodę na kamerę…';
    await openCamera(video);
    stage.setVideo(video);
    status.textContent = 'Wczytuję rozpoznawanie dłoni (ok. 20 MB za pierwszym razem)…';
    tracker ??= await HandTracker.create({ assets: localAssets, tuning: gestures.tuning });
    lastHandAt = performance.now();
    $('intro').hidden = true;
    then();
  } catch (err) {
    status.textContent = cameraProblem(err);
    buttons.forEach((b) => { b.disabled = false; });
  }
}

/** Ekran startowy: czyje gesty wczytać. Ostatnio używane są pierwsze; bez żadnych zostaje samo włączenie kamery. */
async function showChoices() {
  await profiles.open();
  const with_ = (p: Profile | null) => () => { void useProfile(p); void start(play); };
  const { items, active } = profiles;
  if (!items.length) { $('choices').replaceChildren(button('Włącz kamerę', 'main', () => void start(welcome))); return; }
  const sorted = [...items].sort((a, b) => Number(b === active) - Number(a === active));
  $('choices').replaceChildren(
    ...sorted.map((p, i) => button(profileName(p), i ? '' : 'main', with_(p))),
    button('Nowy skan rąk', '', () => void start(welcome)),
    button('Bez dopasowania', '', with_(null)),
  );
  $('choices-title').hidden = false;
}
void showChoices();

/** Pełna pauza: gasi kamerę, rozpoznawanie i rysowanie. Scena zostaje, jak była. */
function pause() {
  if (!tracker || !running) return;
  running = false;
  closeCamera(video);
  tracker.clear();
  gestures.clear();
  recorder.stop();
  if (mode === 'scan' && scan.view?.phase !== 'done') welcome();
  $('paused-status').textContent = 'Kamera jest wyłączona.';
  $('paused').hidden = false;
  $('resume').focus();
}

async function resume() {
  const button = $<HTMLButtonElement>('resume');
  if (running || button.disabled) return;
  button.disabled = true;
  try {
    await openCamera(video);
    running = true;
    $('paused').hidden = true;
    last = lastHandAt = performance.now();
    requestAnimationFrame(tick);
  } catch (e) {
    video.srcObject = null;
    $('paused-status').textContent = cameraProblem(e);
  } finally {
    button.disabled = false;
  }
}
$('pause').addEventListener('click', pause);
$('resume').addEventListener('click', resume);
$('recorder-toggle').addEventListener('click', () => setMode(mode === 'recorder' ? 'play' : 'recorder'));
$('recorder-close').addEventListener('click', () => { setMode('play'); $('recorder-toggle').focus(); });

// --- klawisze i upuszczanie plików ---

legend.innerHTML = SPACE_GESTURES.map((g) => `<li data-gesture="${g.id}"><b>${g.how}</b> ${g.does}</li>`).join('')
  + '<li class="keys">H lista gestów · spacja pauza · ↓ ↑ poziomy · C całość · N nowy obiekt · R od nowa · K okno · G nagrywarka · D pomiary</li>';

addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || !tracker || profileDialog.open || e.target instanceof HTMLInputElement) return;
  const guided = running && (mode === 'welcome' || mode === 'scan' || mode === 'missions');
  // Przytrzymana spacja nie może ani przeskoczyć przez podgląd, ani kliknąć przycisku z fokusem.
  if (e.code === 'Space') e.preventDefault();
  if (e.repeat) return;
  if (guided) {
    // Prowadzenie słucha tylko swoich klawiszy; pauza jest wtedy pod przyciskiem.
    if (e.code === 'Space') guide.main();
    else if (e.key === 'Escape' && mode === 'scan' && scan.taking) scan.back();
    else if (e.key.toLowerCase() === 'p' && mode === 'scan') scan.again(performance.now());
    if (mode !== 'missions' || e.code === 'Space') return;
  }
  if (e.code === 'Space') {
    if (running) pause(); else void resume();
    return;
  }
  if (!running) return;
  const keys: Record<string, () => void> = {
    k: () => { framed = !framed; },
    h: () => legend.classList.toggle('full'),
    g: () => { if (mode === 'play' || mode === 'recorder') setMode(mode === 'recorder' ? 'play' : 'recorder'); },
    n: () => stage.spawn().pos.set(0, 0, 1.5),
    c: () => stage.home(),
    r: () => stage.reset(),
    d: () => { stats.hidden = !stats.hidden; },
    arrowdown: () => { if (stage.at) stage.dive(stage.at.item); },
    arrowup: () => stage.rise(),
  };
  keys[e.key.toLowerCase()]?.();
});

addEventListener('dragover', (e) => e.preventDefault());
addEventListener('drop', async (e) => {
  e.preventDefault();
  const file = e.dataTransfer?.files[0];
  if (!running || !file) return;
  try {
    if (!/\.glb$/i.test(file.name)) throw new Error('obsługuję tylko pliki .glb');
    stage.dive(await stage.addModel(file));
  } catch (err) {
    flash(`Nie wczytałem „${file.name}”: ${err instanceof Error ? err.message : err}`);
  }
});

// --- pętla ---

let shownTime = 0;
/** Skan: kamera i szkielet dłoni, bez obiektów. Przy podglądzie samo nagranie. Zwraca, czy widać kamerę. */
function drawScan(hands: Hand[], rect: Rect, dt: number): boolean {
  overlay.begin();
  const v = scan.view;
  if (!v || !('step' in v)) return true;
  const both = v.step.hands === 2 || v.step.id === 'loose';
  const bones = (pts: P3[], strong: boolean) => {
    overlay.ctx.globalAlpha = strong ? 1 : 0.3;
    overlay.bones(pts, '#ffb02e', (i) => (i > 0 && i % 4 === 0 ? 6 : 3));
    overlay.ctx.globalAlpha = 1;
  };
  const x = rect.x + rect.w / 2, size = Math.max(28, overlay.w * 0.034);
  if (v.phase === 'review') {
    const end = v.frames.at(-1)?.t ?? 0;
    shownTime = shownTime >= end ? 0 : shownTime + dt * 1000;
    const f = v.frames.filter((q) => q.t <= shownTime).at(-1) ?? v.frames[0];
    for (const h of f?.hands ?? []) bones(h.img.map(([px, py, z]) => ({ x: rect.x + (1 - px) * rect.w, y: rect.y + py * rect.h, z: z * rect.w })), both || h.id === f.main);
    overlay.text('Twoje nagranie', x, rect.y + size * 1.6, size, '#f4efe4', 'center');
    return false;
  }
  shownTime = 0;
  for (const h of hands) overlay.cutout(h, video, rect);
  for (const h of hands) bones(h.pts, both || h.id === scan.main.id);
  if (v.phase === 'ready' && hands.length >= v.step.hands) overlay.text(String(Math.ceil(v.left)), rect.x + size * 2.6, rect.y + size * 5, size * 5, '#f4efe4', 'center');
  if (v.phase === 'record') overlay.text(`Nagrywam: ${Math.ceil(v.left)}`, x, rect.y + size * 1.6, size, '#ffb02e', 'center');
  return true;
}

/** Nagrywarka: kamera albo odtwarzane nagranie, zawsze z odległościami. */
function drawRecorder(hands: Hand[], rect: Rect, now: number, dt: number) {
  const aspect = (video.videoWidth || 16) / (video.videoHeight || 9);
  recorder.recorder.update(hands, tracker!.frame, aspect, now);
  const played = recorder.frame(dt);
  const live: Frame = { t: 0, main: recorder.recorder.main, hands: hands.map((h) => ({ id: h.id, ...h.raw })) };
  const shown = played?.frame ?? live;
  overlay.measure(played ? null : video, rect, shown.hands.map((h) => ({
    pts: h.img.map(([x, y, z]) => ({ x: rect.x + (1 - x) * rect.w, y: rect.y + y * rect.h, z: z * rect.w })),
    main: recorder.lesson.hands === 2 || h.id === shown.main,
    gaps: tipGaps(h.img, played?.aspect ?? aspect),
  })));
  recorder.render(now, live, aspect, played?.frame ?? null);
  return !played;
}

let placeShown = '';
/** Gdzie jesteśmy: nazwa poziomu, jego numer i jedno zdanie opisu. */
function showPlace() {
  const at = mode === 'play' ? stage.at : null;
  const l = at?.item.levels[at.level - 1];
  const key = at ? `${at.item.name}|${at.level}|${l?.name}|${l?.note}` : '';
  if (key === placeShown) return;
  placeShown = key;
  $('place').hidden = !at;
  legend.classList.toggle('quiet', !!at);
  if (!at) return;
  $('place-name').textContent = l?.name ?? at.item.name;
  $('place-level').textContent = at.item.levels.length > 1 ? `${at.item.name}, poziom ${at.level} z ${at.item.levels.length}` : '';
  $('place-note').textContent = l?.note ?? at.item.note;
}

let wasIdle = true;
function tick(now: number) {
  if (!running) return;
  // Bez dłoni w kadrze wystarczy połowa klatek; komputer odpoczywa, a gest i tak zostanie zauważony od razu.
  const idle = now - lastHandAt > 3000;
  if (idle && !resized && now - last < 28) { requestAnimationFrame(tick); return; }
  const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
  fps += (1000 / Math.max(1, now - last) - fps) * 0.05;
  if (!idle && !wasIdle) stage.keepUp(now - last);
  wasIdle = idle;
  if (resized) fit();
  last = now;
  const rect = videoRect();
  const hands = tracker?.update(video, rect, now) ?? [];
  if (hands.length) lastHandAt = now;
  const playing = tracker && (mode === 'play' || mode === 'missions');
  const fb = playing ? gestures.update(hands, now, dt) : nothing();

  let camera = tracker !== null;
  if (mode === 'recorder') camera = drawRecorder(hands, rect, now, dt);
  else if (mode === 'scan') {
    scan.update(hands, tracker!.frame, video.videoWidth / video.videoHeight, now);
    camera = drawScan(hands, rect, dt);
    showScan();
  } else overlay.draw(stage, video, rect, hands, fb);
  if (mode === 'missions') showMissions(fb);

  stage.show(mode !== 'recorder' && mode !== 'scan', camera);
  stage.setVideoRect(rect, framed || mode === 'recorder' || mode === 'scan');
  stage.render(now, dt);

  for (const li of legend.querySelectorAll<HTMLElement>('[data-gesture]')) li.classList.toggle('on', [...fb.active].some((id) => id === li.dataset.gesture));
  showPlace();
  if (now > flashUntil) hint.textContent = playing && now - lastHandAt > 2500 ? 'Pokaż dłoń do kamery' : '';
  if (!stats.hidden) {
    stats.textContent = `${fps.toFixed(0)} kl./s · gęstość ${stage.pixelRatio.toFixed(2)} · dłonie ${tracker?.cost.toFixed(1) ?? '–'} ms · `
      + hands.map((h) => `${h.pose} ${h.shape?.gaps.map((g) => g.toFixed(2)).join('/')}`).join(' | ');
  }
  // Uchwyt dla testów w przeglądarce.
  if (import.meta.env.DEV) Object.assign(window, { __gesty: { stage, hands, fb, fps, mode, scan, missions, tuning: gestures.tuning } });
  requestAnimationFrame(tick);
}
addEventListener('resize', resize);
resize();
requestAnimationFrame(tick);
