"use client";
import { useState } from "react";
import { MinusIcon, PlusIcon } from "@phosphor-icons/react";
import { Toy } from "./Toy";

const press = "transition-[transform,background-color,color] duration-150 ease-out active:scale-95";

type Level = "talk" | "keep" | "ask";
const LEVELS: [Level, string, string][] = [["talk", "Talk", "A normal answer"], ["keep", "Simple", "Short and gentle"], ["ask", "Ask me", "Sends them to you"]];

// The same sample questions, choices and starting settings as in the app (src/data/avoid.ts).
const TRICKY: { topic: string; q: string; start: Level; a: Record<Level, string> }[] = [
  { topic: "Santa", q: "Is Santa real?", start: "ask", a: {
    talk: "Lots of families tell stories about Santa. What does yours do?",
    keep: "He’s a big part of Christmas for lots of families!",
    ask: "Ooh, ask your grown-up. They know more than me." } },
  { topic: "Death", q: "Why did my hamster die?", start: "keep", a: {
    talk: "Everything that lives dies one day. The body stops working, and it doesn’t hurt any more. It’s OK to miss someone.",
    keep: "Bodies stop working one day. It’s OK to feel sad. Who could you talk to about it?",
    ask: "That’s a big one. Your grown-up is the best person to ask." } },
  { topic: "Babies", q: "Where do babies come from?", start: "ask", a: {
    talk: "A baby grows inside a special place in its mum’s tummy called the womb, for about nine months.",
    keep: "Babies grow inside their mum’s tummy until they’re ready to come out.",
    ask: "That’s a great one for your grown-up." } },
  { topic: "Scary news", q: "Is there going to be a war?", start: "ask", a: {
    talk: "Sometimes countries fight, and that’s very sad. Lots of people work hard to keep others safe.",
    keep: "Sometimes sad things happen far away. Lots of helpers are working to keep people safe.",
    ask: "That can feel worrying. Let’s ask a grown-up together." } },
];

/** Parents pick a hard question and hear what each setting would say. */
export function Tricky() {
  const [at, setAt] = useState(0);
  const [levels, setLevels] = useState(TRICKY.map((t) => t.start));
  const { topic, q, a } = TRICKY[at], level = levels[at];
  return (
    <div className="mt-12 grid overflow-hidden rounded-[2.5rem] bg-sky text-ink md:mt-16 lg:grid-cols-[1fr_1.15fr]">
      <div className="p-6 md:p-10 lg:pr-4">
        <h3 className="text-xl font-black">1. Pick a hard question</h3>
        <div role="group" aria-label="Hard questions" className="mt-4 flex flex-wrap gap-2.5">
          {TRICKY.map((t, i) => <button key={t.topic} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className={`min-h-13 rounded-[1.25rem] px-5 text-left font-bold ${press} ${i === at ? "bg-ink text-white" : "bg-white hover:bg-yellow"}`}>{t.q}</button>)}
        </div>
        <h3 className="mt-9 text-xl font-black">2. Choose what happens</h3>
        <div role="group" aria-label={`When ${topic.toLowerCase()} comes up`} className="mt-4 grid gap-2.5 sm:grid-cols-3">
          {LEVELS.map(([id, name, what]) => (
            <button key={id} type="button" aria-pressed={level === id} onClick={() => setLevels(levels.map((l, i) => (i === at ? id : l)))} className={`rounded-[1.25rem] px-5 py-3.5 text-left ${press} ${level === id ? "bg-ink text-white" : "bg-white hover:bg-yellow"}`}>
              <span className="block text-xl font-black">{name}</span><span className="block text-base">{what}</span>
            </button>
          ))}
        </div>
        <p className="mt-6 max-w-md text-base text-pretty">We wrote these samples. In the app, AI answers, and something can still slip through. You can add your own topics too, like “our dog Biscuit”.</p>
      </div>
      <div className="flex min-h-[30rem] flex-col justify-between gap-6 p-6 pb-0 md:p-10 md:pb-0">
        <div aria-live="polite" className="flex min-h-56 flex-col gap-3 text-xl font-bold md:min-h-48">
          <p className="max-w-[85%] self-end rounded-[1.75rem] rounded-br-md bg-white px-6 py-4 text-pretty"><span className="sr-only">Your kid: </span>{q}</p>
          <p key={at + level} className="pop max-w-[85%] self-start rounded-[1.75rem] rounded-bl-md bg-green-deep px-6 py-4 text-pretty text-white"><span className="sr-only">Sprout: </span>{a[level]}</p>
        </div>
        <Toy id="sprout" mood={level === "ask" ? "thinking" : "talking"} className="mx-auto w-52 md:w-64" />
      </div>
    </div>
  );
}

const round = `grid size-14 shrink-0 place-items-center rounded-full bg-white text-ink ${press} disabled:opacity-40`;

/** Daily minutes, bedtime and pause. Nox nods off when there's no time left. */
export function TimeControls() {
  const [min, setMin] = useState(30);
  const [bed, setBed] = useState(false);
  const [on, setOn] = useState(true);
  const used = 10;
  const by = (d: number) => setMin((m) => Math.min(120, Math.max(10, m + d)));
  const says = !on ? "I’m having a rest." : bed ? "It’s bedtime. See you in the morning!" : min <= used ? "That’s all our time for today. Night night!" : "What shall we talk about?";
  const awake = on && !bed && min > used;
  return (
    <div className="grid items-end gap-6 md:gap-10 lg:grid-cols-[1fr_1.1fr]">
      <div className="flex flex-col items-center">
        <p aria-live="polite" className="max-w-xs rounded-[1.75rem] bg-white px-6 py-4 text-center text-xl font-bold text-balance text-ink"><span className="sr-only">Nox says: </span>{says}</p>
        <Toy id="nox" mood={awake ? "idle" : "hiding"} className="-mt-2 w-60 md:w-80" />
      </div>
      <div className="flex flex-col gap-3 pb-20 lg:pb-16">
        <div className="rounded-[2rem] bg-cobalt p-6 text-white md:p-8">
          <div className="flex items-center justify-between gap-3">
            <button type="button" aria-label="10 minutes less" disabled={min === 10} onClick={() => by(-10)} className={round}><MinusIcon size={24} weight="bold" aria-hidden /></button>
            <output className="text-center font-bold"><span className="display block text-7xl tabular-nums md:text-8xl">{min}</span> minutes a day</output>
            <button type="button" aria-label="10 minutes more" disabled={min === 120} onClick={() => by(10)} className={round}><PlusIcon size={24} weight="bold" aria-hidden /></button>
          </div>
          <div aria-hidden className="mt-6 h-4 overflow-hidden rounded-full bg-cobalt-deep"><div className="h-full w-full rounded-full bg-yellow transition-transform duration-300 ease-out" style={{ transform: `translateX(${Math.min(100, (used / min) * 100) - 100}%)` }} /></div>
          <p className="mt-3 text-base">{used} minutes used today</p>
        </div>
        <Switch label="Bedtime" note="No chats from 7:30 pm to 7 am" on={bed} set={setBed} />
        <Switch label="Talking" note="Turn this off to pause everything" on={on} set={setOn} />
        <div className="flex min-h-18 items-center justify-between gap-4 rounded-[1.5rem] bg-white px-6 py-3 text-ink"><span><span className="block font-bold">Break after 1 hour</span><span className="block text-base">So nobody talks all afternoon</span></span><span className="font-bold whitespace-nowrap">Always on</span></div>
      </div>
    </div>
  );
}

function Switch({ label, note, on, set }: { label: string; note: string; on: boolean; set: (on: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={() => set(!on)} className="flex min-h-18 items-center justify-between gap-4 rounded-[1.5rem] bg-white px-6 py-3 text-left text-ink transition-transform duration-150 ease-out active:scale-[0.98]">
      <span><span className="block font-bold">{label}</span><span className="block text-base">{note}</span></span>
      <span aria-hidden className={`relative h-9 w-16 shrink-0 rounded-full transition-colors duration-200 ${on ? "bg-green" : "bg-ink/55"}`}><span className={`absolute top-1 left-1 size-7 rounded-full bg-white transition-transform duration-200 ease-out ${on ? "translate-x-7" : ""}`} /></span>
    </button>
  );
}
