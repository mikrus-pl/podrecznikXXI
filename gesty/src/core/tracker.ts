import { HandLandmarker, type HandLandmarkerResult } from '@mediapipe/tasks-vision';
import { CDN_ASSETS, type Assets } from './assets';
import { HandReader, type Pose, type Shape } from './recognize';
import { OneEuro, type P3 } from './smoothing';
import { DEFAULT_TUNING, type Tuning } from './tuning';

/** Dłoń zgubiona na krócej niż tyle ms zachowuje swój chwyt. */
const GRACE = 160;

export interface Hand {
  id: number;
  /** 21 punktów w pikselach sceny, już w odbiciu lustrzanym. */
  pts: P3[];
  pose: Pose;
  poseSince: number;
  shape: Shape | null;
  /** Długość dłoni w pikselach; rośnie, gdy ręka zbliża się do kamery. */
  size: number;
  seenAt: number;
  bornAt: number;
  /** Punkty prosto z modelu: ułamki obrazu i metry, bez wygładzania i odbicia. */
  raw: { side: string; score: number; img: number[][]; world: number[][] };
}

export interface Rect { x: number; y: number; w: number; h: number }

interface Track extends Hand {
  norm: P3[];
  filters: OneEuro[];
  sizeFilter: OneEuro;
  reader: HandReader;
}

export class HandTracker {
  private tracks: Track[] = [];
  private nextId = 1;
  private lastVideoTime = -1;
  private lastAt = 0;
  /** Numer klatki kamery. */
  frame = 0;
  /** Średni czas rozpoznawania jednej klatki (ms). */
  cost = 0;

  /** `create` wczytuje model; konstruktor przyjmuje go z zewnątrz, na przykład w testach. */
  constructor(private landmarker: Pick<HandLandmarker, 'detectForVideo'>, private current: Tuning = DEFAULT_TUNING) {}

  get tuning(): Tuning { return this.current; }
  /** Zmiana progów działa od następnej klatki; trwające chwyty są puszczane. */
  set tuning(t: Tuning) {
    this.current = t;
    this.clear();
  }

  static async create({ assets = CDN_ASSETS, tuning = DEFAULT_TUNING }: { assets?: Assets; tuning?: Tuning } = {}): Promise<HandTracker> {
    const { wasmLoaderPath, wasmBinaryPath, model } = assets;
    const make = (delegate: 'GPU' | 'CPU') =>
      HandLandmarker.createFromOptions(
        { wasmLoaderPath, wasmBinaryPath },
        {
          baseOptions: { modelAssetPath: model, delegate },
          runningMode: 'VIDEO',
          numHands: 2,
          minHandDetectionConfidence: 0.5,
          minHandPresenceConfidence: 0.5,
          minTrackingConfidence: 0.5,
        },
      );
    return new HandTracker(await make('GPU').catch(() => make('CPU')), tuning);
  }

  /** Zapomina wszystkie dłonie, na przykład przy pauzie. */
  clear() {
    this.tracks = [];
    this.lastVideoTime = -1;
  }

  update(video: HTMLVideoElement, rect: Rect, now: number): Hand[] {
    if (video.readyState >= 2 && video.currentTime !== this.lastVideoTime) {
      this.lastVideoTime = video.currentTime;
      const t0 = performance.now();
      const result = this.landmarker.detectForVideo(video, now);
      this.cost += (performance.now() - t0 - this.cost) * 0.05;
      this.ingest(result, video.videoWidth / video.videoHeight, now);
    }
    this.tracks = this.tracks.filter((t) => now - t.seenAt < GRACE);
    for (const t of this.tracks) {
      t.pts = t.norm.map((p) => ({
        x: rect.x + (1 - p.x) * rect.w,
        y: rect.y + p.y * rect.h,
        z: p.z * rect.w,
      }));
    }
    return this.tracks;
  }

  private ingest(result: HandLandmarkerResult, aspect: number, now: number) {
    this.frame++;
    const dt = Math.min(0.1, Math.max(0.008, (now - this.lastAt) / 1000));
    this.lastAt = now;
    const palmOf = (lm: P3[]) => Math.hypot((lm[0].x - lm[9].x) * aspect, lm[0].y - lm[9].y);
    const apart = (p: P3, q: P3) => Math.hypot((p.x - q.x) * aspect, p.y - q.y);
    // Model potrafi zgłosić tę samą dłoń dwa razy.
    const found = result.landmarks
      .map((lm, i) => ({ lm, i }))
      .filter(({ lm }, k, list) => !list.slice(0, k).some((o) => apart(o.lm[9], lm[9]) < palmOf(lm) * 0.4));
    // Najpierw najbliższe pary: chwyt nie może przeskoczyć na dłoń po drugiej stronie ekranu.
    const pairs = found
      .flatMap((f) => this.tracks.map((t) => ({ f, t, d: apart(t.norm[9], f.lm[9]) })))
      .filter((p) => p.d < Math.max(0.12, palmOf(p.f.lm) * 1.3))
      .sort((p, q) => p.d - q.d);
    const match = new Map<number, Track>();
    const used = new Set<Track>();
    for (const { f, t } of pairs) if (!match.has(f.i) && !used.has(t)) { match.set(f.i, t); used.add(t); }
    found.forEach(({ lm, i }) => {
      const t = match.get(i) ?? this.spawn(now);
      t.norm = lm.map((p, k) => ({
        x: t.filters[k * 3].push(p.x, dt),
        y: t.filters[k * 3 + 1].push(p.y, dt),
        z: t.filters[k * 3 + 2].push(p.z, dt),
      }));
      const px = lm.map((p) => ({ x: p.x * aspect, y: p.y, z: p.z * aspect }));
      // Długość i szerokość śródręcza: obrót dłoni skraca jedno albo drugie, rzadko oba.
      const d3 = (a: number, b: number) => Math.hypot(px[a].x - px[b].x, px[a].y - px[b].y, px[a].z - px[b].z);
      t.size = t.sizeFilter.push(Math.max(d3(0, 9), d3(5, 17) * 1.35), dt);
      t.seenAt = now;
      const side = result.handedness[i]?.[0];
      t.raw = {
        side: side?.categoryName ?? '', score: side?.score ?? 0,
        img: lm.map((p) => [p.x, p.y, p.z]), world: result.worldLandmarks[i].map((p) => [p.x, p.y, p.z]),
      };
      // Rozpoznawanie dostaje surowe punkty: te same, które zapisuje nagrywarka.
      t.pose = t.reader.push(t.raw.img, t.raw.world, aspect, now);
      t.poseSince = t.reader.since;
      t.shape = t.reader.shape;
    });
  }

  private spawn(now: number): Track {
    const t: Track = {
      id: this.nextId++,
      pts: [], norm: [], pose: 'none', poseSince: 0, size: 0, seenAt: now, bornAt: now, raw: { side: '', score: 0, img: [], world: [] },
      shape: null,
      filters: Array.from({ length: 63 }, () => new OneEuro()),
      sizeFilter: new OneEuro(0.8, 2),
      reader: new HandReader(this.current),
    };
    this.tracks.push(t);
    return t;
  }
}
