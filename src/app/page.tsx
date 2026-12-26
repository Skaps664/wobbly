import type { Metadata } from "next";
import { Character } from "@/components/Character";
import { Faq } from "@/components/Faq";
import { DailyLimit, Topics } from "@/components/ParentControls";
import { Talk } from "@/components/Talk";
import { GetApp, Phone, Pill } from "@/components/ui";
import { CAST } from "@/lib/cast";
import { topFaq } from "@/lib/faq";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const big = "display text-[clamp(min(3.4rem,14.5vw),10.4vw,10rem)]";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-cobalt text-white">
        <div className="wrap relative flex min-h-[min(100svh,64rem)] flex-col pt-28 md:pt-32">
          <h1 className="display text-[clamp(4rem,19.5vw,7.5rem)] sm:text-[clamp(5rem,13.4vw,12.4rem)]">
            <span className="block sm:inline">Kids</span> <span className="block sm:inline">learn</span> <span className="block whitespace-nowrap">with AI.</span>
          </h1>
          <div className="relative z-10 mt-7 max-w-md md:mt-9">
            <p className="text-xl font-bold text-pretty md:text-2xl">They ask big questions out loud. Silly friends talk back.</p>
            <GetApp fill="yellow" className="mt-7" />
          </div>
          <div aria-hidden className="mt-auto flex h-72 items-end justify-end sm:absolute sm:right-8 sm:bottom-0 sm:mt-0 sm:h-auto">
            <Character id="sprout" look={[0.6, -0.4]} open={0.5} className="arrive absolute -left-6 -mb-6 w-40 sm:static sm:-mr-10 sm:w-[17vw] sm:max-w-72" />
            <Character id="tumble" look={[-0.5, -0.4]} open={0.9} className="arrive -mr-4 -mb-6 w-64 [animation-delay:80ms] sm:w-[41vw] sm:max-w-[42rem]" />
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-yellow">
        <div className="wrap grid items-end gap-12 pt-20 md:grid-cols-[1.5fr_1fr] md:pt-32">
          <div className="self-start md:pb-32">
            <h2 className={big}>Let kids ask out loud.</h2>
            <p className="mt-8 max-w-md text-xl font-bold text-pretty md:text-2xl">They tap the microphone and talk. No typing and no reading needed.</p>
          </div>
          <Phone screen="listen" alt="Puddle, a pink character with big eyes, listening on the talk screen. The words say: I’m all ears." className="rise mx-auto -mb-[38%] w-full max-w-sm" />
        </div>
      </section>

      <section className="bg-sky py-20 md:py-32">
        <div className="wrap">
          <h2 className={big}>Friends that talk back.</h2>
          <p className="mt-8 max-w-xl text-xl font-bold text-pretty md:text-2xl">Tap a question to try it. We wrote these sample answers. In the app, AI answers.</p>
          <Talk />
        </div>
      </section>

      <section className="bg-ink py-20 text-white md:py-32">
        <div className="wrap">
          <h2 className={big}>Pick a pal.</h2>
          <ul className="mt-12 grid grid-cols-2 gap-3 md:mt-16 md:grid-cols-3 md:gap-5">
            {CAST.map((c) => (
              <li key={c.id} className="hop-host relative flex flex-col overflow-hidden rounded-[2rem] text-ink md:rounded-[2.5rem]" style={{ background: c.bg }}>
                <div className="p-4 md:p-7">
                  <h3 translate="no" className="display text-[clamp(min(1.9rem,7.8vw),4.6vw,4.4rem)]">{c.name}</h3>
                  <p className="mt-2 font-bold md:text-xl">{c.tagline}</p>
                  <p className="mt-1 hidden text-pretty md:block">{c.about}</p>
                </div>
                <div className="hop mt-auto"><Character id={c.id} open={0.35} className="mx-auto -mb-2 w-[80%] md:w-[84%]" /></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="overflow-hidden bg-pink">
        <div className="wrap grid gap-12 pb-20 md:grid-cols-[1fr_1.5fr] md:gap-16 md:pb-32">
          <Phone screen="love" alt="Sprout asks: what do you love? Space, drawing and robots are picked from a list of topics." className="mx-auto -mt-[45%] w-full max-w-sm" />
          <div className="self-end">
            <h2 className={big}>Topics they love.</h2>
            <p className="mt-8 max-w-md text-xl font-bold text-pretty md:text-2xl">Dinosaurs, robots, magic or football. Kids choose, and their friends bring it up.</p>
          </div>
        </div>
      </section>

      <section id="parents" className="bg-paper py-20 md:py-32">
        <div className="wrap">
          <h2 className={big}>You stay in charge.</h2>
          <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 md:gap-5">
            <div className="flex flex-col overflow-hidden rounded-[2.5rem] bg-green px-6 pt-8 text-white md:row-span-2 md:px-12 md:pt-12">
              <h3 className="display text-[clamp(2.6rem,5vw,5rem)]">You see every chat.</h3>
              <p className="mt-5 max-w-sm text-xl font-bold text-pretty">Chats are saved as text, behind a PIN only you know.</p>
              <Phone screen="parent" alt="The grown-ups’ area with Mia’s chats, today’s minutes and a chat marked worth a look." className="mx-auto mt-12 -mb-24 w-full max-w-md" />
            </div>
            <div className="flex flex-col overflow-hidden rounded-[2.5rem] bg-lilac px-6 pt-8 pb-6 md:p-10">
              <h3 className="display mb-8 text-[clamp(2.6rem,5vw,5rem)]">Set a daily limit.</h3>
              <DailyLimit />
            </div>
            <div className="rounded-[2.5rem] bg-mint px-6 py-8 md:p-10">
              <h3 className="display text-[clamp(2.6rem,5vw,5rem)]">Pick what to avoid.</h3>
              <p className="mt-5 max-w-sm text-xl font-bold text-pretty">Friends change the subject when these come up.</p>
              <Topics />
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-lilac">
        <div className="wrap grid items-end gap-10 pt-20 md:grid-cols-[1.6fr_1fr] md:pt-32">
          <div className="pb-4 md:pb-32">
            <h2 className={big}>Our promises.</h2>
            <ul className="mt-10 grid gap-x-10 gap-y-6 text-2xl font-black text-balance sm:grid-cols-2 md:text-3xl">
              {["No ads. Not one.", "We never sell your kid’s data.", "Friends never pretend to be human.", "Big feelings go to a real grown-up.", "Voice recordings aren’t kept.", "Delete everything when you like."].map((p) => <li key={p}>{p}</li>)}
            </ul>
            <Pill href="/safety" className="mt-12">How we keep kids safe</Pill>
          </div>
          <Character id="bloo" open={0.5} look={[-0.7, -0.3]} className="rise mx-auto -mb-6 w-72 md:w-full md:max-w-md" />
        </div>
      </section>

      <section className="bg-paper py-20 md:py-32">
        <div className="wrap max-w-5xl">
          <h2 className={big}>Good to know.</h2>
          <div className="mt-12"><Faq items={topFaq} /></div>
          <Pill href="/help" className="mt-8">See all questions</Pill>
        </div>
      </section>

      <section className="overflow-hidden bg-tomato">
        <div className="wrap pt-20 md:pt-32">
          <h2 className={big}>What will they ask first?</h2>
          <GetApp className="mt-10" />
          <div aria-hidden className="mt-14 -mb-4 grid grid-cols-3 items-end gap-2 md:grid-cols-5 md:gap-6">
            {CAST.filter((c) => c.id !== "tumble").map((c, i) => <Character key={c.id} id={c.id} open={i % 2 ? 0.7 : 0.2} className={`rise w-full ${i > 2 ? "hidden md:block" : ""}`} />)}
          </div>
        </div>
      </section>
    </>
  );
}
