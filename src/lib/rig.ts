import type { Shape } from "./shapes";

/** Everything that can move on a character. Hands are measured from the shoulder: out to the side, and up. */
export type Pose = {
  x: number; y: number; turn: number; lean: number; tall: number; sit: number;
  lo: number; lu: number; ro: number; ru: number;
  gx: number; gy: number; fx: number; fy: number; lidL: number; lidR: number; joy: number; wide: number;
  open: number; smile: number; lips: number;
  flx: number; fly: number; flr: number; frx: number; fry: number; frr: number;
  hat: number;
};
type Attrs = Record<string, string | number>;
type Point = [number, number];

const n = (v: number) => +v.toFixed(2);
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

const arm = (d: string) => {
  const v = d.match(/-?\d+(\.\d+)?/g)!.map(Number);
  return { s: [v[0], v[1]] as Point, a: [v[2], v[3]] as Point, b: [v[4], v[5]] as Point, h: [v[6], v[7]] as Point };
};
const arms = (c: Shape) => c.arms.map(arm).sort((p, q) => p.s[0] - q.s[0]);

export function rest(c: Shape): Pose {
  const [l, r] = arms(c);
  return {
    x: 0, y: 0, turn: 0, lean: 0, tall: 1, sit: 0,
    lo: l.s[0] - l.h[0], lu: l.s[1] - l.h[1], ro: r.h[0] - r.s[0], ru: r.s[1] - r.h[1],
    gx: 0, gy: 0.1, fx: 0, fy: 0, lidL: c.lid, lidR: c.lid, joy: 0, wide: 1,
    open: 0.05, smile: 1, lips: 1,
    flx: 0, fly: 0, flr: 0, frx: 0, fry: 0, frr: 0,
    hat: 0,
  };
}

/** Moves the hand and lets the whole arm bend along with it. */
function reach({ s, a, b, h }: ReturnType<typeof arm>, hx: number, hy: number) {
  const ox = h[0] - s[0], oy = h[1] - s[1], q = ox * ox + oy * oy;
  const re = (hx * ox + hy * oy) / q, im = (hy * ox - hx * oy) / q;
  const go = ([x, y]: Point) => `${n(s[0] + (x - s[0]) * re - (y - s[1]) * im)} ${n(s[1] + (x - s[0]) * im + (y - s[1]) * re)}`;
  return `M${s[0]} ${s[1]} C${go(a)} ${go(b)} ${go(h)}`;
}

function mouth(c: Shape, open: number, bend: number, lips: number): Record<string, Attrs> {
  const w = c.mouth.w * lips, y = c.mouth.y, line = c.mouth.w * 0.15;
  const smile = c.mouth.curve * bend * w * 0.42;
  const up = smile * (1 - Math.min(1, open) * 0.75), low = smile + open * c.mouth.w * 0.95;
  const U = n(y + up / 0.75), D = n(y + low / 0.75), a = w * 0.3, b = w * 0.09, gap = Math.max(0, low - up);
  const base = y + low - line * 0.2, s = base - gap * 0.16, h = w * 0.46;
  const th = Math.min(w * 0.36, gap * 0.55), top = n(y + up - line * 0.1);
  const box = (l: number) => `M${n(l)} ${top} h${n(w * 0.32)} v${n(th)} h${n(-w * 0.32)} Z `;
  const fang = (m: number) => `M${n(m - w * 0.12)} ${top} h${n(w * 0.24)} l${n(-w * 0.12)} ${n(th)} Z `;
  const teeth = { none: "", buck: box(-w * 0.36) + box(w * 0.04), one: box(w * 0.12), fangs: fang(-w * 0.46) + fang(w * 0.46) }[c.teeth];
  const show = gap > c.mouth.w * 0.25;
  return {
    lips: { d: `M${n(-w)} ${y} C${n(a - w)} ${U} ${n(w - a)} ${U} ${n(w)} ${y} C${n(w - b)} ${D} ${n(b - w)} ${D} ${n(-w)} ${y} Z` },
    tongue: { d: show ? `M${n(-h)} ${n(s)} Q0 ${n(s - gap * 0.63)} ${n(h)} ${n(s)} Q0 ${n(base + gap * 0.1)} ${n(-h)} ${n(s)} Z` : "M0 0" },
    teeth: { d: show && teeth ? teeth.trim() : "M0 0" },
  };
}

/** Turns a pose into the numbers the drawing needs. Used for the first render and for every frame after it. */
export function frame(c: Shape, p: Pose): Record<string, Attrs> {
  const [l, r] = arms(c);
  const hip = n(182 + p.sit), wideness = n(1 + (1 - p.tall) * 0.8), air = clamp(1 + p.y / 160, 0.45, 1);
  const out: Record<string, Attrs> = {
    shadow: { cx: n(100 + p.x), rx: n(78 * air * (1 + p.sit / 260)), ry: n(9 * air) },
    all: { transform: `translate(${n(p.x)} ${n(p.y)}) rotate(${n(p.turn)} 100 260)` },
    legL: { d: `M72 ${hip} L${n(72 + p.flx)} ${n(246 + p.fly)}` },
    legR: { d: `M128 ${hip} L${n(128 + p.frx)} ${n(246 + p.fry)}` },
    shoeL: { transform: `translate(${n(p.flx)} ${n(p.fly)}) rotate(${n(p.flr)} 72 250)` },
    shoeR: { transform: `translate(${n(p.frx)} ${n(p.fry)}) rotate(${n(p.frr)} 128 250)` },
    top: { transform: `translate(100 ${n(196 + p.sit)}) rotate(${n(p.lean)}) scale(${wideness} ${n(p.tall)}) translate(-100 -196)` },
    hat: { transform: `rotate(${n(p.hat)})` },
    armL: { d: reach(l, -p.lo, -p.lu) },
    armR: { d: reach(r, p.ro, -p.ru) },
    face: { transform: `translate(${n(100 + p.fx)} ${n(c.faceY + p.fy)}) scale(${n(c.face * (1 - Math.abs(p.fx) * 0.004))} ${c.face})` },
    ...mouth(c, clamp(p.open, 0.02, 1.4), p.smile, p.lips),
  };
  c.eyes.forEach((e, i) => {
    const lid = clamp(i ? p.lidR : p.lidL, 0, 1), shut = lid > 0.88, far = e.r * (0.92 - c.pupil), w = e.r * 0.8;
    out[`eye${i}`] = { transform: `translate(${e.x} ${e.y}) scale(${n(p.wide)}) translate(${-e.x} ${-e.y})`, opacity: shut ? 0 : 1 };
    out[`lid${i}`] = { y: n(e.y - e.r + lid * 2 * e.r), height: n(2 * e.r * (1 - lid)) };
    out[`pupil${i}`] = { cx: n(e.x + clamp(p.gx, -1, 1) * far), cy: n(e.y + clamp(p.gy, -1, 1) * far) };
    // Shut eyes hang down when asleep and curve up when laughing.
    out[`shut${i}`] = { d: `M${n(e.x - w)} ${n(e.y + e.r * 0.15)} Q${e.x} ${n(e.y + e.r * (0.7 - 1.5 * p.joy))} ${n(e.x + w)} ${n(e.y + e.r * 0.15)}`, opacity: shut ? 1 : 0 };
  });
  return out;
}

const rigs = new Set<(dt: number) => void>();
let loop = 0, last = 0;
const tick = (now: number) => {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  for (const r of rigs) r(dt);
  loop = rigs.size ? requestAnimationFrame(tick) : 0;
};
/** Runs on every frame until you call what it gives back. One loop for the whole page. */
export function onFrame(run: (dt: number) => void) {
  rigs.add(run);
  if (!loop) { last = performance.now(); loop = requestAnimationFrame(tick); }
  return () => { rigs.delete(run); };
}

const SPRING: Partial<Record<keyof Pose, [stiff: number, damp: number]>> = {
  tall: [300, 13], hat: [130, 6], gx: [420, 38], gy: [420, 38], lidL: [600, 46], lidR: [600, 46],
  open: [480, 34], smile: [300, 30], lips: [300, 30], y: [260, 20],
};

/** Moves one character. Every part is on a spring, so nothing starts or stops dead. */
export class Rig {
  now: Pose; goal: Pose;
  private speed = {} as Pose;
  private soft = new Map<keyof Pose, [number, number]>();
  private parts = new Map<string, Element>();
  private was = new Map<string, string | number>();
  private t = Math.random() * 10;
  private blink = 1 + Math.random() * 3;
  /** Added on top of the pose: shaking, breathing, talking. */
  extra?: (t: number) => Partial<Pose>;
  sleepy = false;

  constructor(svg: SVGSVGElement, private c: Shape, start: Pose) {
    this.now = { ...start }; this.goal = { ...start };
    for (const k of Object.keys(start) as (keyof Pose)[]) this.speed[k] = 0;
    for (const el of svg.querySelectorAll("[data-part]")) this.parts.set((el as SVGElement).dataset.part!, el);
  }

  /** Go to a pose. What you leave out stays. A lower stiffness is slower. */
  to(p: Partial<Pose>, stiff?: number, damp = stiff ? 2 * Math.sqrt(stiff) * 0.75 : 0) {
    for (const k of Object.keys(p) as (keyof Pose)[]) {
      this.goal[k] = p[k]!;
      if (stiff) this.soft.set(k, [stiff, damp]); else this.soft.delete(k);
    }
  }
  /** Back to normal, plus anything you add. */
  reset(p: Partial<Pose> = {}, stiff?: number) { this.to({ ...rest(this.c), ...p }, stiff); }
  hit(k: keyof Pose, speed: number) { this.speed[k] += speed; }
  jump() { this.now = { ...this.goal }; this.draw(this.now); }

  step(dt: number) {
    this.t += dt;
    this.goal.hat = -this.now.lean * 0.7 - this.speed.lean * 0.1 - this.speed.x * 0.05 - this.speed.y * 0.02;
    for (let i = 0; i < 3; i++) {
      const h = dt / 3;
      for (const k of Object.keys(this.now) as (keyof Pose)[]) {
        const [s, d] = this.soft.get(k) ?? SPRING[k] ?? [170, 17];
        this.speed[k] += ((this.goal[k] - this.now[k]) * s - this.speed[k] * d) * h;
        this.now[k] += this.speed[k] * h;
      }
    }
    const p = { ...this.now }, slow = this.sleepy ? 1.5 : 2.4;
    p.tall += Math.sin(this.t * slow) * (this.sleepy ? 0.028 : 0.012);
    p.lu += Math.sin(this.t * slow - 0.6) * 2.5; p.ru += Math.sin(this.t * slow - 0.9) * 2.5;
    const more = this.extra?.(this.t);
    if (more) for (const k of Object.keys(more) as (keyof Pose)[]) p[k] += more[k]!;
    this.blink -= dt;
    if (this.blink < 0) {
      const b = 1 - Math.abs(this.blink + 0.075) / 0.075;
      if (b < 0) this.blink = Math.random() < 0.2 ? 0.12 : 1.6 + Math.random() * 3.6;
      else { p.lidL += (1 - p.lidL) * b; p.lidR += (1 - p.lidR) * b; }
    }
    this.draw(p);
  }

  private draw(p: Pose) {
    for (const [part, attrs] of Object.entries(frame(this.c, p))) {
      const el = this.parts.get(part);
      if (el) for (const [k, v] of Object.entries(attrs)) {
        const key = part + k;
        if (this.was.get(key) === v) continue;
        this.was.set(key, v);
        el.setAttribute(k, String(v));
      }
    }
  }
}
