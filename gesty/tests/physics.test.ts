import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as THREE from 'three';
import { CRITICAL, trace } from '../src/playground/objects/blackhole';
import backbone from '../src/playground/objects/backbone.json';
import { KINDS } from '../src/playground/objects';

test('czarna dziura: światło ginie poniżej wartości krytycznej', () => {
  let lo = 2, hi = 3.5;
  for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (trace(m, 60, 0.006).caught) lo = m; else hi = m; }
  assert.ok(Math.abs(lo - CRITICAL) < 0.002, String(lo));
});

test('czarna dziura: słabe ugięcie zgadza się ze wzorem', () => {
  const b = 50, expected = 2 / b + (15 * Math.PI) / 16 / b ** 2;
  assert.ok(Math.abs(Math.abs(trace(b, 4000, 0.004).bend) - expected) < expected * 0.005);
});

test('DNA: długości wiązań szkieletu są chemicznie poprawne', () => {
  const at = (n: keyof typeof backbone) => new THREE.Vector3(...(backbone[n] as [number, number, number]));
  const bonds: [keyof typeof backbone, keyof typeof backbone, number][] = [['P', 'OP1', 1.485], ['P', "O5'", 1.593], ["O5'", "C5'", 1.44], ["C5'", "C4'", 1.51], ["C4'", "O4'", 1.446], ["C4'", "C3'", 1.528], ["C3'", "O3'", 1.431], ["C3'", "C2'", 1.525]];
  for (const [a, b, l] of bonds) assert.ok(Math.abs(at(a).distanceTo(at(b)) - l) < 0.01, `${a}–${b}`);
});

test('każdy obiekt da się zbudować, a jego poziomy mają podpisy', () => {
  for (const k of KINDS) for (const l of k.build().levels) {
    assert.ok(l.radius > 0 && l.labels.length > 0, `${k.name}: ${l.name}`);
  }
});
