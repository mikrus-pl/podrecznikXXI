const e = 1.602176634e-19;
const masaElektronu = 9.10938e-31;

/** Elektron w środku szczeliny. U > 0 oznacza dodatnią górną okładkę, dodatnie y w górę. */
export function wiazka(U: number, v: number) {
  const a = e * U / (.02 * masaElektronu);
  const czasDoPlyty = a === 0 ? Infinity : Math.sqrt(.02 / Math.abs(a));
  const uderza = czasDoPlyty <= .04 / v;
  const czas = Math.min(czasDoPlyty, .04 / v);
  return { uderza, czas, x: czas * v, y: .5 * a * czas ** 2 };
}

/** Elektron lub pozyton wlatuje w prawo, pole skierowane w głąb rysunku. */
export function tor(B: number, v: number, znak: number) {
  const promien = masaElektronu * v / (e * B);
  const okres = 2 * Math.PI * masaElektronu / (e * B);
  return { promien, okres, zwrot: Math.sign(znak) };
}

/** Dla C₀ w nF otrzymujemy nC i nJ, dla μF odpowiednio μC i μJ. */
export function kondensator(epsilon: number, zasilany: boolean, C0 = 1, U0 = 12) {
  const C = C0 * epsilon;
  const U = zasilany ? U0 : U0 / epsilon;
  return { U, Q: C * U, energia: C * U ** 2 / 2 };
}

export function zrodlo(R: number) {
  const I = 12 / (R + 2);
  return { I, U: I * R, moc: I ** 2 * R, straty: 2 * I ** 2 };
}

/** Prawy brzeg ramki mierzony od początku pasa pola w cm, prędkość 50 cm/s. */
export function pomiarRamki(x: number) {
  const bok = Math.min(x, 50) - Math.max(0, x - 30);
  const zwrot = [0, 30, 50, 80].includes(x) ? null : x < 30 ? 1 : x > 50 ? -1 : 0;
  const czasPradu = (Math.min(x, 30) + Math.max(x - 50, 0)) / 50;
  return { bok, zwrot, czasPradu, mWb: 1.6 * bok };
}
