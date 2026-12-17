import { SvgStage, useScene, useSceneValue } from "../kit";
import { kwas } from "./geometria-czasteczek";
import { ModelCzasteczki } from "./ModelCzasteczki";

const kwasy = [
  ["metanowy", "mrówkowy", "H"],
  ["etanowy", "octowy", "CH₃"],
  ["propanowy", "propionowy", "CH₃–CH₂"],
  ["butanowy", "masłowy", "CH₃–CH₂–CH₂"],
].map(([nazwa, zwyczajowa, reszta], i) => ({ nazwa, zwyczajowa, reszta, model: kwas(i + 1) }));

export default function KwasySzereg() {
  const { setValue } = useScene();
  const n = useSceneValue("wegle", 2);
  const plaski = useSceneValue<string>("widok", "model") === "wzor";
  const pokaz = useSceneValue("numeracja", false);
  const { model, nazwa, zwyczajowa, reszta } = kwasy[n - 1]!;
  return (
    <SvgStage viewBox="0 0 560 444" textAnchor="middle" fill="#f6f8ff" role="group"
      aria-label={`Kwas ${nazwa}, ${reszta}–COOH. W grupie karboksylowej jeden atom węgla, poza nią ${n - 1}.`}>
      <text x={280} y={47} fontSize={29} fontWeight={720}>Kwas {nazwa}
        <tspan fill="#b7bfd7" fontWeight={450}> ({zwyczajowa})</tspan>
      </text>
      <ModelCzasteczki model={model} typ="kwas" kadr={[0, 0.7, 0]} plaski={plaski} pokaz={pokaz}
        wybierz={() => setValue("numeracja", !pokaz)} />
      <path d="M44 334 H516" stroke="#42445c" />
      <text x="280" y="375" fontSize="32" fontWeight="650">
        <tspan fill={pokaz && n > 1 ? "#5ae9fd" : "#f6f8ff"}>{reszta}</tspan>
        <tspan fill="#969eb9">–</tspan><tspan fill="#c6ff3d">COOH</tspan>
      </text>
      <text x="280" y="415" fontSize="24" fill="#d2d9ef">
        {pokaz ? `Atomy węgla  ·  ${n - 1} + 1 = ${n}` : "Dotknij C, aby włączyć numerację"}
      </text>
    </SvgStage>
  );
}
