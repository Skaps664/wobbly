"use client";
import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "@phosphor-icons/react";
import { lookAt, watchPointer } from "@/lib/gaze";
import { onFrame, type Pose, type Rig } from "@/lib/rig";
import { Toy, type ToyHandle } from "./Toy";
import { art } from "@/lib/art";

const INK = "#121016";
type Who = "puddle" | "nox" | "zizi" | "sprout" | "tumble";

const WAVE: Partial<Pose> = { ro: 26, ru: 52, open: 0.6, smile: 1.2, lean: -3 };
const wave = (t: number): Partial<Pose> => ({ ro: Math.sin(t * 11) * 17, ru: Math.cos(t * 11) * 4, lean: Math.sin(t * 5.5) * 1.6 });
/** Nox sits on the edge of a letter, legs hanging over it. */
const ASLEEP: Partial<Pose> = { lidL: 1, lidR: 1, lean: 9, smile: 0.4, lips: 0.8, fy: 8 };
/** The two big ones lean in from the corners. */
const LEFT: Partial<Pose> = { turn: 9, smile: 1.2 };
const RIGHT: Partial<Pose> = { turn: -7, smile: 1.1 };

/**
 * One scene. The small ones live on the headline, the big ones lean in from the edges of the screen.
 * Tumble can't say hi quietly, and everyone else feels it.
 */
export function Hero({ text, action }: { text: React.ReactNode; action: React.ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const toys = useRef<Partial<Record<Who, ToyHandle | null>>>({});
  const hold = useRef<(on: boolean) => void>(undefined);
  const greet = useRef<() => void>(undefined);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const root = stage.current!, t = toys.current as Record<Who, ToyHandle>;
    const one = (q: string) => root.querySelector<HTMLElement & SVGElement>(q)!;
    const { puddle, nox, zizi, sprout, tumble } = Object.fromEntries(Object.entries(t).map(([k, v]) => [k, v.rig])) as Record<Who, Rig>;
    const rigs = [puddle, nox, zizi, sprout, tumble];
    const zs = [...root.querySelectorAll("[data-z]")], letters = [...root.querySelectorAll<HTMLElement>("[data-l]")];
    const walker = one("[data-walk]"), snail = one("[data-snail]"), soft = one("[data-soft]"), shell = one("[data-shell]");

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      puddle.reset(WAVE); nox.reset(ASLEEP); zizi.reset({ lo: 28, lu: 30, ro: 28, ru: 30, open: 0.5 });
      sprout.reset({ ...LEFT, gx: 0.6, gy: -0.7 }); tumble.reset({ ...RIGHT, ...WAVE, lo: 26, lu: 52, ro: -10, ru: 0, turn: -7 });
      for (const r of rigs) r.jump();
      zs[1].setAttribute("opacity", "1");
      snail.style.transform = "translateX(0.5em)";
      return;
    }

    let time = 0, dozing = true, quake = 0, spot = 0, goal = 0, busy = false, called = false;
    const waits = new Set<{ until: number; go: () => void; gap: boolean }>();
    const wait = (ms: number, gap = false) => new Promise<void>((go) => { waits.add({ until: time + ms / 1000, go, gap }); });

    // The snail takes the top of "with". Distances are in letter heights.
    const s = { x: 0.1, way: 1, out: 1, goal: 1 };
    const eyesOn = (id: Who, el: Element, turn = 12) => {
      const b = el.getBoundingClientRect();
      lookAt({ el: t[id].el, look: (gx, gy) => t[id].rig.to({ gx, gy, fx: gx * turn, fy: gy * turn * 0.5 }) }, b.left + b.width / 2, b.top + b.height / 2);
    };

    const step = (dt: number) => {
      time += dt;
      for (const w of [...waits]) if (time >= w.until || (w.gap && called)) { waits.delete(w); w.go(); }

      s.out += (s.goal - s.out) * Math.min(1, dt * (s.goal ? 2.4 : 20));
      if (s.out > 0.9) s.x += s.way * dt * 0.055 * (1 + Math.sin(time * 5) * 0.8);
      if (s.x > 1.75) s.way = -1; else if (s.x < 0.05) s.way = 1;
      snail.style.transform = `translateX(${s.x.toFixed(3)}em) scaleX(${s.way})`;
      soft.setAttribute("transform", `translate(-6 0) scale(${(0.35 + s.out * (0.65 + Math.sin(time * 5) * 0.05)).toFixed(3)} ${(0.2 + s.out * 0.8).toFixed(3)}) translate(6 0)`);
      shell.setAttribute("transform", `translate(0 ${((1 - s.out) * 7).toFixed(1)})`);
      if (s.out > 0.5) eyesOn("sprout", snail, 16);

      // Puddle waddles along the top of "kids".
      const far = goal - spot;
      if (Math.abs(far) > 0.012) {
        spot += Math.sign(far) * Math.min(Math.abs(far), dt * 0.62);
        const k = time * 13;
        puddle.to({ fx: Math.sign(far) * 11, gx: Math.sign(far), gy: 0.1 });
        puddle.extra = () => ({ lean: Math.sin(k) * 6, y: -Math.abs(Math.sin(k)) * 7, fly: -Math.max(0, Math.sin(k)) * 17, fry: -Math.max(0, -Math.sin(k)) * 17, flx: Math.sin(k) * 5, frx: -Math.sin(k) * 5 });
        walker.style.transform = `translateX(${spot.toFixed(3)}em)`;
      }

      // The headline shakes when Tumble laughs.
      quake = Math.max(0, quake - dt * 0.75);
      letters.forEach((l, i) => { l.style.transform = quake ? `translateY(${(Math.sin(time * 38 + i * 1.7) * quake * 0.022).toFixed(4)}em) rotate(${(Math.sin(time * 31 + i * 2.3) * quake * 1.1).toFixed(2)}deg)` : ""; });

      zs.forEach((z, i) => {
        const k = (time * 0.3 + i / 3) % 1;
        z.setAttribute("transform", `translate(${(172 + k * 34 + Math.sin(k * 9) * 7).toFixed(1)} ${(40 - k * 84).toFixed(1)}) scale(${(0.6 + k * 0.7).toFixed(2)})`);
        z.setAttribute("opacity", dozing ? Math.min(1, k * 6, (1 - k) * 4).toFixed(2) : "0");
      });
      for (const r of rigs) r.step(dt);
    };

    const sleep = (k?: number) => {
      nox.reset(ASLEEP, k); nox.sleepy = dozing = true;
      nox.extra = (x) => ({ flx: Math.sin(x * 1.6) * 7, frx: Math.sin(x * 1.6 + 0.9) * 7, flr: Math.sin(x * 1.6) * 9, frr: Math.sin(x * 1.6 + 0.9) * 9 });
    };
    const balance = (k?: number) => {
      zizi.reset({ lo: 30, lu: 12, ro: 30, ru: 12, smile: 1.1 }, k);
      zizi.extra = (x) => { const w = Math.sin(x * 1.9) + Math.sin(x * 3.1) * 0.5; return { turn: w * 3.4, lu: w * 13, ru: -w * 13 }; };
    };
    const rest = (k?: number) => { tumble.extra = undefined; tumble.reset(RIGHT, k); };

    /** Tumble leans right in to say hi, cracks up, and the whole headline shakes. */
    const hello = async () => {
      busy = true;
      const slim = innerWidth < 1024;
      tumble.reset({ ...RIGHT, turn: slim ? -5 : -13, x: slim ? 4 : -26, y: slim ? -8 : -14, lean: slim ? 0 : -5, open: 0.7, smile: 1.3, wide: 1.06, lo: slim ? 2 : 26, lu: 58, ro: 10, ru: -20 }, 55);
      tumble.extra = (x) => ({ lo: Math.sin(x * 9) * (slim ? 12 : 20), lean: Math.sin(x * 4.5) * 2 });
      await wait(500);
      goal = spot;
      puddle.extra = wave; puddle.reset({ ...WAVE, gx: 0.9, gy: 0.5, fx: 9 });
      eyesOn("zizi", t.tumble.el);
      await wait(1500);
      tumble.to({ lidL: 1, lidR: 1, joy: 1, open: 1, lips: 1.12, lu: 44, ru: 44, ro: 24, lo: slim ? 8 : 24, turn: slim ? -4 : -9 });
      tumble.extra = (x) => ({ tall: Math.sin(x * 22) * 0.05, lean: Math.sin(x * 7) * 4, open: Math.sin(x * 22) * 0.12, lu: Math.sin(x * 22) * 7, ru: -Math.sin(x * 22) * 7 });
      quake = 1;
      await wait(180);
      // Everyone on the headline hangs on.
      s.goal = 0;
      dozing = nox.sleepy = false;
      nox.extra = (x) => ({ lean: Math.sin(x * 24) * 3 });
      nox.reset({ lidL: 0, lidR: 0, wide: 1.15, open: 0.4, lips: 0.6, smile: 0, lo: 26, lu: 30, ro: 26, ru: 30 }); nox.hit("y", -210);
      zizi.to({ open: 0.7, wide: 1.12, lips: 0.7 });
      zizi.extra = (x) => ({ turn: Math.sin(x * 9) * 13, lu: Math.sin(x * 17) * 34, ru: Math.cos(x * 17) * 34 });
      puddle.extra = (x) => ({ y: -Math.abs(Math.sin(x * 13)) * 13 }); puddle.reset({ lo: 24, lu: 46, ro: 24, ru: 46, open: 0.9, smile: 1.3 });
      sprout.to({ wide: 1.15, open: 0.35, lips: 0.7, smile: -0.2 }); sprout.hit("tall", 1.6);
      await wait(1300);
      // Oops.
      tumble.extra = undefined;
      tumble.reset({ ...RIGHT, x: slim ? 0 : -16, y: slim ? 0 : -8, turn: slim ? -5 : -10, smile: 0.5, lips: 0.6, gx: -0.8, gy: -0.6, fx: -10 }, 60);
      nox.extra = undefined;
      nox.reset({ lidL: 0.5, lidR: 0.5, smile: -0.5, lips: 0.8, fx: 8, gx: 0.8, gy: 0.9 });
      eyesOn("sprout", t.tumble.el, 16); sprout.to({ lidL: 0.32, lidR: 0.32, wide: 1, smile: -0.8, open: 0.02 });
      balance(60);
      puddle.extra = undefined; puddle.reset({ smile: 1.2 });
      await wait(1500);
      rest(30);
      sleep(35);
      sprout.reset(LEFT, 60);
      await wait(700);
      s.goal = 1;
      sprout.to({ smile: 1.5, wide: 1.06 });
      busy = false;
    };

    const stroll = async (to: number) => {
      goal = to;
      await wait(Math.abs(to - spot) * 1620 + 60);
      puddle.reset(WAVE); puddle.extra = wave; puddle.hit("tall", 2);
      await wait(1900, true);
      puddle.extra = undefined; puddle.reset({ smile: 1.2 }, 70);
    };
    /** Nox nods off a bit too far. */
    const slip = async () => {
      nox.to({ lean: 25, turn: 5 }, 9);
      await wait(1500);
      dozing = false;
      nox.to({ lean: -7, turn: 0, lidL: 0, lidR: 0, wide: 1.1, lo: 26, lu: 34, ro: 26, ru: 34, open: 0.2, lips: 0.6 }, 420);
      await wait(700);
      nox.to({ lidL: 0.45, lidR: 0.45, lean: 0, wide: 1, open: 0.05 }, 60);
      await wait(700);
      sleep(25);
    };
    const leap = async () => {
      zizi.to({ sit: 22, lu: -20, ru: -20 });
      await wait(320);
      zizi.extra = undefined;
      zizi.to({ sit: 0, lu: 56, ru: 56, open: 0.9 }); zizi.hit("y", -620); zizi.hit("turn", 260);
      await wait(620);
      zizi.hit("tall", -2.6);
      balance(90);
    };

    const story = async () => {
      // The big ones come up from below, one after the other.
      await wait(350);
      sprout.to(LEFT, 60); sprout.to({ y: 0 }, 70);
      await wait(260);
      tumble.to({ y: 0 }, 70);
      await wait(700);
      for (;;) {
        await hello(); called = false; await wait(1300, true);
        for (const next of [() => stroll(1.55), slip, leap, () => stroll(0)]) { if (called) break; await next(); await wait(900, true); }
      }
    };
    puddle.reset({ smile: 1.2 }); sleep(); balance();
    sprout.reset({ ...LEFT, y: 330 }); tumble.reset({ ...RIGHT, y: 330 });
    for (const r of rigs) r.jump();
    void story();
    greet.current = () => { if (!busy) called = true; };

    const unwatch = (["tumble", "zizi"] as const).map((id) => watchPointer({ el: t[id].el, look: (gx, gy) => { if (!busy) t[id].rig.to({ gx, gy, fx: gx * 12, fy: gy * 6 }); } }));
    let off: (() => void) | undefined, seen = false, stopped = false;
    const set = () => { off?.(); off = seen && !stopped ? onFrame(step) : undefined; };
    hold.current = (on) => { stopped = on; set(); };
    const near = new IntersectionObserver(([e]) => { seen = e.isIntersecting; set(); });
    near.observe(root);
    return () => {
      near.disconnect(); off?.();
      unwatch.forEach((u) => u());
      letters.forEach((l) => { l.style.transform = ""; });
      for (const r of rigs) { r.extra = undefined; r.sleepy = false; }
    };
  }, []);

  const toggle = () => { setPaused(!paused); hold.current?.(!paused); };

  return (
    <section className="relative overflow-hidden bg-cobalt text-white" style={art("space", "deep")}>
      <div ref={stage} className="relative mx-auto min-h-[max(100svh,calc(31rem+68vw))] max-w-[110rem] [--f:14.9vw] sm:min-h-[max(100svh,calc(33rem+46vw))] sm:[--f:min(13.6vw,9rem)] lg:min-h-[clamp(52rem,106svh,68rem)] lg:[--f:min(12.6vw,23svh,13.5rem)] lg:[@media(max-height:760px)]:[--f:min(12.6vw,10.4rem)]">
        <div className="wrap pointer-events-none relative z-10 flex flex-col items-center pt-[calc(6rem+var(--f)*1.12)] text-center md:pt-[calc(6rem+var(--f)*0.72)] [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
          <h1 className="display text-[length:var(--f)] select-none">
            <span className="sr-only">Kids learn with AI.</span>
            <span aria-hidden className="block whitespace-nowrap">
              <Letter l="K">
                <span data-walk className="absolute bottom-[calc(100%-0.0925em-var(--w)*0.07)] left-[calc(50%-var(--w)/2)] w-(--w) [--w:1.05em] md:[--w:0.66em]"><Toy ref={(x) => { toys.current.puddle = x; }} id="puddle" directed shadow={false} className="pointer-events-auto w-full" /></span>
              </Letter>
              <Letter l="I" /><Letter l="D" /><Letter l="S" /> <Letter l="L" /><Letter l="E" /><Letter l="A" /><Letter l="R" />
              <Letter l="N">
                <span className="absolute bottom-[calc(100%-0.0925em-var(--w)*0.32)] left-[calc(38%-var(--w)/2)] w-(--w) [--w:1.02em] md:[--w:0.68em]">
                  <Toy ref={(x) => { toys.current.nox = x; }} id="nox" mood="hiding" directed shadow={false} className="pointer-events-auto w-full" front={[0, 1, 2].map((i) => <text key={i} data-z opacity="0" transform="translate(180 10)" fill="#fff" fontSize="46" fontWeight="900">z</text>)} />
                </span>
              </Letter>
            </span>
            <span aria-hidden className="block whitespace-nowrap">
              <Letter l="W"><span data-snail className="absolute bottom-[calc(100%-0.0925em-0.012em)] left-0 w-[0.29em]"><Snail /></span></Letter>
              <Letter l="I" /><Letter l="T" /><Letter l="H" /> <Letter l="A" /><Letter l="I" />
              <Letter l=".">
                <span className="absolute bottom-[calc(0.315em-var(--w)*0.07)] left-[calc(112%-var(--w)/2)] w-(--w) [--w:0.52em]"><Toy ref={(x) => { toys.current.zizi = x; }} id="zizi" directed shadow={false} className="pointer-events-auto w-full" /></span>
              </Letter>
            </span>
          </h1>
          <div className="mt-5 max-w-[21rem] md:mt-8 md:max-w-[27rem] [&_p]:text-balance">{text}</div>
          <div className="relative mt-6 md:mt-7">
            {action}
            <button type="button" onClick={toggle} aria-label={paused ? "Play the animation" : "Pause the animation"} className="absolute top-1/2 left-full ml-3 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-cobalt-deep text-white transition-[background-color,scale] duration-150 ease-out hover:bg-ink active:scale-95 motion-reduce:hidden">
              {paused ? <PlayIcon size={20} weight="fill" aria-hidden /> : <PauseIcon size={20} weight="fill" aria-hidden />}
            </button>
          </div>
        </div>
        <div className="absolute bottom-[-9vw] left-[-13vw] w-[56vw] sm:bottom-[-7vw] sm:left-[-7vw] sm:w-[38vw] lg:bottom-[-5rem] lg:left-[-3.5%] lg:w-[min(27vw,27rem)]">
          <Toy ref={(x) => { toys.current.sprout = x; }} id="sprout" directed className="w-full" />
        </div>
        <div onClick={() => greet.current?.()} className="absolute right-[-14vw] bottom-[-10vw] w-[68vw] sm:right-[-7vw] sm:bottom-[-7vw] sm:w-[46vw] lg:right-[-3.5%] lg:bottom-[-6rem] lg:w-[min(32vw,33rem)]">
          <Toy ref={(x) => { toys.current.tumble = x; }} id="tumble" directed className="w-full" />
        </div>
      </div>
    </section>
  );
}

function Letter({ l, children }: { l: string; children?: React.ReactNode }) {
  return <span data-l className="relative inline-block origin-bottom">{l}{children}</span>;
}

function Snail() {
  return (
    <svg viewBox="-42 -54 90 55" className="block w-full overflow-visible">
      <g data-soft>
        <path d="M-40 0 C-30 -14 -12 -14 14 -14 C22 -14 20 -30 32 -30 C44 -30 44 -14 40 -7 C38 -1 34 0 28 0 Z" fill="#FFD21F" />
        <path d="M29 -28 L25 -43 M37 -28 L42 -43" stroke="#FFD21F" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="25" cy="-45" r="6.5" fill="#fff" /><circle cx="42" cy="-45" r="6.5" fill="#fff" /><circle cx="26.5" cy="-45" r="3.2" fill={INK} /><circle cx="43.5" cy="-45" r="3.2" fill={INK} />
        <path d="M32 -15 Q36 -12 40 -16" stroke={INK} strokeWidth="2.6" strokeLinecap="round" fill="none" />
      </g>
      <g data-shell><circle cx="-6" cy="-29" r="22" fill="#FFA9E3" /><path d="M-6 -29 C-6 -36 4 -35 4 -27 C4 -17 -17 -17 -17 -30 C-17 -42 -2 -44 6 -37" stroke="#F26FC2" strokeWidth="5" strokeLinecap="round" fill="none" /></g>
    </svg>
  );
}
