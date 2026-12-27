// Równanie Hilla, n ≈ 2,7 dla HbA (https://www.ncbi.nlm.nih.gov/books/NBK54103/).
// 32 mmHg to ilustracyjny wzrost P50, nie pomiar u pacjenta ani model zmian pH.
export const p50 = { zwykle: 26.6, przesuniete: 32 } as const;

export function wysycenie(cisnienie: number, polowa: number) {
  const tlen = cisnienie ** 2.7;
  return 100 * tlen / (tlen + polowa ** 2.7);
}

export function bilansTlenu(cisnienie: number, przesuniecie: boolean) {
  const wPlucach = Math.round(wysycenie(100, p50.zwykle));
  const pozostalo = Math.round(wysycenie(cisnienie, przesuniecie ? p50.przesuniete : p50.zwykle));
  return { wPlucach, pozostalo, oddane: wPlucach - pozostalo };
}
