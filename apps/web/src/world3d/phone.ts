/**
 * Czy to telefon. Na telefonach sterowania dłońmi nie ma wcale: ani przycisku, ani pytania o kamerę, ani pobierania
 * rozpoznawania dłoni. Tablety i komputery je mają, także laptop z ekranem dotykowym i wąskie okno przeglądarki.
 * Granica 600 px krótszego boku ekranu to ta sama, którą Android oddziela telefony od tabletów.
 */
export function isPhone(): boolean {
  return Boolean(window.matchMedia?.("(pointer: coarse)").matches) && Math.min(screen.width, screen.height) < 600;
}

/** Komputer: głównym wskaźnikiem jest myszka albo gładzik. Tylko tu pytamy, czym sterować; tablet ma sam przycisk. */
export function isComputer(): boolean {
  return !window.matchMedia?.("(pointer: coarse)").matches;
}

export const handsElsewhere = "Dostępne tylko na komputerze stacjonarnym, laptopie albo tablecie.";
