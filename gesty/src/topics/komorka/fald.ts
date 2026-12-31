import { noise } from '../mesh';

/** Brzeg jednego fałdu w nanometrach: wzdłuż grzbietu biegnie oś X, grzbiet patrzy ku górze (+Y), a płaskie ściany stoją przy +Z i −Z. */

/** Połowa odległości między środkami obu arkuszy błony i połowa grubości błony. */
export const APART = 9.5, SKIN = 2.4;
/** Długość łuku grzbietu od szczytu do początku płaskiej ściany. */
export const ARC = (APART * Math.PI) / 2;

/** Punkt przekroju fałdu: s < 0 jeden arkusz, 0 grzbiet, s > 0 drugi. Zwraca położenie i kierunek na zewnątrz (y, z). */
export function profile(s: number): { y: number; z: number; ny: number; nz: number } {
  if (Math.abs(s) <= ARC) { const a = s / APART; return { y: Math.cos(a) * APART, z: Math.sin(a) * APART, ny: Math.cos(a), nz: Math.sin(a) }; }
  const d = Math.abs(s) - ARC, k = Math.sign(s);
  // Dalej od grzbietu arkusze trochę się rozchodzą i falują.
  return { y: -d, z: k * (APART + 1.5 * (1 - Math.exp(-d / 30))), ny: 0, nz: k };
}
export const sway = (x: number, y: number) => 7 * noise(x * 0.012, y * 0.012, 3.3) * Math.min(1, Math.max(0, -y) / 60 + 0.25);
export const crest = (x: number) => 4 * noise(x * 0.014, 7.7, 1.2) - (x * x) / 2600;
