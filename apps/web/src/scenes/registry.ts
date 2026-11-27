import { lazy, type ComponentType, type LazyExoticComponent } from "react";

/**
 * Rejestr scen: każdy plik `scenes/<przedmiot>/<nazwa>.scene.tsx` z domyślnym eksportem komponentu
 * jest dostępny w lekcjach jako `model: <przedmiot>/<nazwa>`. Nie trzeba niczego dopisywać ręcznie.
 * Sceny (i three.js) ładują się dopiero wtedy, gdy lekcja ich używa.
 */
const modules = import.meta.glob<{ default: ComponentType }>("./*/*.scene.tsx");
const cache = new Map<string, LazyExoticComponent<ComponentType>>();

export function sceneIds(): string[] {
  return Object.keys(modules).map((p) => p.slice(2, -".scene.tsx".length));
}

export function getScene(id: string): LazyExoticComponent<ComponentType> | null {
  const loader = modules[`./${id}.scene.tsx`];
  if (!loader) return null;
  let c = cache.get(id);
  if (!c) {
    c = lazy(loader);
    cache.set(id, c);
  }
  return c;
}
