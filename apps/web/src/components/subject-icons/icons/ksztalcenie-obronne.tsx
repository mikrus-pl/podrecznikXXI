import "./ksztalcenie-obronne.css";

/** Kształcenie obronne: tarcza herbowa z dwoma szewronami – szewrony rozjaśniają się kolejno od dołu. */
export default function KsztalcenieObronne() {
  return (
    <>
      <path className="si-soft" d="M24 5L9 10v12c0 10 7 17 15 21z" />
      <path d="M24 5l15 5v12c0 10-7 17-15 21C16 39 9 32 9 22V10z" />
      <path className="si-fill si-ksztalcenie-obronne-dolny" d="M15 33.5l9-7 9 7V29l-9-7-9 7z" />
      <path className="si-fill si-ksztalcenie-obronne-gorny" d="M15 24.5l9-7 9 7V20l-9-7-9 7z" />
    </>
  );
}
