import { Przeplyw } from "../kit/Przeplyw";
import { Material } from "../kit/Material";
import { plansza, model, szereg, tekst, krzywa, prostokat, mieta, blekit, zloto } from "../kit/Plansza";

export default model(
  0,
  100,
  (procent) => {
    const szczelina = procent ? 15 + procent * 0.52 : 0;
    return plansza(
      "Otwarcie szparki · " + procent + "%",
      procent === 0 ? "Droga przez szparkę zamknięta" : "Wnika CO₂ · ucieka para wodna",
      <>
        <Material rodzaj="pion" barwy={["#145245", "#103b37", "#102635"]}>
          {(lisc) => prostokat(26, 184, 468, 113, lisc, 16)}
        </Material>
        <Material rodzaj="kula" barwy={["#4eaf87", "#216954", "#103932"]}>
          {(komorka) =>
            szereg(2, (i) => (
              <g transform={`translate(260 180) scale(${i ? 1 : -1} 1)`}>
                {prostokat(145, -9, 89, 18, "#318870", 4, mieta)}
                {krzywa(
                  `M151 -15Q182 1 151 22Q${szczelina} ${79 + procent * 0.19} ${szczelina} 0Q${szczelina} ${-76 - procent * 0.19} 151 -15Z`,
                  mieta,
                  3,
                  komorka,
                )}
                {szereg(4, (j) => (
                  <ellipse
                    cx={szczelina + (143 - szczelina) * (0.25 + 0.21 * j)}
                    cy={j % 2 ? 17 : -10}
                    rx="8"
                    ry="5"
                    fill="#abe87c"
                    stroke="#255a44"
                    strokeWidth="2"
                  />
                ))}
              </g>
            ))
          }
        </Material>
        {tekst(260, 280, "wnętrze liścia", mieta)}
        {tekst(137, 90, "para wodna", blekit)}
        {tekst(386, 90, "CO₂", zloto)}
        {procent > 0 && (
          <>
            <Przeplyw x={260 - szczelina / 2} od={237} doY={106} kolor={blekit} grubosc={2 + procent * 0.07} />
            <Przeplyw x={260 + szczelina / 2} od={106} doY={237} kolor={zloto} grubosc={2 + procent * 0.07} />
          </>
        )}
      </>,
    );
  },
  5,
);
