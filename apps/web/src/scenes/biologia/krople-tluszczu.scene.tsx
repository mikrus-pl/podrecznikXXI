import { Kropla } from "../kit/Kropla";
import { Material } from "../kit/Material";
import { plansza, model, szereg, prostokat, tekst, zloto, szary, tlo } from "../kit/Plansza";

export default model(0, 2, (rundy) => {
  const n = 8 ** rundy,
    promien = 48 / 2 ** rundy,
    kolumny = [1, 4, 8][rundy]!,
    odstep = 212 / kolumny;
  const naPasek = 4 ** rundy,
    paski = n / naPasek;
  return plansza(
    "Liczba kropli · " + n,
    "Łączna powierzchnia · " + paski + " × początkowa",
    <>
      {tekst(134, 82, "krople", szary)}
      {tekst(379, 82, "powierzchnia", zloto)}
      <Material rodzaj="kula" barwy={["#ffdc76", "#ef982d", "#8d421a"]}>
        {(farba) =>
          szereg(n, (i) => (
            <Kropla
              x={134 + ((i % kolumny) - (kolumny - 1) / 2) * odstep}
              y={201 + (Math.floor(i / kolumny) - (n / kolumny - 1) / 2) * odstep}
              r={promien}
              farba={farba}
            />
          ))
        }
      </Material>
      {szereg(n, (i) =>
        prostokat(
          268 + ((i % naPasek) * 224) / naPasek,
          115 + Math.floor(i / naPasek) * 46,
          224 / naPasek,
          32,
          zloto,
          2,
          tlo,
        ),
      )}
    </>,
    "Jeden fragment paska odpowiada powierzchni jednej kropli.",
  );
});
