/** Każda próba zaczyna się od tej samej puli o dwóch równie częstych allelach. */
export function probki(kopie: number, ile: number, losuj: () => number) {
  return Array.from({ length: ile }, () => {
    let zlote = 0;
    for (let i = 0; i < kopie; i++) if (losuj() < 0.5) zlote++;
    return zlote;
  });
}
