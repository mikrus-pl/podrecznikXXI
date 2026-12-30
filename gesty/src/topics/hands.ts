import { type Feedback, SpaceGestures } from '../adapters/space';
import { cameraProblem, closeCamera, openCamera } from '../core/camera';
import { loadProfile } from '../core/profile';
import { type Hand, HandTracker, type Rect } from '../core/tracker';
import type { Tuning } from '../core/tuning';
import type { Item } from '../playground/world';
import { HandPainter } from '../ui/hands';
import { localAssets } from '../../vite-assets';
import { WORLD_TUNING } from './tuning';
import type { TopicView } from './view';

/**
 * Sterowanie tematem dłońmi. Ten plik (a z nim ok. 20 MB rozpoznawania dłoni) ładuje się dopiero, gdy ktoś sam
 * włączy kamerę. Obraz z kamery nie opuszcza urządzenia i nigdzie nie jest zapisywany.
 */
export interface Hands { stop: () => void }

export async function openHands(view: TopicView, video: HTMLVideoElement, status: (text: string) => void): Promise<Hands> {
  try {
    status('Czekam na zgodę na kamerę…');
    await openCamera(video);
    status('Wczytuję rozpoznawanie dłoni (za pierwszym razem ok. 20 MB)…');
    const tuning = loadProfile()?.tuning ?? WORLD_TUNING;
    const tracker = await HandTracker.create({ assets: localAssets, tuning });
    return run(view, video, tracker, tuning);
  } catch (e) {
    closeCamera(video);
    throw new Error(cameraProblem(e));
  }
}

function run(view: TopicView, video: HTMLVideoElement, tracker: HandTracker, tuning: Tuning): Hands {
  const stage = view.stage, canvas = document.createElement('canvas');
  canvas.className = 'topic-hands';
  canvas.setAttribute('aria-hidden', 'true');
  view.canvas.after(canvas);
  const painter = new HandPainter(canvas), gestures = new SpaceGestures<Item>(stage);
  gestures.tuning = tuning;
  stage.setVideo(video);
  let seen = 0;
  const rect = (): Rect => {
    // Obraz z kamery wypełnia cały widok, przycięty tak, żeby zachować proporcje.
    const aspect = (video.videoWidth || 16) / (video.videoHeight || 9), wide = stage.width / stage.height > aspect;
    const w = wide ? stage.width : stage.height * aspect, h = w / aspect;
    return { x: (stage.width - w) / 2, y: (stage.height - h) / 2, w, h };
  };
  view.before = (now, dt) => {
    if (painter.w !== stage.width || painter.h !== stage.height) painter.resize(stage.width, stage.height);
    const r = rect();
    stage.setVideoRect(r, false);
    const hands: Hand[] = tracker.update(video, r, now) ?? [];
    if (hands.length) seen = now;
    const fb: Feedback<Item> = gestures.update(hands, now, dt);
    painter.begin();
    for (const h of hands) painter.cutout(h, video, r);
    for (const h of hands) painter.skeleton(h, fb.hands.get(h.id));
    view.root.toggleAttribute('data-nohands', now - seen > 2500);
  };
  return {
    stop() {
      view.before = null;
      gestures.clear();
      tracker.clear();
      stage.finger = null;
      stage.backdrop.uOn.value = 0;
      closeCamera(video);
      canvas.remove();
      view.root.removeAttribute('data-nohands');
    },
  };
}
