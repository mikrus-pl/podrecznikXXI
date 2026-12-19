/** Dwie jednakowe masy punktowe na lekkim pręcie, bez tarcia w osi. Jednostki SI. */
export function wirnik(r: number, m: number, momentPedu: number) {
  const I = 2 * m * r ** 2;
  const omega = momentPedu / I;
  return { I, omega, energia: I * omega ** 2 / 2 };
}

/** Energia kinetyczna na jednostkę masy na dole równi o wysokości h. */
export function toczenie(h: number, wspolczynnik: number) {
  const energia = 9.81 * h;
  const postepowa = energia / (1 + wspolczynnik);
  return { v: Math.sqrt(2 * postepowa), postepowa, obrotowa: energia - postepowa };
}

/** Jednoatomowy gaz doskonały. Objętości w litrach, ciśnienie w kPa, energie w J. */
export function przemiana(V: number, wykladnik: number) {
  const p0 = 200, V0 = 2;
  const p = p0 * (V0 / V) ** wykladnik;
  const roznica = p * V - p0 * V0;
  const pracaGazu = wykladnik === 1 ? p0 * V0 * Math.log(V / V0) : roznica / (1 - wykladnik);
  const deltaU = wykladnik === 1 ? 0 : 1.5 * roznica;
  return { p, pracaGazu, deltaU, cieplo: deltaU + pracaGazu };
}

/** Skośny bok cyklu (1,1) → (1,3) → (3,1) → (1,1) w jednostkach V₀ i p₀. */
export function bokCyklu(x: number) {
  const p = 4 - x;
  const praca = (x - 1) * (3 + p) / 2;
  const cieplo = 1.5 * (p * x - 3) + praca;
  return { p, cieplo, pochodnaCiepla: 10 - 4 * x };
}
