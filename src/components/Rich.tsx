import Link from "next/link";
import { Fragment } from "react";

const link = "font-bold underline decoration-2 underline-offset-4 hover:bg-yellow";

/** Plain text with [links](/like-this). */
export function Rich({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!m) return <Fragment key={i}>{part}</Fragment>;
    return m[2].startsWith("/") ? <Link key={i} href={m[2]} className={link}>{m[1]}</Link> : <a key={i} href={m[2]} className={link}>{m[1]}</a>;
  });
}
