import "./matematyka.css";

/** Matematyka: koło pocięte na sześć równych części – jedna szósta wysuwa się i wraca (ułamek jako część całości). */
export default function Matematyka() {
  return (
    <>
      <path className="si-soft" d="M23 26h16A16 16 0 1 1 31 12.14z" />
      <path className="si-dim" d="M23 26l8 13.86M23 26l-8 13.86M23 26H7M23 26l-8-13.86" />
      <path d="M23 26h16A16 16 0 1 1 31 12.14z" />
      <path className="si-fill si-matematyka-kawalek" d="M23 26l8-13.86A16 16 0 0 1 39 26z" />
    </>
  );
}
