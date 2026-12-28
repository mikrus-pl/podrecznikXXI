import "./oslonka-wirusa.css";
import { plansza, model, szereg, kolo, linia, krzywa, tekst, blekit, zloto, fiolet } from "../kit/Plansza";
import { Material } from "../kit/Material";

// Ten sam przebieg nici w każdym przekroju pozwala rozpoznać ją pod kolejnymi warstwami.
function Genom() {
  const nic = "M-35 17C-59 -5 -28 -51 -13 -34S-47 8 -13 14S42 -23 20 -35S-9 -6 15 0S50 24 25 36S-23 36 -7 19";

  return (
    <>
      {krzywa(nic, "#ffc65230", 10)}
      {krzywa(nic, "#d48731", 4)}
      <path d={nic} stroke={zloto} strokeWidth="5" strokeDasharray=".2 6" strokeLinecap="round" fill="none" />
      <path
        d={nic}
        transform="translate(-.6 -.8)"
        stroke="#fff9cd"
        strokeWidth="2"
        strokeDasharray=".2 6"
        strokeLinecap="round"
        fill="none"
      />
    </>
  );
}

function Wirion({ kapsyd, oslonka }: { kapsyd: boolean; oslonka: boolean }) {
  return (
    <>
      {oslonka && (
        <>
          {kolo(0, 0, 104, "#163b50", blekit, 3)}
          {kolo(0, 0, 96, "#142137", "#4495b5", 3)}
          {szereg(96, (i) => (
            <g transform={`rotate(${3.75 * i})`}>
              {kolo(0, -100, 2, blekit)}
              {i % 6 === 0 && (
                <>
                  {linia(0, -105, 0, -117, blekit, 4)}
                  {krzywa("M-6 -121L0 -115L6 -121", blekit, 5)}
                </>
              )}
            </g>
          ))}
        </>
      )}
      {kapsyd && (
        <Material rodzaj="kula" barwy={["#d7caff", "#9477e7", "#433179"]}>
          {(bialko) => (
            <>
              {kolo(0, 0, 82, "#201b3e")}
              {szereg(12, (i) => (
                <g transform={`rotate(${30 * i})`}>
                  <g className="wirion-bialko">
                    <path
                      d="M-21 -81L0 -91L21 -81L15 -59L0 -52L-15 -59Z"
                      fill={bialko}
                      stroke={fiolet}
                      strokeWidth="1.5"
                    />
                    {szereg(6, (j) => (
                      <g transform={`rotate(${60 * j} 0 -72)`}>{kolo(0, -83, 2.2, "#ede8ff")}</g>
                    ))}
                  </g>
                </g>
              ))}
            </>
          )}
        </Material>
      )}
      <Genom />
    </>
  );
}

export default model(0, 2, (etap) => {
  return plansza(
    etap === 2 ? "Dwa typy wirionów" : "Od środka cząstki",
    ["Genom", "Genom + kapsyd", "W obu przypadkach jest kapsyd"][etap]!,
    <>
      {etap < 2 ? (
        <g transform="translate(260 180) scale(1.3)" className="wirion-skladanie">
          <Wirion kapsyd={etap === 1} oslonka={false} />
        </g>
      ) : (
        szereg(2, (i) => (
          <g transform={`translate(${136 + 248 * i} 167)`}>
            <g transform="scale(.86)">
              <Wirion kapsyd oslonka={i === 1} />
            </g>
            {tekst(0, 137, i ? "z osłonką" : "bez osłonki", i ? blekit : fiolet)}
          </g>
        ))
      )}
    </>,
    "Złota nić oznacza materiał genetyczny." +
      (etap ? " Fioletowe białka tworzą kapsyd." : "") +
      (etap === 2 ? " Po prawej zewnętrzna błękitna osłonka." : ""),
  );
});
