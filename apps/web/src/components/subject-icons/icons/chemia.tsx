import "./chemia.css";

/** Chemia: kolba stożkowa z cieczą – bąbelki kolejno odrywają się od dna, wędrują do lustra cieczy i gasną. */
export default function Chemia() {
  return (
    <>
      <path className="si-soft" d="M14 29L9.4 37.5a3 3 0 0 0 2.6 4.5h24a3 3 0 0 0 2.6-4.5L34 29z" />
      <path d="M14 29h20" />
      <path d="M20 7v11L9.4 37.5a3 3 0 0 0 2.6 4.5h24a3 3 0 0 0 2.6-4.5L28 18V7M17.5 7h13" />
      <circle className="si-fill si-chemia-b1" cx="19" cy="38.5" r="1.8" />
      <circle className="si-fill si-chemia-b2" cx="24.5" cy="36" r="1.3" />
      <circle className="si-fill si-chemia-b3" cx="29" cy="39" r="1.5" />
    </>
  );
}
