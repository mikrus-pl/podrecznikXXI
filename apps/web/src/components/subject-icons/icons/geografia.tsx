import "./geografia.css";

/**
 * Geografia: szkolny globus na podstawce, oś pochylona. Ziemia się obraca – łuki południków wędrują od prawego brzegu
 * kuli do lewego (scaleX = cos kąta obrotu), a gdy któryś dojdzie do krawędzi, zza prawego brzegu wychodzi następny.
 */
export default function Geografia() {
  return (
    <>
      <g transform="rotate(-20 24 21)">
        <circle className="si-soft" cx="24" cy="21" r="13" />
        <path className="si-dim" d="M12.8 14.5h22.4M12.8 27.5h22.4" />
        {[1, 2, 3, 4].map((i) => (
          <path key={i} className={`si-dim si-geografia-poludnik si-geografia-p${i}`} d="M24 8A13 13 0 0 1 24 34" />
        ))}
        <path d="M11 21h26" />
        <circle cx="24" cy="21" r="13" />
        {/* kabłąk: od bieguna północnego prawą stroną aż pod kulę, gdzie łączy się z nóżką */}
        <path d="M24 4.5A16.5 16.5 0 1 1 18.36 36.5" />
        <circle className="si-fill" cx="24" cy="4.5" r="1.8" />
        <circle className="si-fill" cx="24" cy="37.5" r="1.8" />
      </g>
      <path d="M24 37.5V43M17 43h14" />
    </>
  );
}
