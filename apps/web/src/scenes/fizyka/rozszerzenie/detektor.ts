export const gestosc = (x: number, okres: number) => Math.cos(Math.PI * x / okres) ** 2;

/** Losowanie metodą odrzucania z rozkładu cos² na wycinku ekranu od −200 do 200 μm.
 * Stałe ziarno pozwala porównać próby dla tego samego rozkładu bez ponownego losowania. */
export function trafienia(okres: number, n: number) {
  let stan = 314159;
  function los() {
    stan = (Math.imul(1664525, stan) + 1013904223) >>> 0;
    return stan / 4294967296;
  }
  if (!(okres > 0 && Number.isFinite(okres))) throw new RangeError("Nieprawidłowy odstęp prążków");
  const punkty: { x: number; y: number }[] = [];
  while (punkty.length < n) {
    const x = 400 * (los() - .5);
    if (los() < gestosc(x, okres)) punkty.push({ x, y: los() });
  }
  return punkty;
}
