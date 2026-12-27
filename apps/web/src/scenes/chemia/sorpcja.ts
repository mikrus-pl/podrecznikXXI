export type Jon = "potas" | "azotan";
export type Probka = "piasek" | "prochnica";

// Cztery umowne drogi przepływu. Liczba miejsc wymiany w każdej z nich.
// Miejsca są zajęte przez inne kationy, których model nie śledzi.
export const miejsca = {
  piasek: [0, 1, 0, 0],
  prochnica: [1, 2, 1, 2],
} as const;

export function przeplyw(probka: Probka, jon: Jon, procent: number) {
  const jony = miejsca[probka].flatMap((pojemnosc, tor) =>
    [0, 1].map(kolejka => {
      const start = 107 - kolejka * 41;
      const koniec = 396 - kolejka * 41;
      const cel = 191 + kolejka * 79;
      const droga = start + (koniec - start) * procent / 100;
      const wymiana = jon === "potas" && kolejka < pojemnosc;
      const zwiazany = wymiana && droga >= cel;
      const y = zwiazany ? cel : droga;
      // Jon zbliża się do powierzchni tuż przed zatrzymaniem. Pozostałe płyną dalej.
      const zblizenie = wymiana ? Math.min(1, Math.max(0, (droga - cel + 37) / 37)) : 0;
      const x = 49 + tor * 55 - 26 * zblizenie;
      return { x, y, zwiazany, wOdplywie: y >= 340 };
    })
  );
  const zostalo = jony.filter(j => j.zwiazany).length;
  const odplynelo = jony.filter(j => j.wOdplywie).length;
  return { jony, zostalo, odplynelo, wDrodze: jony.length - zostalo - odplynelo };
}
