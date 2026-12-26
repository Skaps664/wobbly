import { useId } from "react";
import { getCharacter, type Character as Friend, type CharacterId } from "@/lib/cast";

const INK = "#121016";
const n = (v: number) => +v.toFixed(1);

type Props = {
  id: CharacterId;
  className?: string;
  /** 0 is a closed smile, 1 is wide open. */
  open?: number;
  /** Resting gaze, -1 to 1. */
  look?: [number, number];
  asleep?: boolean;
  talking?: boolean;
  /** Give a label only when the picture carries meaning. */
  label?: string;
};

/** The same friends as in the app: 300 wide, 370 tall, standing on the bottom edge. */
export function Character({ id, className, open = 0, look = [0, 0], asleep, talking, label }: Props) {
  const c = getCharacter(id);
  const uid = useId();
  const [x, y] = c.topperAt.small;
  return (
    <svg
      viewBox="-50 -106 300 370"
      className={`overflow-visible ${talking ? "talking" : ""} ${className ?? ""}`}
      data-look={asleep ? undefined : ""}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <path d="M72 180 L72 246 M128 180 L128 246" stroke={INK} strokeWidth="13" strokeLinecap="round" />
      <path d="M44 260 C44 242 62 238 80 244 L80 260 Z M120 244 C138 238 156 242 156 260 L120 260 Z" fill="#fff" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
      <g className="body">
        <g transform={`translate(${x} ${y}) scale(${c.topperAt.smallScale})`}><Topper c={c} /></g>
        <path d={c.arms.join(" ")} stroke={INK} strokeWidth="12" strokeLinecap="round" fill="none" />
        <path d={c.smallPath} fill={c.body} stroke={c.body} strokeWidth={c.round} strokeLinejoin="round" />
        <g transform={`translate(100 ${c.faceY.small}) scale(${c.smallFace})`}>
          {c.eyes.map((e, i) => {
            if (asleep) {
              const w = e.r * 0.8;
              return <path key={i} d={`M${n(e.x - w)} ${n(e.y + e.r * 0.1)} Q${e.x} ${n(e.y + e.r * 0.6)} ${n(e.x + w)} ${n(e.y + e.r * 0.1)}`} stroke={INK} strokeWidth={n(e.r * 0.17)} strokeLinecap="round" fill="none" />;
            }
            const pupil = e.r * c.pupil;
            return (
              <g key={i} clipPath={`url(#${uid}${i})`}>
                <clipPath id={`${uid}${i}`}><rect x={e.x - e.r} y={n(e.y - e.r + c.lid * 2 * e.r)} width={2 * e.r} height={n(2 * e.r * (1 - c.lid))} /></clipPath>
                <circle cx={e.x} cy={e.y} r={e.r} fill="#fff" />
                <circle className="pupil" cx={e.x} cy={e.y} r={n(pupil)} fill={INK} style={{ "--t": n(e.r * 0.92 - pupil), "--rx": look[0], "--ry": look[1] } as React.CSSProperties} />
              </g>
            );
          })}
          {c.cheeks && [-1, 1].map((s) => <circle key={s} cx={s * c.cheeks!.x} cy={c.cheeks!.y} r={c.cheeks!.r} fill={c.cheeks!.color} />)}
          {c.freckles?.map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r="4.5" fill={c.shade} />)}
          <g className="mouth"><Mouth c={c} open={asleep ? 0 : talking ? 0.15 : open} /></g>
          {talking && <g className="mouth mouth-b"><Mouth c={c} open={0.9} /></g>}
          {talking && <g className="mouth mouth-c"><Mouth c={c} open={0.5} /></g>}
        </g>
      </g>
    </svg>
  );
}

function Mouth({ c, open }: { c: Friend; open: number }) {
  const { w, y, curve } = c.mouth;
  const smile = curve * w * 0.42;
  const up = smile * (1 - Math.min(1, open) * 0.75);
  const low = smile + open * w * 0.95;
  const line = w * 0.15;
  const U = n(y + up / 0.75), D = n(y + low / 0.75), a = w * 0.3, b = w * 0.09;
  const gap = Math.max(0, low - up);
  const base = y + low - line * 0.2, s = base - gap * 0.16, h = w * 0.46;
  const th = Math.min(w * 0.36, gap * 0.55), ty = n(y + up - line * 0.1);
  const box = (l: number) => <rect x={n(l)} y={ty} width={n(w * 0.32)} height={n(th)} rx={n(th * 0.25)} fill="#fff" />;
  const fang = (m: number) => <path d={`M${n(m - w * 0.12)} ${ty} h${n(w * 0.24)} l${n(-w * 0.12)} ${n(th)} Z`} fill="#fff" />;
  return (
    <>
      <path d={`M${-w} ${y} C${n(a - w)} ${U} ${n(w - a)} ${U} ${w} ${y} C${n(w - b)} ${D} ${n(b - w)} ${D} ${-w} ${y} Z`} fill={INK} stroke={INK} strokeWidth={n(line)} strokeLinejoin="round" />
      {gap > w * 0.25 && (
        <>
          <path d={`M${n(-h)} ${n(s)} Q0 ${n(s - gap * 0.63)} ${n(h)} ${n(s)} Q0 ${n(base + gap * 0.1)} ${n(-h)} ${n(s)} Z`} fill="#FF6B8B" />
          {c.teeth === "buck" && <>{box(-w * 0.36)}{box(w * 0.04)}</>}
          {c.teeth === "one" && box(w * 0.12)}
          {c.teeth === "fangs" && <>{fang(-w * 0.46)}{fang(w * 0.46)}</>}
        </>
      )}
    </>
  );
}

function Topper({ c }: { c: Friend }) {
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
