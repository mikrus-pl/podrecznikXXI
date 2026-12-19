
import { useEffect, useState } from "react";
import { shadowAt } from "./models";
import { Gauge, number } from "./tools";

const colors = ["var(--cyan)", "#ffcf78", "var(--pink)"];
const mean = Array.from({length:180}, (_,i) => shadowAt(i).width).reduce((sum,v) => sum+v,0)/180;
const X = (x: number) => 201 + x * 35;
const Y = (y: number) => 112 + y * 35;

export function Shadow() {
  const [angle, setAngle] = useState(35);
  const [start, play] = useState<number | null>(null);
  useEffect(() => {
    if (start === null) return;
    const origin = performance.now();
    let frame: number;
    function pause() { if (document.hidden) play(null); }
    const advance = (now: number) => {
      const next = Math.min(180, start + Math.floor(Math.max(0,now - origin) / 50));
      setAngle(next);
      if (next === 180) play(null);
      else frame = requestAnimationFrame(advance);
    };
    frame = requestAnimationFrame(advance);
    document.addEventListener("visibilitychange", pause);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", pause);
    };
  }, [start]);

  const { points, sides, left, right, width } = shadowAt(angle);
  const sorted = sides.map((s,i) => ({...s,i})).sort((a,b) => a.length - b.length);
  const change = (v: number) => { play(null); setAngle(v); };
  return <div className="tensor-stack">
    <div className="tensor-split">
      <svg className="tensor-svg" role="img" viewBox="0 0 406 342"
        aria-label={`Cienie boków ${sides.map(s => s.name + " " + number(s.length)).join(", ")}. Cały cień ${number(width)}.`}>
        {points.map(({x,y},i) => <line key={i} x1={X(x)} y1={Y(y)} x2={X(x)} y2={318}
          stroke="var(--dim)" strokeDasharray="4 5"/>)}
        {sides.map(({start:a,end:b,name,length},i) => {
          const row = 231 + 26*i;
          return <g key={name} strokeLinecap="round">
            <line x1={X(a.x)} y1={Y(a.y)} x2={X(b.x)} y2={Y(b.y)} stroke={colors[i]} strokeWidth={4}/>
            <text x={21} y={row+5} fill={colors[i]}>{name}</text>
            <line x1={X(a.x)} x2={X(b.x)} y1={row} y2={row} stroke={colors[i]} strokeWidth={6}/>
            <circle cx={X(a.x)} cy={row} r={3} fill={colors[i]}/>
            <text x={372} y={row+5} fill={colors[i]}>{number(length)}</text>
          </g>;
        })}
        {points.map(({x,y},i) => <g key={i}>
          <circle cx={X(x)} cy={Y(y)} r={6} stroke="var(--bg-2)" strokeWidth={2}/>
          <text x={X(x*1.21)} y={Y(y*1.21)+5}>{"ABC"[i]}</text>
        </g>)}
        <text x={24} y={324} fill="var(--lime)">Cień</text>
        <line x1={X(left)} y1={319} x2={X(right)} y2={319} stroke="var(--lime)" strokeWidth={7} strokeLinecap="round"/>
        <text x={372} y={324} fill="var(--lime)">{number(width)}</text>
      </svg>
      <div className="tensor-stack">
        <span className="tensor-kicker">Cienie boków · c(AB), c(BC), c(CA)</span>
        <div className="tensor-eq" style={{fontSize:18}}>
          {sorted.map(({name,i},j) => <span key={name}>{[""," + "," = "][j]}<span style={{color:colors[i]}}>c({name})</span></span>)}
        </div>
        <p className="tensor-note">{sorted[0]!.length < 1e-8 ? "Jeden bok rzuca cień długości zero. Dwa pozostałe pokrywają się." :
          "Najdłuższy rzut zajmuje całą szerokość. Dwa krótsze dzielą ją między siebie."} Licząc wszystkie trzy, mierzysz cały cień dwa razy.</p>
        <Gauge label="Obrót trójkąta" min={0} max={180} value={angle} change={change} display={angle+"°"}/>
        <div className="tensor-actions">
          <button onClick={() => play(start === null ? (angle === 180 ? 0 : angle) : null)}>{start === null ? "Obróć do 180°" : "Pauza"}</button>
          <button onClick={() => change(0)}>Bok pionowo</button>
        </div>
      </div>
    </div>
    <p className="tensor-caption">Długości na rysunku są zaokrąglone. Średnia ze 180 pomiarów co 1° wynosi około {number(mean,3)}. Po podzieleniu przez średni cień odcinka jednostkowego, czyli 2/π, dostajemy w przybliżeniu 6.</p>
  </div>;
}
