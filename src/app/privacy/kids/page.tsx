import type { Metadata } from "next";
import { Toy } from "@/components/Toy";
import { Pill } from "@/components/ui";
import type { CharacterId } from "@/lib/cast";
import { getCharacter } from "@/lib/cast";
import { art } from "@/lib/art";

export const metadata: Metadata = { title: "Privacy for kids", description: "What Wobble remembers and who can see it, in words for kids.", alternates: { canonical: "/privacy/kids" } };

const facts: { id: CharacterId; title: string; text: string }[] = [
  { id: "bloo", title: "I’m a computer.", text: "I’m not a person and I’m not alive. I’m a character on a computer." },
  { id: "puddle", title: "I write down our chats.", text: "Your phone turns your voice into words. I save the words for 90 days, but never the sound of your voice." },
  { id: "sprout", title: "Your grown-up can read them.", text: "They have a secret number that opens our chats. That helps them keep you safe." },
  { id: "nox", title: "Some things stay with you.", text: "Don’t tell me your whole name, where you live, your school or your passwords." },
  { id: "zizi", title: "I get things wrong.", text: "Sometimes I mix things up! If something sounds funny, ask a grown-up." },
  { id: "tumble", title: "You can wipe it all.", text: "Want our chats gone? Ask your grown-up. They can delete them." },
];

export default function KidsPrivacy() {
  return (
    <>
      <div className="bg-ink pt-32 pb-12 text-white md:pt-40 md:pb-16" style={art("mix", "ink")}>
        <div className="wrap">
          <h1 className="display text-[clamp(3.6rem,11vw,10.5rem)]">Privacy, but for kids.</h1>
          <p className="mt-6 max-w-xl text-xl font-bold text-pretty md:text-2xl">Six things to know. You can read them with a grown-up.</p>
        </div>
      </div>
      <ul>
        {facts.map((f, i) => (
          <li key={f.id} className="overflow-hidden" style={{ backgroundColor: getCharacter(f.id).bg, ...art(f.id) }}>
            <div className={`wrap flex flex-col items-center gap-8 pt-16 md:gap-20 md:pt-24 ${i % 2 ? "md:flex-row-reverse" : "md:flex-row"}`}>
              <div className="w-full flex-1 md:pb-24">
                <h2 className="display text-[clamp(2.8rem,6.6vw,6.5rem)]">{f.title}</h2>
                <p className="mt-6 max-w-lg text-2xl leading-snug font-bold text-pretty md:text-3xl">{f.text}</p>
              </div>
              <Toy id={f.id} className="rise w-56 shrink-0 self-end md:w-88" />
            </div>
          </li>
        ))}
      </ul>
      <div className="bg-paper py-16" style={art("mix", "paper")}>
        <div className="wrap"><p className="mb-5 text-2xl font-black">Grown-ups, the full version is here.</p><Pill href="/privacy">Privacy policy</Pill></div>
      </div>
    </>
  );
}
