import { useId, type ReactNode } from "react";

type Barwy = readonly [string, string, string];

// Jedna definicja farby na serię obiektów. Nawet przy dwóch otwartych
// egzemplarzach tej samej sceny odwołania pozostają lokalne.
export function Material({
  barwy,
  rodzaj,
  children,
}: {
  barwy: Barwy;
  rodzaj: "kula" | "walec" | "pion";
  children: (farba: string) => ReactNode;
}) {
  const id = useId();
  const kula = rodzaj === "kula";
  const kolory = barwy.map((barwa, i) => <stop key={i} offset={i / 2} stopColor={barwa} />);
  return (
    <>
      <defs>
        {kula ? (
          <radialGradient id={id} cx=".35" cy=".29" r=".74">
            {kolory}
          </radialGradient>
        ) : (
          <linearGradient id={id} x2={rodzaj === "walec" ? 1 : 0} y2={rodzaj === "pion" ? 1 : 0}>
            {kolory}
          </linearGradient>
        )}
      </defs>
      {children("url(#" + id + ")")}
    </>
  );
}
