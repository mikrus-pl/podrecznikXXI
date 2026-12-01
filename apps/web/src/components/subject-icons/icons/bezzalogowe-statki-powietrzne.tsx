import "./bezzalogowe-statki-powietrzne.css";

/** Bezzałogowe statki powietrzne: dron czterowirnikowy od przodu – unosi się w miejscu, śmigła wirują. */
export default function BezzalogoweStatkiPowietrzne() {
  return (
    <g className="si-bezzalogowe-statki-powietrzne-dron">
      <path d="M18 22.5h-8v-5M30 22.5h8v-5" />
      <rect className="si-soft" x="18" y="19" width="12" height="8" rx="3" />
      <rect x="18" y="19" width="12" height="8" rx="3" />
      <path d="M20 27l-4 7M28 27l4 7M13 34h6M29 34h6" />
      <circle cx="24" cy="30.5" r="2" />
      <ellipse className="si-fill si-bezzalogowe-statki-powietrzne-smiglo" cx="10" cy="16" rx="5.5" ry="1.6" style={{ transformOrigin: "10px 16px" }} />
      <ellipse
        className="si-fill si-bezzalogowe-statki-powietrzne-smiglo"
        cx="38"
        cy="16"
        rx="5.5"
        ry="1.6"
        style={{ transformOrigin: "38px 16px", animationDelay: "-0.3s" }}
      />
    </g>
  );
}
