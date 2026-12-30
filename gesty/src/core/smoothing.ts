export interface P3 { x: number; y: number; z: number }

/** Filtr One Euro: spokojna dłoń nie drży, szybki ruch się nie spóźnia. */
export class OneEuro {
  private x?: number;
  private dx = 0;
  constructor(private minCutoff = 1.4, private beta = 9) {}
  push(v: number, dt: number): number {
    if (this.x === undefined) return (this.x = v);
    const a = (fc: number) => { const r = 2 * Math.PI * fc * dt; return r / (r + 1); };
    this.dx += a(1) * ((v - this.x) / dt - this.dx);
    this.x += a(this.minCutoff + this.beta * Math.abs(this.dx)) * (v - this.x);
    return this.x;
  }
}
