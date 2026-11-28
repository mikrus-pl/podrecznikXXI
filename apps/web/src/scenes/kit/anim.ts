import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useScene } from "./context";

/**
 * Zegar animacji sceny (sekundy). Staje, gdy użytkownik ma włączone ograniczenie ruchu
 * (prefers-reduced-motion). Czytaj `clock.current` w useFrame – hook trzeba wywołać przed własnym useFrame.
 */
export function useSceneClock(speed = 1) {
  const scene = useScene();
  const t = useRef(0);
  useFrame((_, dt) => {
    t.current += Math.min(dt, 0.05) * speed * scene.motion;
  });
  return t;
}

