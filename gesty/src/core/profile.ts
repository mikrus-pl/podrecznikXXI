import { copyTuning, DEFAULT_TUNING, type Tuning } from './tuning';

/** Wynik kalibracji jednej osoby. Zawiera same progi, bez nagranych dłoni i bez obrazu. */
export interface Profile {
  version: 1;
  createdAt: string;
  /** Nazwa nadana przez osobę, na przykład imię. */
  name?: string;
  tuning: Tuning;
  /** Jaka część czasu skanu była rozpoznana dobrze: przed dopasowaniem i po nim (0–1). */
  accuracy: { before: number; after: number };
}

const KEY = 'gesty.profil';

/** Bierze z wczytanych danych tylko liczby, które mają sens; resztę uzupełnia wartościami domyślnymi. */
function merge<T>(base: T, given: unknown): T {
  if (typeof base === 'number') {
    // Kalibracja nie wychodzi poza ten zakres, więc dalsze wartości oznaczają uszkodzony plik.
    const ok = typeof given === 'number' && Number.isFinite(given) && Math.abs(given) <= Math.max(1, Math.abs(base)) * 8;
    return (ok ? given : base) as T;
  }
  if (Array.isArray(base)) return base.map((b, i) => merge(b, (given as unknown[] | undefined)?.[i])) as T;
  return Object.fromEntries(Object.entries(base as object).map(([k, b]) => [k, merge(b, (given as Record<string, unknown> | undefined)?.[k])])) as T;
}

/** Zwraca poprawny profil albo null, gdy to nie jest plik profilu. */
export function parseProfile(data: unknown): Profile | null {
  const p = data as Partial<Profile> | null;
  if (!p || typeof p !== 'object' || p.version !== 1 || typeof p.tuning !== 'object' || !p.tuning) return null;
  const share = (n: unknown) => (typeof n === 'number' && n >= 0 && n <= 1 ? n : 0);
  return {
    version: 1,
    createdAt: typeof p.createdAt === 'string' && Date.parse(p.createdAt) ? p.createdAt : new Date(0).toISOString(),
    ...(typeof p.name === 'string' && p.name ? { name: p.name.slice(0, 40) } : {}),
    tuning: merge(copyTuning(DEFAULT_TUNING), p.tuning),
    accuracy: { before: share(p.accuracy?.before), after: share(p.accuracy?.after) },
  };
}

export function loadProfile(storage: Pick<Storage, 'getItem'> = localStorage): Profile | null {
  try {
    return parseProfile(JSON.parse(storage.getItem(KEY) ?? 'null'));
  } catch {
    return null;
  }
}

export const saveProfile = (p: Profile, storage: Pick<Storage, 'setItem'> = localStorage) => storage.setItem(KEY, JSON.stringify(p));
export const clearProfile = (storage: Pick<Storage, 'removeItem'> = localStorage) => storage.removeItem(KEY);
