import { copyTuning, DEFAULT_TUNING, type Tuning } from '../core/tuning';

/**
 * Progi, z którymi „Świat 3D” rozpoznaje gesty, zanim ktoś dopasuje je do siebie: wynik skanu dłoni właściciela
 * z 30 grudnia 2026, na jego życzenie. Same liczby, bez nagrań. Od ustawień fabrycznych różni się tylko chwyt:
 * łapie dopiero przy wyraźnym zamknięciu palców. Próg puszczenia (`open`) zostaje fabryczny: ten ze skanu (0,122) zrywał dziubek
 * co chwilę (na nagraniu trzymał 57% czasu zamiast 95%). Własny profil zapisany w przeglądarce ma pierwszeństwo.
 */
export const WORLD_TUNING: Tuning = {
  ...copyTuning(DEFAULT_TUNING),
  grip: {
    ...DEFAULT_TUNING.grip,
    drop: 0.238, closed: 0.216, closedMean: 0.18,
    touch: 0.266, touchMean: 0.208, touchMs: 181, confirmMs: 36,
    lost: 0.71, turn: 0.202,
  },
};
