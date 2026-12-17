import { Component, lazy, Suspense, type ComponentType, type ReactNode } from "react";
import "./task-figure.css";

export interface FigureSpec {
  model: string;
  alt: string;
}

export interface FigureProps {
  answered: boolean;
}

// Osobny moduł dla każdego rysunku. Import rozpoczyna się dopiero w otwartym zadaniu lub rozwiązaniu.
const files = import.meta.glob<{ default: ComponentType<FigureProps> }>("../../scenes/*/*.figure.tsx");
const figures = new Map(Object.entries(files).map(([file, load]) => [
  file.slice("../../scenes/".length, -".figure.tsx".length), lazy(load),
]));

class FigureBoundary extends Component<{ children: ReactNode }, { error: boolean }> {
  override state = { error: false };
  static getDerivedStateFromError() { return { error: true }; }
  override render() {
    if (this.state.error) return <p role="alert">Nie udało się wyświetlić rysunku do zadania. Odśwież stronę.</p>;
    return this.props.children;
  }
}

export function TaskFigure({ spec, answered }: { spec: FigureSpec; answered: boolean }) {
  const Illustration = figures.get(spec.model);
  if (!Illustration) return <p role="alert">Nieznany rysunek do zadania „{spec.model}”.</p>;
  return (
    <figure className="task-figure" aria-label={spec.alt}>
      <FigureBoundary key={spec.model}>
        <Suspense fallback={<span role="status">Wczytuję rysunek…</span>}>
          <Illustration answered={answered} />
        </Suspense>
      </FigureBoundary>
    </figure>
  );
}
