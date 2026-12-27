"use client";
import { useRef, useState } from "react";
import { Rich } from "./Rich";
import { Phone } from "./ui";

const WORRIES = [
  { q: "Will it act like a real friend?", a: "No. It says it’s a computer at the first chat of every day, and any time your kid asks. It never says it misses them, loves them or wants them to stay.", screen: "hello", alt: "Bloo says: I’m a computer character, not a real person. I can get things wrong, so ask a grown-up about big stuff.", bg: "bg-yellow" },
  { q: "Will my kid get hooked?", a: "We left out the tricks. There are no streaks, prizes or “come back” messages. You set the minutes, and when they’re up, the character says night night.", screen: "time-up", alt: "Nox, asleep. The screen says: Night night. That’s all our time for today. Tell someone the best thing you learned!", bg: "bg-lilac" },
  { q: "What if it says something wrong?", a: "Sometimes it will. AI makes mistakes, and the characters say so. You can read the answers and report a bad one. A person reads your report and emails you back.", screen: "report", alt: "The report screen asks: What was wrong? The choices are unsafe, too grown-up, wrong, rude or scary, and something else.", bg: "bg-mint" },
  { q: "What if my kid is sad?", a: "The character is kind, keeps it short and points them to a grown-up. The chat is marked “Worth a look” for you, with an easy question to ask your kid.", screen: "chat", alt: "A saved chat. A kid says a friend didn’t play with them. Puddle suggests a hug from a real person and asks if a grown-up is near. Below, it says: You could ask Mia, who did you play with today?", bg: "bg-pink" },
  { q: "Who can hear my kid?", a: "Nobody. The phone turns their voice into words, and the sound stays there. The words go to our AI company, Anthropic, and are saved for you for 90 days. [See everything we collect](/privacy).", screen: "consent", alt: "The consent screen asks a parent: Is this OK with you? It says kids talk to AI, words go to Anthropic, and chats are saved for 90 days.", bg: "bg-sky" },
];

export function Worries() {
  const [at, setAt] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const go = (i: number) => { const n = (i + WORRIES.length) % WORRIES.length; setAt(n); tabs.current[n]?.focus(); };
  const keys = (e: React.KeyboardEvent) => {
    const to = { ArrowDown: at + 1, ArrowRight: at + 1, ArrowUp: at - 1, ArrowLeft: at - 1, Home: 0, End: WORRIES.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    go(to);
  };
  const w = WORRIES[at];
  return (
    <div className="mt-12 grid gap-4 md:mt-16 lg:grid-cols-[1fr_1.35fr] lg:gap-5">
      <div role="tablist" aria-label="Worries" aria-orientation="vertical" onKeyDown={keys} className="flex flex-col gap-2.5">
        {WORRIES.map((x, i) => (
          <button key={x.q} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`worry-${i}`} aria-selected={i === at} aria-controls="worry-answer" tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)}
            className={`flex min-h-16 flex-1 items-center rounded-[1.75rem] px-6 py-4 text-left text-xl font-black text-balance transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.98] md:text-2xl ${i === at ? "bg-ink text-white" : "bg-white hover:bg-yellow"}`}>{x.q}</button>
        ))}
      </div>
      <div role="tabpanel" id="worry-answer" aria-labelledby={`worry-${at}`} className={`grid items-start gap-8 overflow-hidden rounded-[2.5rem] px-6 pt-8 sm:grid-cols-[1.15fr_1fr] md:h-[36rem] md:px-10 md:pt-12 ${w.bg}`}>
        <p key={at} className="pop min-h-52 text-xl font-bold text-pretty sm:min-h-0 md:text-[1.65rem] md:leading-snug"><Rich text={w.a} /></p>
        <Phone key={w.screen} screen={w.screen} alt={w.alt} className="pop mx-auto -mb-[75%] w-full max-w-72 sm:mb-0 sm:max-w-none" />
      </div>
    </div>
  );
}
