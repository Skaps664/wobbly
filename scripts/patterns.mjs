// Draws the soft patterns behind each section into public/art. Run: node scripts/patterns.mjs
import { writeFileSync } from "node:fs";
import { SHAPES } from "../src/lib/shapes.ts";

const SIZE = 640;
// How a pattern sits on its background: soft on bright colours, deep on dark ones, paper on cream, ink on black.
const TONES = { soft: ["#121016", 0.065], deep: ["#121016", 0.15], paper: ["#121016", 0.04], ink: ["#ffffff", 0.07] };

// Small things, each drawn around 0,0 and about 60 wide. "K" marks parts that are cut out.
const line = (d, w = 9) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const T = {
  star: `<path d="M0 -30 L9 -10 L30 -8 L14 6 L19 28 L0 16 L-19 28 L-14 6 L-30 -8 L-9 -10 Z" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>`,
  planet: `<circle r="22"/><ellipse rx="40" ry="11" fill="none" stroke="#000" stroke-width="15" transform="rotate(-20)"/><ellipse rx="40" ry="11" fill="none" stroke="#fff" stroke-width="6" transform="rotate(-20)"/><path d="M-20.7 7.5 A22 22 0 0 1 20.7 -7.5 Z"/>`,
  rocket: `<path d="M0 -36 C18 -20 18 4 12 20 L-12 20 C-18 4 -18 -20 0 -36 Z"/><path d="M-14 4 L-28 24 L-12 20 Z M14 4 L28 24 L12 20 Z M-7 25 L0 42 L7 25 Z"/><circle cy="-8" r="6.5" fill="#000"/>`,
  dot: `<circle r="8"/>`,
  ring: `<circle r="13" fill="none" stroke="#fff" stroke-width="8"/>`,
  hat: `<path d="M0 -26 L23 28 Q0 36 -23 28 Z"/><circle cy="-31" r="8.5"/><path d="M-9 -2 L12 6 M-16 14 L18 24" stroke="#000" stroke-width="7"/>`,
  squiggle: line("M-28 6 Q-19 -14 -9 2 T10 2 T29 -4"),
  laugh: `<path d="M-30 -12 H30 C30 18 14 28 0 28 C-14 28 -30 18 -30 -12 Z"/><path d="M-11 -12 h10 v11 h-10 z M1 -12 h10 v11 h-10 z" fill="#000"/>`,
  leaf: `<path d="M-28 24 C-34 -14 -4 -34 30 -30 C32 4 12 32 -28 24 Z"/><path d="M-26 23 C-10 6 2 -6 16 -17" fill="none" stroke="#000" stroke-width="5" stroke-linecap="round"/>`,
  snail: `<path d="M-38 22 C-28 8 -10 10 12 10 C20 10 18 -8 30 -8 C42 -8 42 10 38 16 C34 22 30 22 24 22 Z"/><circle cx="-6" cy="-6" r="23" stroke="#000" stroke-width="4"/><path d="M-6 -6 C-6 -13 4 -12 4 -4 C4 6 -17 6 -17 -7 C-17 -19 -2 -21 6 -14" fill="none" stroke="#000" stroke-width="5" stroke-linecap="round"/>${line("M28 -8 L24 -24 M34 -8 L40 -23", 5)}`,
  mushroom: `<path d="M-32 2 C-32 -40 32 -40 32 2 Z M-11 7 H11 L14 32 H-14 Z"/><circle cx="-12" cy="-13" r="6" fill="#000"/><circle cx="11" cy="-16" r="7.5" fill="#000"/>`,
  flower: [0, 72, 144, 216, 288].map((a) => `<circle cy="-18" r="13" transform="rotate(${a})"/>`).join("") + `<circle r="9" fill="#000"/>`,
  bolt: `<path d="M8 -36 L-20 6 H-2 L-9 36 L21 -8 H3 Z" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>`,
  gear: [0, 45, 90, 135].map((a) => `<rect x="-7" y="-32" width="14" height="64" rx="4" transform="rotate(${a})"/>`).join("") + `<circle r="23"/><circle r="10" fill="#000"/>`,
  toast: `<path d="M-26 -8 C-38 -34 38 -34 26 -8 L26 26 Q26 31 21 31 L-21 31 Q-26 31 -26 26 Z"/><circle cx="-9" cy="0" r="4.5" fill="#000"/><circle cx="9" cy="0" r="4.5" fill="#000"/><path d="M-8 12 Q0 20 8 12" fill="none" stroke="#000" stroke-width="5" stroke-linecap="round"/>`,
  spring: line("M-20 30 L20 22 L-20 10 L20 2 L-20 -10 L20 -18 L-20 -30", 8),
  moon: `<path d="M12 -32 A33 33 0 1 0 32 14 A27 27 0 0 1 12 -32 Z"/>`,
  z: line("M-16 -18 H16 L-16 18 H16", 11),
  cloud: `<path d="M-26 20 A16 16 0 0 1 -26 -11 A22 22 0 0 1 14 -18 A19 19 0 0 1 28 20 Z"/>`,
  rainbow: line("M-34 20 A34 34 0 0 1 34 20", 8) + line("M-20 20 A20 20 0 0 1 20 20", 8) + line("M-6 20 A6 6 0 0 1 6 20", 8),
  brush: `<g transform="rotate(35)"><rect x="-6" y="-44" width="12" height="46" rx="6"/><rect x="-10" y="4" width="20" height="9"/><path d="M-11 17 H11 C13 32 4 36 0 46 C-4 36 -13 32 -11 17 Z"/></g>`,
  drop: `<path d="M0 -30 C12 -10 21 0 21 12 A21 21 0 0 1 -21 12 C-21 0 -12 -10 0 -30 Z"/><path d="M-10 12 A10 10 0 0 0 0 22" fill="none" stroke="#000" stroke-width="5" stroke-linecap="round"/>`,
  splat: `<path d="M-4 -30 C6 -34 10 -18 20 -20 C34 -22 32 -4 24 0 C40 10 24 26 12 18 C8 34 -12 32 -12 18 C-28 26 -36 8 -24 0 C-36 -14 -18 -26 -4 -30 Z"/><circle cx="36" cy="-26" r="6"/><circle cx="-34" cy="26" r="5"/>`,
  ask: line("M-14 -16 C-14 -36 17 -36 17 -15 C17 0 0 0 0 14", 12) + `<circle cy="31" r="7.5"/>`,
  eyes: `<circle cx="-19" r="18"/><circle cx="19" r="18"/><circle cx="-13" cy="-4" r="8.5" fill="#000"/><circle cx="25" cy="-4" r="8.5" fill="#000"/>`,
  bubble: `<path d="M-34 -26 H34 Q40 -26 40 -20 V10 Q40 16 34 16 H-6 L-20 31 L-19 16 H-34 Q-40 16 -40 10 V-20 Q-40 -26 -34 -26 Z"/><circle cx="-17" cy="-5" r="5" fill="#000"/><circle cy="-5" r="5" fill="#000"/><circle cx="17" cy="-5" r="5" fill="#000"/>`,
};
const TOPPER = {
  antenna: line("M100 24 V-6", 7) + `<circle cx="100" cy="-14" r="11"/>`,
  hat: `<path d="M100 -44 L130 34 H70 Z"/><circle cx="100" cy="-46" r="10"/>`,
  leaves: `<path d="M100 22 C84 -10 60 -16 40 -10 C50 14 74 24 100 22 Z M100 22 C108 -14 136 -26 160 -20 C156 8 130 24 100 22 Z"/>`,
  ears: `<ellipse cx="66" cy="38" rx="15" ry="34" transform="rotate(-10 66 38)"/><ellipse cx="134" cy="38" rx="15" ry="34" transform="rotate(10 134 38)"/>`,
};

/** A character as one flat shape, with the eyes and mouth cut out. */
function head(id) {
  const s = SHAPES[id], f = s.face, w = s.mouth.w * f;
  const eyes = s.eyes.map((e) => `<circle cx="${100 + e.x * f}" cy="${s.faceY + e.y * f}" r="${e.r * f}" fill="#000"/><circle cx="${100 + (e.x + e.r * 0.22) * f}" cy="${s.faceY + (e.y - e.r * 0.2) * f}" r="${e.r * f * s.pupil}"/>`).join("");
  const y = s.faceY + s.mouth.y * f;
  return `<g transform="translate(-100 -110)">${s.topper ? TOPPER[s.topper] : ""}<path d="${s.path}" stroke="#fff" stroke-width="${s.round}" stroke-linejoin="round"/>${eyes}<path d="M${100 - w} ${y} Q100 ${y + w * s.mouth.curve} ${100 + w} ${y}" fill="none" stroke="#000" stroke-width="7" stroke-linecap="round"/></g>`;
}

const THEMES = {
  bloo: ["bloo", ["planet", "star", "rocket", "dot", "moon", "star", "ring", "planet"]],
  tumble: ["tumble", ["hat", "squiggle", "laugh", "dot", "star", "hat", "ring", "squiggle"]],
  sprout: ["sprout", ["leaf", "snail", "flower", "dot", "mushroom", "leaf", "ring", "flower"]],
  zizi: ["zizi", ["bolt", "gear", "toast", "dot", "spring", "gear", "ring", "bolt"]],
  nox: ["nox", ["moon", "z", "star", "dot", "cloud", "z", "star", "moon"]],
  puddle: ["puddle", ["rainbow", "drop", "brush", "dot", "splat", "drop", "ring", "rainbow"]],
  mix: [null, ["eyes", "ask", "bubble", "star", "laugh", "ask", "squiggle", "eyes"], "eyes"],
  // No character in this one, because the real ones are on top of it.
  space: [null, ["star", "ring", "rocket", "dot", "moon", "star", "dot", "planet"], "planet"],
};
// Where each thing goes: x, y, turn, size. The first spot is the character's.
const SPOTS = [[178, 188, -10, 0.86], [398, 92, 12, 1.05], [560, 214, -14, 1.1], [398, 306, 10, 1.2], [560, 392, 0, 1], [96, 408, -12, 1.1], [272, 478, 14, 1], [470, 540, -8, 1.1], [110, 572, 10, 0.95]];

for (const theme in THEMES) for (const tone in TONES) {
  const [who, things, big] = THEMES[theme], [fill, opacity] = TONES[tone];
  const at = (i, art) => { const [x, y, turn, size] = SPOTS[i]; return `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size})">${art}</g>`; };
  const art = at(0, who ? head(who) : `<g transform="scale(2)">${T[big]}</g>`) + things.map((t, i) => at(i + 1, T[t])).join("");
  writeFileSync(new URL(`../public/art/${theme}-${tone}.svg`, import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 ${SIZE} ${SIZE}"><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="${SIZE}" height="${SIZE}"><g fill="#fff">${art}</g></mask><path mask="url(#m)" fill="${fill}" fill-opacity="${opacity}" d="M0 0H${SIZE}V${SIZE}H0Z"/></svg>\n`);
}
