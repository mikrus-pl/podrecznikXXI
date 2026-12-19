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
export function emisja(n: number, koniec: number) {
  const energia = 13.6 * (1 / koniec ** 2 - 1 / n ** 2);
  return { energia, lambda: 1239.842 / energia };
}
