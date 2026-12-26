import type { Metadata } from "next";
import { Character } from "@/components/Character";
import { Poster } from "@/components/Doc";
import { GetApp, Pill } from "@/components/ui";
import { CAST } from "@/lib/cast";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About", description: "Why we’re making Wobble, and what we think AI for kids should be like.", alternates: { canonical: "/about" } };

const beliefs = [
  { title: "Questions are the good bit", text: "Friends answer, then ask something back. The goal is a kid who keeps wondering, not one who stops at the first answer.", bg: "bg-yellow", friend: "bloo" as const },
  { title: "Talking comes first", text: "Kids can ask brilliant questions long before they can spell them. So Wobble starts with a voice, not a keyboard.", bg: "bg-pink" },
  { title: "Parents aren’t locked out", text: "You can read every chat, set the time and pick the topics. If AI talks to your kid, you should know what it says.", bg: "bg-mint" },
  { title: "Stopping is fine", text: "There are no streaks, no points and no begging to stay. When time’s up, friends say bye.", bg: "bg-sky", friend: "nox" as const },
];

export default function About() {
  return (
    <>
      <Poster title="Made for the why years" lead="Why is the sky blue? Why do worms wiggle? Why, why, why?" friend="sprout" bg="#FFD21F" />
      <div className="wrap py-16 md:py-24">
        <p className="max-w-4xl text-2xl leading-snug font-bold text-pretty md:text-4xl">Most AI is built for grown-ups at a keyboard. Kids get a grey box and a lot of text. We’re making something they can talk to: six silly friends, big answers in small words, and parents who can see it all.</p>
        <h2 className="display mt-20 text-[clamp(2.8rem,7vw,6.5rem)]">What we believe</h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-6 md:gap-5">
          {beliefs.map((b, i) => (
            <li key={b.title} className={`relative overflow-hidden rounded-[2.5rem] p-7 md:p-10 ${b.bg} ${i % 3 === 0 ? "md:col-span-4 md:min-h-80 md:pr-72" : "md:col-span-2"}`}>
              <h3 className="display text-3xl md:text-4xl lg:text-5xl">{b.title}</h3>
              <p className="mt-5 max-w-md text-pretty">{b.text}</p>
              {b.friend && <Character id={b.friend} asleep={b.friend === "nox"} open={b.friend === "nox" ? 0 : 0.5} look={[-0.7, 0.2]} className="mt-6 -mb-12 ml-auto w-44 md:absolute md:right-10 md:bottom-0 md:-mb-10 md:w-52" />}
            </li>
          ))}
        </ul>
        <h2 className="display mt-20 text-[clamp(2.3rem,7vw,6.5rem)] md:mt-28">Made by <span translate="no">{site.maker.name}</span></h2>
        <p className="mt-6 max-w-xl text-xl font-bold text-pretty md:text-2xl">Wobble is a {site.maker.name} app. See what else we make.</p>
        <Pill href={site.maker.url} className="mt-8">Visit skordlabs.com</Pill>
      </div>
      <section className="overflow-hidden bg-cobalt text-white">
        <div className="wrap pt-20 md:pt-28">
          <h2 className="display text-[clamp(3rem,8vw,7.5rem)]">Come say hi.</h2>
          <GetApp fill="yellow" className="mt-8" />
          <div aria-hidden className="mt-12 -mb-4 grid grid-cols-3 items-end gap-3 md:grid-cols-5 md:gap-6">
            {CAST.filter((c) => c.id !== "bloo").map((c, i) => <Character key={c.id} id={c.id} open={i % 2 ? 0.2 : 0.7} className={`rise w-full ${i > 2 ? "hidden md:block" : ""}`} />)}
          </div>
        </div>
      </section>
    </>
  );
}
