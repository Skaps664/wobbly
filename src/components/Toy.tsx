"use client";
import { useEffect, useId, useImperativeHandle, useRef, useState } from "react";
import type { CharacterId } from "@/lib/cast";
import { watchPointer } from "@/lib/gaze";
import { frame, onFrame, rest, Rig, type Pose } from "@/lib/rig";
import { SHAPES, type Shape } from "@/lib/shapes";

const INK = "#121016";

export type Mood = "idle" | "listening" | "thinking" | "talking" | "happy" | "hiding";
export type ToyHandle = { el: HTMLElement; rig: Rig; look: (x: number, y: number) => void; poke: () => void; cheer: (ms?: number) => void };
type Props = {
  id: CharacterId;
  mood?: Mood;
  /** Set the width here. The height follows. */
  className?: string;
  /** Eyes follow the pointer. Turn it off when something else tells them where to look. */
  follow?: boolean;
  /** The flat shadow under the feet, like in the app. Turn it off when the feet are cut off. */
  shadow?: boolean;
  /** The parent moves this one, so it does nothing by itself. */
  directed?: boolean;
  /** Give a label only when the picture carries meaning. */
  label?: string;
  /** Drawn in front, in the character's own space: 200 wide, feet at 260. */
  front?: React.ReactNode;
  ref?: React.Ref<ToyHandle>;
};

const HAPPY: Partial<Pose> = { lo: 22, lu: 46, ro: 22, ru: 46, open: 0.9, wide: 1.05 };
const MOODS: Record<Mood, Partial<Pose>> = {
  idle: {},
  listening: { lean: 5, gy: -0.3, wide: 1.07, fy: -3 },
  thinking: { lean: -6, gx: 0.5, gy: -0.85, fx: 6, smile: 0.3, ro: 6, ru: 34 },
  talking: {},
  happy: HAPPY,
  hiding: { lidL: 1, lidR: 1, sit: 10, smile: 0.5, lean: 4 },
};
const hop = (t: number): Partial<Pose> => {
  const up = Math.abs(Math.sin(t * 6.5));
  return { y: -26 * up, tall: up < 0.25 ? -0.08 : 0.03, lu: Math.sin(t * 26) * 7, ru: Math.cos(t * 26) * 7 };
};
const chat = (t: number): Partial<Pose> => ({ open: 0.28 + 0.3 * Math.sin(t * 17) + 0.18 * Math.sin(t * 11), tall: Math.sin(t * 8) * 0.018, lean: Math.sin(t * 2.3) * 2.5, ru: 12 + Math.sin(t * 4) * 12 });

function act(rig: Rig, mood: Mood) {
  const { gx, gy } = rig.goal;
  rig.reset({ gx, gy, ...MOODS[mood] });
  rig.sleepy = mood === "hiding";
  rig.extra = mood === "happy" ? hop : mood === "talking" ? chat : undefined;
}
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** One living character, drawn from the app's own flat shapes. It looks around, blinks, talks, jumps and squashes when poked. */
export function Toy({ id, mood = "idle", className = "", follow = true, shadow = true, directed, label, front, ref }: Props) {
  const c = SHAPES[id], uid = useId();
  const box = useRef<HTMLDivElement>(null), svg = useRef<SVGSVGElement>(null), rig = useRef<Rig>(undefined);
  const wanted = useRef(mood), cheering = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [f] = useState(() => frame(c, { ...rest(c), ...MOODS[mood] }));
  const [first] = useState(mood);

  const poke = (r: Rig) => { if (!calm()) { r.hit("tall", -4.2); r.hit("hat", 160); } };
  const cheer = (r: Rig, ms = 1300) => {
    if (calm()) return;
    clearTimeout(cheering.current);
    act(r, "happy");
    cheering.current = setTimeout(() => act(r, wanted.current), ms);
  };

  // The handle has to be ready before the parent's own effects run.
  useImperativeHandle(ref, () => {
    const r = (rig.current ??= new Rig(svg.current!, c, { ...rest(c), ...MOODS[first] }));
    return { el: box.current!, rig: r, look: (x, y) => r.to({ gx: x, gy: y }), poke: () => poke(r), cheer: (ms) => cheer(r, ms) };
  });

  useEffect(() => {
    wanted.current = mood;
    if (directed || !rig.current) return;
    act(rig.current, mood);
    if (calm()) rig.current.jump();
  }, [mood, directed]);

  useEffect(() => {
    const el = box.current!, r = (rig.current ??= new Rig(svg.current!, c, { ...rest(c), ...MOODS[first] }));
    if (!directed) act(r, wanted.current);
    if (directed || calm()) return;
    let rest1: (() => void) | undefined, rest2: (() => void) | undefined;
    const near = new IntersectionObserver(([e]) => {
      rest1?.(); rest2?.();
      rest1 = e.isIntersecting ? onFrame((dt) => r.step(dt)) : undefined;
      rest2 = e.isIntersecting && follow ? watchPointer({ el, look: (x, y) => { if (wanted.current !== "thinking") r.to({ gx: x, gy: y, fx: x * 7, fy: y * 3 }); } }) : undefined;
    }, { rootMargin: "80px" });
    near.observe(el);
    return () => { near.disconnect(); rest1?.(); rest2?.(); clearTimeout(cheering.current); };
  }, [c, first, follow, directed]);

  const [tx, ty, ts] = c.topperAt;
  return (
    <div ref={box} className={`toy ${className}`} onPointerDown={() => { const r = rig.current; if (r) { poke(r); if (!directed) cheer(r); } }} {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
      <svg ref={svg} viewBox="-39 -79 277 358" className="absolute inset-0 size-full overflow-visible">
        {shadow && <ellipse data-part="shadow" cy="262" fill={INK} {...f.shadow} />}
        <g data-part="all" {...f.all}>
          <path data-part="legL" stroke={INK} strokeWidth="13" strokeLinecap="round" {...f.legL} />
          <path data-part="legR" stroke={INK} strokeWidth="13" strokeLinecap="round" {...f.legR} />
          <path data-part="shoeL" d="M44 260 C44 242 62 238 80 244 L80 260 Z" fill="#fff" stroke={INK} strokeWidth="6" strokeLinejoin="round" {...f.shoeL} />
          <path data-part="shoeR" d="M120 244 C138 238 156 242 156 260 L120 260 Z" fill="#fff" stroke={INK} strokeWidth="6" strokeLinejoin="round" {...f.shoeR} />
          <g data-part="top" {...f.top}>
            <g transform={`translate(${tx} ${ty}) scale(${ts})`}><g data-part="hat" {...f.hat}><Topper c={c} /></g></g>
            <path data-part="armL" stroke={INK} strokeWidth="12" strokeLinecap="round" fill="none" {...f.armL} />
            <path data-part="armR" stroke={INK} strokeWidth="12" strokeLinecap="round" fill="none" {...f.armR} />
            <path d={c.path} fill={c.body} stroke={c.body} strokeWidth={c.round} strokeLinejoin="round" />
            <g data-part="face" {...f.face}>
              {c.eyes.map((e, i) => (
                <g key={i}>
                  <clipPath id={`${uid}${i}`}><rect data-part={`lid${i}`} x={e.x - e.r} width={2 * e.r} {...f[`lid${i}`]} /></clipPath>
                  <g data-part={`eye${i}`} {...f[`eye${i}`]}>
                    <g clipPath={`url(#${uid}${i})`}>
                      <circle cx={e.x} cy={e.y} r={e.r} fill="#fff" />
                      <circle data-part={`pupil${i}`} r={+(e.r * c.pupil).toFixed(1)} fill={INK} {...f[`pupil${i}`]} />
                    </g>
                  </g>
                  <path data-part={`shut${i}`} stroke={INK} strokeWidth={+(e.r * 0.19).toFixed(1)} strokeLinecap="round" fill="none" {...f[`shut${i}`]} />
                </g>
              ))}
              {c.cheeks && [-1, 1].map((s) => <circle key={s} cx={s * c.cheeks!.x} cy={c.cheeks!.y} r={c.cheeks!.r} fill={c.cheeks!.color} />)}
              {c.freckles?.map(([a, b]) => <circle key={`${a} ${b}`} cx={a} cy={b} r="4.5" fill={c.shade} />)}
              <path data-part="lips" fill={INK} stroke={INK} strokeWidth={+(c.mouth.w * 0.15).toFixed(1)} strokeLinejoin="round" {...f.lips} />
              <path data-part="tongue" fill="#FF6B8B" {...f.tongue} />
              <path data-part="teeth" fill="#fff" {...f.teeth} />
            </g>
          </g>
        </g>
        {front}
      </svg>
    </div>
  );
}

function Topper({ c }: { c: Shape }) {
  if (c.topper === "antenna") return <><path d="M0 14 C0 -14 -16 -28 4 -58" stroke={c.shade} strokeWidth="11" strokeLinecap="round" fill="none" /><circle cx="6" cy="-68" r="17" fill="#FF4F1F" /></>;
  if (c.topper === "hat") return <><path d="M-32 14 L0 -58 L32 14 Z" fill="#FFD21F" stroke="#FFD21F" strokeWidth="8" strokeLinejoin="round" /><path d="M-21 -10 L16 -22 L23 -6 L-29 10 Z" fill={INK} /><circle cx="0" cy="-66" r="13" fill="#FFA9E3" /></>;
  if (c.topper === "leaves") return <><path d="M0 14 L0 -14" stroke="#0A5C3D" strokeWidth="9" strokeLinecap="round" /><path d="M0 -8 C-10 -44 -46 -54 -74 -46 C-66 -16 -34 0 0 -8 Z" fill="#C6F135" /><path d="M0 -8 C4 -52 40 -76 74 -72 C74 -34 40 -4 0 -8 Z" fill="#A6DB1A" /></>;
  if (c.topper === "ears") return [-1, 1].map((s) => (
    <g key={s} transform={`translate(${s * 52} 14) rotate(${s * 11})`}>
      <path d="M-24 30 C-38 -34 -32 -104 0 -106 C32 -104 38 -34 24 30 Z" fill={c.body} />
      <path d="M-10 20 C-18 -28 -16 -78 0 -80 C16 -78 18 -28 10 20 Z" fill={c.cheeks?.color} />
    </g>
  ));
  return null;
}
