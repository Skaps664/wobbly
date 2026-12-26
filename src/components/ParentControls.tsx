"use client";
import { useState } from "react";
import { MinusIcon, PlusIcon } from "@phosphor-icons/react";
import { Character } from "./Character";

const round = "grid size-12 place-items-center rounded-full bg-white sm:max-md:size-14 lg:size-14 text-ink transition-transform duration-150 ease-out active:scale-90 disabled:opacity-40";

export function DailyLimit() {
  const [min, setMin] = useState(30);
  const used = 10;
  const by = (d: number) => setMin((m) => Math.min(120, Math.max(10, m + d)));
  return (
    <div className="relative mt-auto pt-6">
      <Character id="nox" asleep={min <= used} open={0.3} look={[-0.2, 0.9]} className="mx-auto -mb-20 w-64 md:-mb-16 md:w-72" />
      <div className="relative rounded-[2rem] bg-cobalt p-6 text-white">
        <p className="flex items-end gap-2 text-lg font-bold md:max-lg:text-base"><span className="display text-6xl md:max-lg:text-5xl">{used}</span> of {min} minutes today</p>
        <div aria-hidden className="mt-4 h-4 overflow-hidden rounded-full bg-cobalt-deep"><div className="h-full w-full origin-left rounded-full bg-yellow transition-transform duration-300 ease-out" style={{ transform: `translateX(${(used / min) * 100 - 100}%)` }} /></div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <span className="font-bold">Daily limit</span>
          <div className="flex items-center gap-1 lg:gap-3">
            <button type="button" aria-label="5 minutes less" disabled={min === 10} onClick={() => by(-5)} className={round}><MinusIcon size={22} weight="bold" aria-hidden /></button>
            <output className="w-20 text-center text-xl font-bold tabular-nums">{min} min</output>
            <button type="button" aria-label="5 minutes more" disabled={min === 120} onClick={() => by(5)} className={round}><PlusIcon size={22} weight="bold" aria-hidden /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Topics() {
  const [off, setOff] = useState(["Scary stories", "Fighting"]);
  return (
    <div role="group" aria-label="Topics to avoid" className="mt-8 flex flex-wrap gap-2.5">
      {["Scary stories", "News", "Fighting", "Potty jokes"].map((t) => {
        const on = off.includes(t);
        return <button key={t} type="button" aria-pressed={on} onClick={() => setOff(on ? off.filter((x) => x !== t) : [...off, t])} className={`min-h-14 rounded-[1.25rem] px-5 text-lg font-bold transition-[transform,background-color] duration-150 ease-out active:scale-95 ${on ? "bg-ink text-white" : "bg-white hover:bg-yellow"}`}>{t}</button>;
      })}
    </div>
  );
}
