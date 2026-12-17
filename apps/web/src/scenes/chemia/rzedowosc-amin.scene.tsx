import { SvgStage, useScene, useSceneValue } from "../kit";
import { amina, AMINY } from "./geometria-czasteczek";
import { ModelCzasteczki } from "./ModelCzasteczki";

// Obroty wokół osi X, Y oraz Z w radianach. Dla rozgałęzionej aminy
// odchylamy szkielet w trzech osiach, by było widać wiązanie N–C.
const kadry: [number, number, number][] = [
  [0, 0, 0], [0, 0.4, 0], [-0.15, 0.1, 0], [0, 0, 0], [0.048, 0.557, -1.072],
];
const modele = AMINY.map((a, i) => ({ ...a, model: amina(i) }));
const klasy = ["amoniak", "amina I-rzędowa", "amina II-rzędowa", "amina III-rzędowa"];

export default function RzedowoscAmin() {
  const { setValue } = useScene();
  const i = useSceneValue("zwiazek", 1);
  const pokaz = useSceneValue("sasiedzi", false);
  const { model, wzor, nazwa, przyN } = modele[i]!;
  const podpis = pokaz ? `N–C × ${przyN}  ·  ${klasy[przyN]}` : "Dotknij N, aby sprawdzić swój wynik";
  return (
    <SvgStage viewBox="0 0 560 444" textAnchor="middle" fill="#f6f8ff" role="group"
      aria-label={`${nazwa}. ${wzor}. ${podpis}`}>
      <text x="280" y="48" fontSize="30" fontWeight="700">{nazwa}</text>
      <ModelCzasteczki typ="amina" model={model} kadr={kadry[i]!} pokaz={pokaz} wybierz={() => setValue("sasiedzi", !pokaz)} />
      <path d="M44 334 H516" stroke="#42445c" />
      <text x="280" y="376" fontSize="33" fontWeight="650" fill="#5ae9fd">{wzor}</text>
      <text x="280" y="415" fontSize={pokaz ? 26 : 24} fill={pokaz ? "#c6ff3d" : "#d2d9ef"}>{podpis}</text>
    </SvgStage>
  );
}
