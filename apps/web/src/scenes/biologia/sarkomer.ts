/** Długości w µm. Model obejmuje zakres do zetknięcia się końców filamentów cienkich. */
export const aktyna = 1;
export const miozyna = 1.6;
export const rozkurcz = 2.8;

export function sarkomer(postep: number) {
  const h = (rozkurcz - 2 * aktyna) * (1 - postep / 100);
  const dlugosc = 2 * aktyna + h;
  const i = dlugosc - miozyna; // dwie połówki prążka I w jednym sarkomerze
  const nakladanie = (miozyna - h) / 2;
  return { dlugosc, i, h, nakladanie };
}
