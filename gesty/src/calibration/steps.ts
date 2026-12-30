import type { Frame } from '../core/frames';
import type { Drawing, Motion } from '../ui/drawings';

/**
 * Skan dłoni: osiem krótkich ćwiczeń. Każde ma jedną rzecz do zrobienia i wiadomo z góry,
 * co powinno zostać rozpoznane, więc z nagrania da się policzyć, jak dobre są progi.
 */
export type StepId = 'loose' | 'pinch' | 'grab' | 'bunch' | 'fist' | 'point' | 'stop' | 'scale';

export interface ScanStep {
  id: StepId;
  title: string;
  text: string;
  drawing: Drawing[];
  /** Ruch, który rysunek pokazuje, żeby nie trzeba go było odczytywać z opisu. */
  motion?: Motion;
  hands: 1 | 2;
  seconds: number;
}

export const SCAN_STEPS: ScanStep[] = [
  { id: 'loose', title: 'Luźne ręce', hands: 1, seconds: 7, drawing: ['loose', 'loose'], motion: 'sway', text: 'Ruszaj rękami swobodnie, jak podczas rozmowy. Niczego nie łap.' },
  { id: 'pinch', title: 'Szczypnięcie', hands: 1, seconds: 6, drawing: ['pinch'], motion: 'turn', text: 'Zetknij kciuk z palcem wskazującym i tak trzymaj. Powoli obracaj dłoń w lewo i w prawo.' },
  { id: 'grab', title: 'Łap i puszczaj', hands: 1, seconds: 8, drawing: ['pinch'], motion: 'grab', text: 'Szczypnij i puść, i tak w kółko, w swoim zwykłym tempie.' },
  { id: 'bunch', title: 'Dziubek', hands: 1, seconds: 6, drawing: ['bunch'], motion: 'turn', text: 'Złącz czubki wszystkich palców i tak trzymaj. Powoli obracaj dłoń w lewo i w prawo.' },
  { id: 'fist', title: 'Pięść', hands: 1, seconds: 5, drawing: ['fist'], text: 'Zaciśnij pięść i trzymaj.' },
  { id: 'point', title: 'Wskazanie', hands: 1, seconds: 5, drawing: ['point'], motion: 'sway', text: 'Wyprostuj palec wskazujący i wodź nim powoli po ekranie.' },
  { id: 'stop', title: 'Stop', hands: 2, seconds: 5, drawing: ['stop', 'stop'], text: 'Pokaż kamerze obie dłonie, płasko, z palcami razem. Trzymaj.' },
  { id: 'scale', title: 'Dwa szczypnięcia', hands: 2, seconds: 7, drawing: ['pinch', 'pinch'], motion: 'apart', text: 'Szczypnij obiema rękami. Rozsuwaj je i zsuwaj, jakbyś powiększał zdjęcie.' },
];

/** Nagrany skan: klatki każdego ćwiczenia. Brak ćwiczenia oznacza, że zostało pominięte. */
export interface Scan { aspect: number; steps: Partial<Record<StepId, Frame[]>> }
