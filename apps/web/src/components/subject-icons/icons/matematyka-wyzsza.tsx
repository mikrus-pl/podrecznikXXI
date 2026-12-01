import "./matematyka-wyzsza.css";

/**
 * Matematyka wyższa: pole pod krzywą i suma całkowa – pięć prostokątów (wysokość z wartości w środku przedziału)
 * kolejno wyrasta od osi x i układa się w schodki pod krzywą.
 */
const OS_X = 40;
const f = (x: number) => {
  const u = (x - 8) / 34;
  return 35 - 8 * u - 18 * u * u;
};

const KRZYWA = (() => {
  const pkt: string[] = [];
  for (let x = 9; x <= 41; x += 1) pkt.push(`${x} ${f(x).toFixed(2)}`);
  return `M${pkt.join("L")}`;
})();

const PROSTOKATY = [10.5, 16.5, 22.5, 28.5, 34.5].map((x) => ({ x, y: f(x + 2.5) }));

export default function MatematykaWyzsza() {
  return (
    <>
      {PROSTOKATY.map((p, i) => (
        <g key={p.x} className={`si-mw-slupek si-mw-${i + 1}`}>
          <rect className="si-soft" x={p.x} y={p.y} width="5" height={OS_X - p.y} />
          <path className="si-dim" d={`M${p.x + 0.6} ${p.y.toFixed(2)}h3.8`} />
        </g>
      ))}
      <path className="si-dim" d="M8 6v34h34" />
      <path d={KRZYWA} />
      <circle className="si-fill" cx="41" cy={f(41)} r="2.2" />
    </>
  );
}
