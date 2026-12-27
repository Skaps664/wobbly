"use client";
import { useRef } from "react";
import { CAST, type CharacterId } from "@/lib/cast";
import { Toy, type ToyHandle } from "./Toy";

export function Cast() {
  const toys = useRef<Partial<Record<CharacterId, ToyHandle | null>>>({});
  return (
    <ul className="mt-12 grid grid-cols-2 gap-3 md:mt-16 md:grid-cols-3 md:gap-5">
      {CAST.map((c) => (
        <li key={c.id} onPointerEnter={(e) => { if (e.pointerType === "mouse") { toys.current[c.id]?.poke(); toys.current[c.id]?.cheer(1600); } }} className="relative flex flex-col overflow-hidden rounded-[2rem] text-ink md:rounded-[2.5rem]" style={{ background: c.bg }}>
          <div className="p-4 md:p-7 md:pb-0">
            <h3 translate="no" className="display text-[clamp(min(1.9rem,7.8vw),4.6vw,4.4rem)]">{c.name}</h3>
            <p className="mt-2 font-bold md:text-xl">{c.tagline}</p>
            <p className="mt-1 hidden text-pretty md:block">{c.about}</p>
          </div>
          <Toy ref={(t) => { toys.current[c.id] = t; }} id={c.id} className="mx-auto mt-auto mb-1 w-[84%] md:w-[72%]" />
        </li>
      ))}
    </ul>
  );
}
