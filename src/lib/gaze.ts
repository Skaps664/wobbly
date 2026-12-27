type Watcher = { el: Element; look: (x: number, y: number) => void };

const watchers = new Set<Watcher>();
let frame = 0, px = 0, py = 0;

/** Turns a point on the screen into a look from -1 to 1. */
export function lookAt(w: Watcher, x: number, y: number) {
  const box = w.el.getBoundingClientRect();
  const dx = x - (box.left + box.width / 2), dy = y - (box.top + box.height * 0.45);
  const far = Math.max(Math.hypot(dx, dy), box.width * 0.6, 1);
  w.look(dx / far, dy / far);
}
const aim = () => { frame = 0; for (const w of watchers) lookAt(w, px, py); };
const move = (e: PointerEvent) => { px = e.clientX; py = e.clientY; frame ||= requestAnimationFrame(aim); };

/** Follows the mouse, or the finger. One listener for the whole page. */
export function watchPointer(w: Watcher) {
  if (!watchers.size) {
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", move, { passive: true });
  }
  watchers.add(w);
  return () => {
    watchers.delete(w);
    if (watchers.size) return;
    removeEventListener("pointermove", move);
    removeEventListener("pointerdown", move);
  };
}
