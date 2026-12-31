/**
 * Modele „Świata 3D” leżą w `gesty/src/topics/` (czysty three.js, bez Reacta). Vite bierze je przez alias
 * z `vite.config.ts`, a tu są tylko te typy, których portal używa.
 */
declare module "swiat-3d" {
  export interface Topic {
    id: string;
    title: string;
    question: string;
  }
  export const TOPICS: Topic[];
  export type Control = "hands" | "pointer";
  export class TopicView {
    static open(
      host: HTMLElement,
      topic: Topic,
      options: {
        /** Klawisze działają od razu, bez klikania w model. */
        globalKeys?: boolean;
        /** Element portalu w lewym górnym rogu: podpisy i ściąga gestów go omijają. */
        corner?: HTMLElement | null;
        /** Czy pokazać przycisk „Steruj dłońmi” (kamera). Na telefonie: nie. */
        hands: boolean;
        /** Czym zacząć; `ask` pyta przy otwarciu modelu. */
        control: Control | "ask";
        onControl: (control: Control) => void;
        /** Najwyższa jakość, od której widok zaczyna dobieranie do szybkości urządzenia. */
        quality?: "low" | "medium" | "high";
        /** Miejsce, w którym otworzyć temat, np. planeta w Układzie Słonecznym. */
        place?: string;
        /** Ramka w lekcji: sam model z pokazem, bez przycisków i paska miejsc; strona dalej się przewija. */
        embed?: boolean;
      },
    ): Promise<TopicView>;
    /** Puszcza pokaz miejsca, w którym jesteśmy. */
    startShow(): void;
    dispose(): void;
  }
}
