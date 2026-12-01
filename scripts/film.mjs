#!/usr/bin/env node
/**
 * Nagrywa scenę otwarcia jako krótki film na media społecznościowe: poziomy 1920×1080 i pionowy 1080×1920.
 *
 *   npm run dev                         # w drugim oknie – skrypt nagrywa stronę /film z serwera deweloperskiego
 *   npm run film                        # oba formaty → filmy/podrecznik-xxi-poziom.mp4 i …-pion.mp4
 *   npm run film -- pion                # tylko pionowy
 *   npm run film -- --klatki=3,7.5,14   # zamiast filmu: kadry PNG z podanych sekund (szybki podgląd)
 *   npm run film -- --tylko-social      # bez nagrywania: same wersje do serwisów z gotowych plików
 *   npm run film -- --petla             # wersja zapętlona → filmy/podrecznik-xxi-poziom-petla.mp4 i …-pion-petla.mp4
 *   npm run film -- --promo             # film o projekcie → filmy/podrecznik-xxi-promo-poziom.mp4 i …-promo-pion.mp4
 *
 * Każdy format powstaje w dwóch plikach:
 *   podrecznik-xxi-<format>.mp4         – pełna jakość (60 kl./s, bez dźwięku): do montażu i archiwum
 *   podrecznik-xxi-<format>-social.mp4  – do wrzucenia na Facebooka, X, LinkedIna: 30 kl./s, ok. 8 Mb/s
 *                                         (kilkanaście MB) i cicha ścieżka dźwięku – takie ustawienia mieszczą się
 *                                         w wymaganiach wszystkich trzech serwisów
 *
 * Wersja zapętlona (`--petla`, pliki z końcówką `-petla`) to osobny film do odtwarzania w kółko: zaczyna się
 * od gotowej sceny, a ostatnia klatka przechodzi w pierwszą bez skoku. Po nagraniu skrypt to sprawdza – robi jeszcze
 * jedną klatkę (pierwszą następnego obiegu) i porównuje ją z pierwszą klatką filmu. Opcje `--klatki`
 * i `--tylko-social` działają z `--petla` tak samo; kadr z sekundy dłuższej niż pętla pochodzi z następnego obiegu.
 *
 * Film o projekcie (`--promo`, pliki z `-promo-` w nazwie) to osobna strona, `/film/promo`: scena otwarcia, mapa
 * gotowych podręczników, dwie lekcje z prawdziwymi panelami w ruchu i adres. Nagrywa się tak samo, klatka po klatce;
 * różni się tylko kadrem (`PROMO_VIEW`). Opis: `apps/web/src/film/README.md`. Opcje `--klatki` i `--tylko-social`
 * działają z `--promo` tak samo.
 *
 * Opcje: --url=http://localhost:5273  --out=filmy  --crf=15 (mniej = lepsza jakość i większy plik)
 *        --rysunki=dna,neuron,atom (inne rysunki nad książką niż ustawione w filmie – do prób)
 *
 * Jak to działa: Chrome bez okna otwiera /film?nagranie, a skrypt przesuwa film klatka po klatce
 * (`window.__film.frame()`), robi zrzut każdej klatki i podaje go prosto do ffmpeg. Czas filmu nie zależy więc
 * od szybkości sprzętu – każda klatka jest policzona dokładnie. Przebieg filmu (czasy, rysunki, obrót) ustawia się
 * w `apps/web/src/hero/HeroFilm.tsx`, a filmu o projekcie – w `apps/web/src/film/PromoFilm.tsx`.
 *
 * Wymaga: Google Chrome (inna ścieżka: zmienna CHROME) i ffmpeg. Chrome pracuje na karcie graficznej; naraz działa
 * jedna przeglądarka, a po zakończeniu (także po błędzie) skrypt po sobie sprząta.
 */
import { execFileSync, spawn, spawnSync } from "node:child_process";
import { once } from "node:events";
import { existsSync, mkdirSync, mkdtempSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const FORMATS = { poziom: [1920, 1080], pion: [1080, 1920] };
/**
 * Film o projekcie pokazuje prawdziwe panele lekcji, a te mają swoje rozmiary w pikselach CSS. Dlatego jego kadr
 * jest mniejszy (szerokość, wysokość), a zagęszczony (trzecia liczba) – jak ekran laptopa i telefonu. Na filmie
 * wychodzi z tego to samo 1920×1080 i 1080×1920, tylko panele są duże i czytelne.
 */
const PROMO_VIEW = { poziom: [1280, 720, 1.5], pion: [540, 960, 2] };

const args = process.argv.slice(2);
const opt = (name, fallback) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3) ?? fallback;
const wanted = args.filter((a) => !a.startsWith("--"));
const unknown = wanted.filter((a) => !(a in FORMATS));
if (unknown.length) {
  console.error(`Nieznany format: ${unknown.join(", ")}. Do wyboru: ${Object.keys(FORMATS).join(", ")}.`);
  process.exit(1);
}
const formats = wanted.length ? wanted : Object.keys(FORMATS);
const looped = args.includes("--petla");
const promo = args.includes("--promo");
if (promo && looped) {
  console.error("Film o projekcie nie ma wersji zapętlonej – wybierz --promo albo --petla.");
  process.exit(1);
}
/** Nazwa pliku bez rozszerzenia: podrecznik-xxi-poziom, podrecznik-xxi-pion-petla, podrecznik-xxi-promo-poziom… */
const nameOf = (format) => `podrecznik-xxi-${promo ? "promo-" : ""}${format}${looped ? "-petla" : ""}`;
/** Strona, którą nagrywamy. */
const pagePath = promo ? "/film/promo?nagranie" : `/film?nagranie${looped ? "&petla" : ""}`;
const base = opt("url", "http://localhost:5273").replace(/\/$/, "");
const outDir = resolve(opt("out", "filmy"));
const crf = opt("crf", "15");
const figures = opt("rysunki", "");
const stills = opt("klatki", "")
  .split(",")
  .map((x) => Number(x.trim().replace(",", ".")))
  .filter((x) => Number.isFinite(x) && x > 0);
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fail = (text, code = 1) => {
  console.error(text);
  process.exit(code);
};
const megabytes = (file) => `${(statSync(file).size / 1e6).toFixed(1)} MB`;

/**
 * Wersja do serwisów społecznościowych z gotowego pliku w pełnej jakości. Pełna jakość ma 60 kl./s i ok. 30 Mb/s –
 * to więcej, niż serwisy przyjmują bez kłopotów (LinkedIn: do 25–30 Mb/s, Facebook zaleca 30 kl./s). Tu zostaje co
 * druga klatka (30 kl./s), strumień jest ograniczony do ok. 8 Mb/s, a do obrazu dochodzi cicha ścieżka AAC,
 * bo część narzędzi do publikacji odrzuca pliki bez dźwięku. Cisza kończy się odrobinę przed obrazem: odtwarzacz,
 * który zapętla film, nie może czekać na dźwięk dłuższy od obrazu, bo na szwie pętli stanąłby na ułamek sekundy.
 */
function social(master) {
  const file = master.replace(/\.mp4$/, "-social.mp4");
  const seconds = Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", master], { encoding: "utf8" }));
  if (!(seconds > 1)) fail(`Nie umiem odczytać długości filmu: ${master}`);
  execFileSync(
    "ffmpeg",
    [
      "-y", "-loglevel", "error",
      "-i", master,
      "-f", "lavfi", "-i", `anullsrc=channel_layout=stereo:sample_rate=48000:duration=${(seconds - 0.1).toFixed(3)}`,
      "-map", "0:v:0", "-map", "1:a:0",
      "-vf", "fps=30",
      "-c:v", "libx264", "-preset", "slow", "-crf", "21", "-maxrate", "8M", "-bufsize", "16M",
      "-profile:v", "high", "-level:v", "4.1", "-pix_fmt", "yuv420p", "-g", "60",
      "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", "-color_range", "tv",
      "-c:a", "aac", "-b:a", "128k", "-ar", "48000",
      "-movflags", "+faststart", file,
    ],
    { stdio: ["ignore", "inherit", "inherit"] },
  );
  console.log(`  do serwisów: ${file} · ${megabytes(file)}`);
}

/**
 * Podobieństwo dwóch zrzutów (PNG) jako PSNR w decybelach: im więcej, tym bliższe sobie; Infinity = identyczne.
 * Dla orientacji: sąsiednie klatki filmu mają ok. 30–40 dB, a różnicy powyżej 50 dB oko nie widzi.
 */
function psnr(a, b) {
  const dir = mkdtempSync(join(tmpdir(), "podrecznik-film-szew-"));
  try {
    writeFileSync(join(dir, "a.png"), a);
    writeFileSync(join(dir, "b.png"), b);
    const r = spawnSync("ffmpeg", ["-hide_banner", "-i", join(dir, "a.png"), "-i", join(dir, "b.png"), "-lavfi", "psnr", "-f", "null", "-"], { encoding: "utf8" });
    const m = /average:(inf|[\d.]+)/.exec(r.stderr ?? "");
    return m ? (m[1] === "inf" ? Infinity : Number(m[1])) : NaN;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
const decibels = (x) => (x === Infinity ? "identyczne" : `${x.toFixed(1)} dB`);

const needFfmpeg = () => {
  try {
    execFileSync("ffmpeg", ["-version"], { stdio: "ignore" });
  } catch {
    fail("Do złożenia filmu potrzebny jest ffmpeg (np. `brew install ffmpeg`).");
  }
};

// same wersje do serwisów, z plików nagranych wcześniej – bez przeglądarki i bez serwera
if (args.includes("--tylko-social")) {
  needFfmpeg();
  for (const format of formats) {
    const master = join(outDir, `${nameOf(format)}.mp4`);
    if (!existsSync(master)) fail(`Nie ma pliku ${master} – najpierw nagraj film: npm run film -- ${format}${looped ? " --petla" : ""}${promo ? " --promo" : ""}`);
    console.log(`${format}:`);
    social(master);
  }
  process.exit(0);
}

/* ───────────── zanim ruszymy: serwer, Chrome, ffmpeg ───────────── */

try {
  const res = await fetch(`${base}/film`);
  if (!res.ok) throw new Error(String(res.status));
} catch {
  fail(`Nie widzę portalu pod ${base}. Uruchom najpierw \`npm run dev\` (albo podaj --url=…).`);
}
if (!existsSync(CHROME)) fail(`Nie znalazłem Chrome: ${CHROME}. Podaj ścieżkę w zmiennej CHROME.`);
if (!stills.length) needFfmpeg();

/* ───────────── Chrome bez okna, na karcie graficznej ───────────── */

const profile = join(tmpdir(), "podrecznik-film-chrome");
const lock = join(tmpdir(), "podrecznik-film.lock");
// sierota po przerwanym nagraniu (ten sam profil) – najpierw sprzątamy
try {
  execFileSync("pkill", ["-9", "-f", `--user-data-dir=${profile}`], { stdio: "ignore" });
} catch {}
rmSync(lock, { recursive: true, force: true });
rmSync(profile, { recursive: true, force: true });
mkdirSync(lock);
mkdirSync(outDir, { recursive: true });

const port = 9300 + Math.floor(Math.random() * 400);
const chrome = spawn(
  CHROME,
  [
    "--headless=new",
    "--use-angle=metal",
    "--enable-gpu",
    "--ignore-gpu-blocklist",
    "--hide-scrollbars",
    "--no-first-run",
    "--no-default-browser-check",
    "--force-color-profile=srgb",
    `--user-data-dir=${profile}`,
    `--remote-debugging-port=${port}`,
    "--window-size=1920,1080",
    "about:blank",
  ],
  { stdio: "ignore" },
);
let ffmpeg = null;
const cleanup = () => {
  try {
    chrome.kill("SIGKILL");
  } catch {}
  try {
    ffmpeg?.kill("SIGKILL");
  } catch {}
  // Chrome jeszcze przez chwilę dopisuje pliki do profilu – usuwamy z ponowieniem i bez przerywania wyjścia
  for (const dir of [lock, profile]) {
    try {
      rmSync(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 120 });
    } catch {}
  }
};
process.on("exit", cleanup);
process.on("SIGINT", () => process.exit(130));
process.on("SIGTERM", () => process.exit(143));
// film o projekcie jest dłuższy i liczy sceny 3D – dostaje więcej czasu
const limit = promo ? 60 : 25;
const hard = setTimeout(() => fail(`Przekroczony limit czasu nagrania (${limit} min) – przerywam.`, 2), limit * 60 * 1000);

let target;
for (let i = 0; i < 80 && !target; i++) {
  await sleep(150);
  try {
    target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === "page");
  } catch {}
}
if (!target) fail("Chrome nie wystartował.", 3);

const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let seq = 0;
const pending = new Map();
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    pending.get(m.id)(m);
    pending.delete(m.id);
  }
});
const send = (method, params = {}) =>
  new Promise((done) => {
    const id = ++seq;
    pending.set(id, done);
    ws.send(JSON.stringify({ id, method, params }));
  });
/** Wyrażenie JS na stronie; czeka na obietnicę i zwraca wartość. */
const page = async (expression) => {
  const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (r.result?.exceptionDetails) throw new Error(`Błąd na stronie: ${JSON.stringify(r.result.exceptionDetails).slice(0, 400)}`);
  return r.result?.result?.value;
};
const shot = async () => Buffer.from((await send("Page.captureScreenshot", { format: "png", optimizeForSpeed: true })).result.data, "base64");

await send("Page.enable");

/* ───────────── nagranie ───────────── */

for (const format of formats) {
  const [width, height] = FORMATS[format];
  const [viewW, viewH, density] = promo ? PROMO_VIEW[format] : [width, height, 1];
  await send("Emulation.setDeviceMetricsOverride", { width: viewW, height: viewH, deviceScaleFactor: density, mobile: false });
  await send("Page.navigate", { url: `${base}${pagePath}${figures ? `&rysunki=${encodeURIComponent(figures)}` : ""}` });
  let ready = false;
  // film o projekcie wczytuje dwie sceny lekcji i je rozgrzewa – czekamy na niego dłużej
  for (let i = 0; i < (promo ? 900 : 300) && !ready; i++) {
    await sleep(100);
    ready = await page("Boolean(window.__film && window.__film.ready)").catch(() => false);
  }
  if (!ready) {
    const why = await page("document.querySelector('.film-off')?.textContent ?? ''").catch(() => "");
    fail(`Strona filmu nie zgłosiła gotowości (${format}). ${why || "Czy serwer działa w trybie deweloperskim?"}`, 4);
  }
  const { frames, fps, seconds } = await page("({ frames: __film.frames, fps: __film.fps, seconds: __film.seconds })");

  if (stills.length) {
    // podgląd: przesuwamy film bez zrzutów i zapisujemy tylko wybrane klatki
    const dir = join(outDir, "klatki");
    mkdirSync(dir, { recursive: true });
    let at = 0;
    for (const s of [...stills].sort((a, b) => a - b)) {
      // pętla nie ma końca: sekunda dłuższa niż okres to kadr z następnego obiegu
      const frame = Math.max(1, looped ? Math.round(s * fps) : Math.min(frames, Math.round(s * fps)));
      if (frame - at > 1) await page(`(async () => { for (let i = 0; i < ${frame - at - 1}; i++) await __film.frame(false); })()`);
      if (frame > at) await page("__film.frame()");
      at = frame;
      const file = join(dir, `${looped ? "petla-" : ""}${promo ? "promo-" : ""}${format}-${s.toFixed(2).padStart(5, "0")}s.png`);
      writeFileSync(file, await shot());
      console.log("kadr", file);
    }
    continue;
  }

  const file = join(outDir, `${nameOf(format)}.mp4`);
  console.log(`${format}${looped ? ", pętla" : ""}${promo ? ", film o projekcie" : ""}: ${width}×${height}, ${seconds} s, ${fps} kl./s (${frames} klatek) → ${file}`);
  ffmpeg = spawn(
    "ffmpeg",
    [
      "-y", "-loglevel", "error",
      "-f", "image2pipe", "-framerate", String(fps), "-c:v", "png", "-i", "-",
      // zrzuty są w sRGB; film ma mieć barwy BT.709 w zakresie telewizyjnym – tak czytają go odtwarzacze i serwisy
      "-vf", "scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p",
      "-c:v", "libx264", "-preset", "slow", "-crf", crf, "-profile:v", "high", "-level:v", "4.2",
      "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", "-color_range", "tv",
      "-movflags", "+faststart", "-an", file,
    ],
    { stdio: ["pipe", "inherit", "inherit"] },
  );
  const encoder = ffmpeg;
  let encoderDown = false;
  encoder.on("exit", () => (encoderDown = true));
  encoder.stdin.on("error", () => (encoderDown = true));

  const started = Date.now();
  let previous = null;
  let repeats = 0;
  /** Następna klatka filmu jako zrzut PNG. */
  const nextFrame = async () => {
    await page("__film.frame()");
    let png = await shot();
    // dwie klatki nigdy nie są identyczne (cząstki migoczą, a film o projekcie ma w rogu znacznik klatki);
    // taki sam zrzut znaczy, że ekran nie zdążył się odświeżyć
    for (let again = 0; again < 4 && previous && png.equals(previous); again++) {
      repeats++;
      await page("new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))");
      png = await shot();
    }
    previous = png;
    return png;
  };
  const opening = [];
  for (let i = 0; i < frames; i++) {
    if (encoderDown) fail("ffmpeg zakończył pracę przed końcem nagrania.", 5);
    const png = await nextFrame();
    if (looped && i < 2) opening.push(png);
    if (!encoder.stdin.write(png)) await once(encoder.stdin, "drain");
    if ((i + 1) % 120 === 0 || i + 1 === frames) {
      const perFrame = (Date.now() - started) / (i + 1);
      console.log(`  ${String(i + 1).padStart(4)}/${frames} klatek · ${perFrame.toFixed(0)} ms/klatkę`);
    }
  }
  encoder.stdin.end();
  const [code] = await once(encoder, "exit");
  ffmpeg = null;
  if (code !== 0) fail(`ffmpeg zakończył się błędem (${code}).`, 5);
  console.log(`  pełna jakość: ${megabytes(file)}${repeats ? ` · powtórzonych zrzutów: ${repeats}` : ""}`);
  if (looped) {
    // Szew pętli: klatka po ostatniej ma być pierwszą klatką filmu. Dla porównania – o ile różnią się dwie
    // pierwsze klatki (zwykły ruch w scenie); szew jest dobry, gdy różnica na nim jest wyraźnie mniejsza.
    const seam = psnr(opening[0], await nextFrame());
    const motion = psnr(opening[0], opening[1]);
    const good = seam >= 45 && seam >= motion + 6;
    console.log(`  szew pętli: klatka po ostatniej a pierwsza – ${decibels(seam)} (dwie sąsiednie klatki: ${decibels(motion)})${good ? "" : "  ← UWAGA: pętla się nie domyka"}`);
    if (!good) process.exitCode = 6;
  }
  social(file);
}

clearTimeout(hard);
ws.close();
process.exit(process.exitCode ?? 0);
