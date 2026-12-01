import "./wiedza-o-spoleczenstwie.css";

/* środek półkola sali i promienie rzędów miejsc; liczba miejsc rośnie z promieniem */
const CX = 24;
const CY = 36;
const RZEDY = [
  { r: 10.5, n: 4 },
  { r: 15.5, n: 7 },
  { r: 20, n: 9 },
];
const MIEJSCA = RZEDY.flatMap(({ r, n }) =>
  Array.from({ length: n }, (_, i) => {
    const a = Math.PI - (i * Math.PI) / (n - 1);
    return { x: CX + r * Math.cos(a), y: CY - r * Math.sin(a) };
  }),
);

/** Wiedza o społeczeństwie: sala obrad w półkolu z mównicą – miejsca po kolei „zabierają głos”. */
export default function WiedzaOSpoleczenstwie() {
  return (
    <>
      {MIEJSCA.map(({ x, y }, i) => (
        <circle
          key={i}
          className="si-fill si-wiedza-o-spoleczenstwie-miejsce"
          cx={x.toFixed(2)}
          cy={y.toFixed(2)}
          r="1.6"
          // fala od lewej do prawej: opóźnienie rośnie z położeniem w poziomie
          style={{ animationDelay: `${(((x - 4) / 40) * 2.4).toFixed(2)}s` }}
        />
      ))}
      <path d="M19.5 31.5h9" />
      <path className="si-fill" d="M20.6 31.5h6.8l-.9 7h-5z" />
    </>
  );
}
