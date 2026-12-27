"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { SpeakerHighIcon, StopIcon } from "@phosphor-icons/react";
import { getCharacter, type CharacterId } from "@/lib/cast";
import { Toy } from "./Toy";

const asks: { id: CharacterId; q: string; a: string }[] = [
  { id: "bloo", q: "Why does the moon follow our car?", a: "It only looks that way. The moon is so far off that when your car moves, the moon hardly seems to move at all." },
  { id: "sprout", q: "Do snails have teeth?", a: "They have thousands! They’re teeny tiny, and they sit on the tongue like a scratchy ribbon." },
  { id: "nox", q: "Why do we dream?", a: "Nobody knows for sure, not even scientists. One idea is that your brain is tidying up the day. What did you dream about last?" },
  { id: "puddle", q: "What makes a rainbow?", a: "Sunlight has lots of colours hiding inside. When it goes through raindrops, the drops bend the light and all the colours spread out." },
  { id: "tumble", q: "Tell me a silly joke", a: "What do you call a sleeping dinosaur? A dino-snore!" },
];

const never = () => () => {};

export function Talk() {
  const [at, setAt] = useState(0);
  const [talking, setTalking] = useState(false);
  const [voice, setVoice] = useState(false);
  const canSpeak = useSyncExternalStore(never, () => "speechSynthesis" in window, () => false);
  const current = useRef<SpeechSynthesisUtterance>(undefined);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const { id, a } = asks[at];

  const hush = () => {
    clearTimeout(timer.current);
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    setTalking(false);
    setVoice(false);
  };
  useEffect(() => () => { clearTimeout(timer.current); if ("speechSynthesis" in window) speechSynthesis.cancel(); }, []);

  const ask = (i: number) => {
    hush();
    setAt(i);
    setTalking(true);
    timer.current = setTimeout(() => setTalking(false), 2600);
  };
  const say = () => {
    hush();
    const words = new SpeechSynthesisUtterance(a);
    words.lang = "en";
    words.pitch = 1.4;
    // A cancelled voice also ends, so only the newest one may close the mouth.
    words.onend = words.onerror = () => { if (current.current === words) { setTalking(false); setVoice(false); } };
    current.current = words;
    setTalking(true);
    setVoice(true);
    speechSynthesis.speak(words);
  };
  const who = getCharacter(id);

  return (
    <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
      <div role="group" aria-label="Questions to ask" className="flex flex-col gap-3">
        {asks.map((x, i) => (
          <button key={x.q} type="button" aria-pressed={i === at} onClick={() => ask(i)} className={`flex min-h-20 items-center gap-4 rounded-[2rem] px-5 py-3 text-left text-xl font-bold transition-[transform,background-color] duration-150 ease-out active:scale-[0.98] ${i === at ? "bg-ink text-white" : "bg-white hover:bg-yellow"}`}>
            <span className="pointer-events-none grid size-14 shrink-0 place-items-end overflow-hidden rounded-2xl" style={{ background: getCharacter(x.id).bg }}><Toy id={x.id} shadow={false} className="mx-auto -mb-1 w-12" /></span>
            {x.q}
          </button>
        ))}
      </div>
      <div className="relative flex min-h-[34rem] flex-col justify-between overflow-hidden rounded-[2.5rem] pt-6 md:pt-10" style={{ background: id === "sprout" ? "#FFA9E3" : who.bg }}>
        <div className="mx-5 rounded-[2rem] bg-white p-6 md:mx-10 md:p-8">
          <p aria-live="polite" className="min-h-36 text-xl font-bold text-pretty md:min-h-28 md:text-2xl"><span className="sr-only">{who.name} says: </span>{a}</p>
          {canSpeak && (
            <button type="button" onClick={voice ? hush : say} className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-5 font-bold text-white transition-transform duration-150 ease-out active:scale-[0.97]">
              {voice ? <StopIcon size={20} weight="fill" aria-hidden /> : <SpeakerHighIcon size={20} weight="bold" aria-hidden />}
              {voice ? "Stop" : "Hear it out loud"}
            </button>
          )}
        </div>
        <Toy key={id} id={id} mood={talking ? "talking" : "idle"} className="arrive mx-auto -mb-1 w-60 md:w-76" />
      </div>
    </div>
  );
}
