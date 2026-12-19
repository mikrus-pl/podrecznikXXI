/** Padanie prostopadłe, długości w nm. Przy sin θ = 1 promień nie trafia na równoległy ekran. */
export function siatkaDyfrakcyjna(rysyNaMm: number, lambda: number) {
  const iloczyn = rysyNaMm * lambda;
  const rzad = Math.ceil(1e6 / iloczyn) - 1;
  return { rzad, kat: (n: number) => Math.asin(n * iloczyn / 1e6) };
}

/** Energia nierelatywistycznego elektronu w eV, długość fali w pm. */
export function falaElektronu(energia: number) {
  return 6.62607015e-34 * 1e12 / Math.sqrt(2 * 9.10938e-31 * energia * 1.602176634e-19);
}

/** Przybliżenia szkolnego modelu Bohra, bez odrzutu. */
export function energiaPoziomu(n: number) {
  if (!Number.isInteger(n) || n < 1) throw new RangeError("Poziom energii musi mieć dodatni numer całkowity.");
  return -13.6 / n ** 2;
}

export function emisja(n: number, koniec: number) {
  if (n <= koniec) throw new RangeError("Emisja wymaga przejścia na niższy poziom.");
  const energia = energiaPoziomu(n) - energiaPoziomu(koniec);
  return { energia, lambda: 1239.842 / energia };
}

/** Porównanie widm Bλ na jednostkę długości fali z ciałem o temperaturze 3000 K. */
export const temperaturaOdniesienia = 3000;
const stalaWienaNmK = 2.897772e6;
const argumentMaksimum = 4.96511423; // dodatni pierwiastek 5(1 − exp(−x)) = x

export function widmoPlancka(temperatura: number) {
  if (!(temperatura > 0 && Number.isFinite(temperatura))) throw new RangeError("Temperatura musi być dodatnia.");
  const stosunek = temperatura / temperaturaOdniesienia;
  const szczyt = stalaWienaNmK / temperatura;
  const wysokosc = stosunek ** 5;
  const moc = stosunek ** 4;

  // Wspólna jednostka dla wszystkich krzywych: maksimum Bλ przy 3000 K.
  function gestosc(lambdaNm: number) {
    if (lambdaNm === 0) return 0;
    const q = szczyt / lambdaNm;
    return wysokosc * q ** 5 * Math.expm1(argumentMaksimum) / Math.expm1(argumentMaksimum * q);
  }
  return { szczyt, wysokosc, moc, gestosc };
}
