/** Włączanie i gaszenie kamery oraz komunikaty zrozumiałe dla użytkownika. */
export async function openCamera(video: HTMLVideoElement): Promise<void> {
  video.srcObject ??= await navigator.mediaDevices.getUserMedia({
    video: { width: { ideal: 1280 }, height: { ideal: 720 }, frameRate: { ideal: 60 }, facingMode: 'user' },
    audio: false,
  });
  await video.play();
}

export function closeCamera(video: HTMLVideoElement) {
  for (const t of (video.srcObject as MediaStream | null)?.getTracks() ?? []) t.stop();
  video.srcObject = null;
}

export function cameraProblem(e: unknown): string {
  const name = e instanceof DOMException ? e.name : '';
  if (name === 'NotAllowedError') return 'Przeglądarka nie ma zgody na kamerę. Włącz ją w ustawieniach tej strony i spróbuj ponownie.';
  if (name === 'NotFoundError') return 'Nie widzę żadnej kamery. Podłącz ją i spróbuj ponownie.';
  if (name === 'NotReadableError') return 'Kamera jest zajęta przez inną aplikację. Zamknij ją i spróbuj ponownie.';
  return `Nie udało się uruchomić: ${e instanceof Error ? e.message : String(e)}`;
}
