import "./historia-muzyki.css";

/** Historia muzyki: antyczna lira – ramiona z poprzeczką, cztery struny i pudło; struny drgają kolejno jak trącone palcem. */
export default function HistoriaMuzyki() {
  return (
    <>
      <path d="M15.5 32C9 28 8 19 12 13c1.5-2.3 1-4-1-5M32.5 32C39 28 40 19 36 13c-1.5-2.3-1-4 1-5" />
      <path d="M11.5 14.5h25" />
      <path className="si-thin si-historia-muzyki-s0" d="M18 14.5V33" />
      <path className="si-thin si-historia-muzyki-s1" d="M22 14.5V33" />
      <path className="si-thin si-historia-muzyki-s2" d="M26 14.5V33" />
      <path className="si-thin si-historia-muzyki-s3" d="M30 14.5V33" />
      <path className="si-fill" d="M14.5 32c0 5 4.2 8 9.5 8s9.5-3 9.5-8z" />
    </>
  );
}
