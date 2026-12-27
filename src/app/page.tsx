import type { Metadata } from "next";
import { ProhibitIcon } from "@phosphor-icons/react/dist/ssr";
import { Cast } from "@/components/Cast";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { TimeControls, Tricky } from "@/components/ParentControls";
import { Rich } from "@/components/Rich";
import { Talk } from "@/components/Talk";
import { Toy } from "@/components/Toy";
import { GetApp, Phone, Pill } from "@/components/ui";
import { Waitlist } from "@/components/Waitlist";
import { Worries } from "@/components/Worries";
import { art } from "@/lib/art";
import { CAST } from "@/lib/cast";
import { topFaq } from "@/lib/faq";
import { price, site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const big = "display text-[clamp(min(3.4rem,13vw),10.4vw,10rem)]";
const medium = "display text-[clamp(min(3rem,12vw),7.6vw,7.5rem)]";
const lead = "text-xl font-bold text-pretty md:text-2xl";

const CHAT: [who: "kid" | "bloo", text: string][] = [
  ["kid", "Why does the moon follow our car?"],
  ["bloo", "It only looks that way. The moon is so far off that when your car moves, the moon hardly seems to move at all."],
  ["kid", "Can we drive there?"],
  ["bloo", "If there was a road, it would take about five months without stopping. You’d need a lot of snacks. Who would you bring?"],
  ["kid", "My grandpa"],
];

const JOURNEY = [
  { title: "Your kid talks", text: "The phone turns the sound into words. The sound never leaves the phone." },
  { title: "We check the question", text: "It’s checked against our safety rules and the topics you chose." },
  { title: "AI writes an answer", text: "It gets the words, your kid’s age and what they like. It doesn’t get your email or their saved name." },
  { title: "We check the answer", text: "Nothing is said out loud until it passes. If it doesn’t, the character says a safe line we wrote." },
  { title: "You can read it", text: "It’s saved as text behind your PIN. After 90 days it deletes itself." },
];

const NEVER = ["Show ads", "Sell your kid’s data", "Give prizes for staying longer", "Ask your kid to come back", "Ask them to keep a secret", "Pretend to be human"];

export default function Home() {
  return (
    <>
      <Hero text={<p className={lead}>They ask big questions out loud. Silly characters answer. You can read the chats.</p>} action={<GetApp fill="yellow" />} />

      <section className="overflow-hidden bg-yellow" style={art("mix")}>
        <div className="wrap grid items-end gap-12 pt-20 md:pt-32 lg:grid-cols-[1.25fr_1fr]">
          <div className="self-start lg:pb-32">
            <h2 className={big}>Let kids ask out loud.</h2>
            <p className={`mt-8 max-w-md ${lead}`}>They tap the microphone and talk. No typing and no reading needed. They pick what they love, and the questions follow.</p>
          </div>
          <div className="mx-auto flex w-full max-w-xl items-start gap-4 md:gap-6">
            <Phone screen="home" alt="The main screen. Bloo, a blue character with one big eye, says: Hi Mia, I’m Bloo. There are questions to tap and a Talk to Bloo button." className="rise -mb-[22%] w-1/2" />
            <Phone screen="loves" alt="What do you love? Kids pick from animals, dinosaurs, space, unicorns, football, silly jokes and more." className="rise mt-[18%] -mb-[40%] w-1/2" />
          </div>
        </div>
      </section>

      <section className="bg-sky py-20 md:py-32" style={art("sprout")}>
        <div className="wrap">
          <h2 className={big}>Go on, ask one.</h2>
          <p className={`mt-8 max-w-xl ${lead}`}>Tap a question. We wrote these sample answers. In the app, AI answers.</p>
          <Talk />
          <Pill href="/questions" className="mt-10">More kid questions</Pill>
        </div>
      </section>

      <section className="bg-ink py-20 text-white md:py-32" style={art("mix", "ink")}>
        <div className="wrap">
          <h2 className={big}>Pick a character.</h2>
          <Cast />
        </div>
      </section>

      <section id="parents" className="bg-paper py-20 md:py-32" style={art("mix", "paper")}>
        <div className="wrap">
          <h2 className={big}>Your turn, grown&#8209;ups.</h2>
          <p className={`mt-8 max-w-2xl ${lead}`}>AI and kids is a big deal, and you should ask hard questions too. Here are the ones we’d ask.</p>
          <Worries />
        </div>
      </section>

      <section className="bg-green py-20 text-white md:py-32" style={art("sprout", "deep")}>
        <div className="wrap">
          <h2 className={big}>“Is Santa real?”</h2>
          <p className={`mt-8 max-w-2xl ${lead}`}>Every family answers that one differently. So for ten tricky topics, you choose what happens. Try it.</p>
          <Tricky />
        </div>
      </section>

      <section className="overflow-hidden bg-pink" style={art("puddle")}>
        <div className="wrap grid gap-12 py-20 md:py-32 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <h2 className={medium}>Better than “How was school?”</h2>
            <p className={`mt-8 max-w-lg ${lead}`}>Chats are saved for you as text. Read what they wondered about today, and you’ve got something to talk about at dinner.</p>
            <Phone screen="parent" alt="The grown-ups’ area. Mia used 10 of 30 minutes today, one chat is worth a look, and there are links to chats, time and topics to avoid." className="mx-auto mt-12 -mb-[78%] hidden w-full max-w-sm lg:-mb-[95%] lg:block" />
          </div>
          <figure className="self-start rounded-[2.5rem] bg-paper p-5 md:p-9">
            <figcaption className="flex items-center gap-4 pb-6"><span className="grid size-16 shrink-0 place-items-end overflow-hidden rounded-2xl bg-yellow"><Toy id="bloo" shadow={false} className="mx-auto -mb-1 w-14" /></span><span><span className="block text-xl font-black">Mia and Bloo</span><span className="block text-base">Today, 4:12 pm, 6 minutes</span></span></figcaption>
            <ol className="flex flex-col gap-3">
              {CHAT.map(([who, text]) => <li key={text} className={`max-w-[86%] rounded-[1.75rem] px-6 py-4 text-pretty ${who === "kid" ? "self-end rounded-br-md bg-white font-bold" : "self-start rounded-bl-md bg-cobalt text-white"}`}><span className="sr-only">{who === "kid" ? "Mia: " : "Bloo: "}</span>{text}</li>)}
            </ol>
            <p className="mt-6 rounded-[1.75rem] bg-yellow px-6 py-5 font-bold text-pretty">At dinner: “If we drove to the moon, what snacks would we take?”</p>
          </figure>
        </div>
      </section>

      <section className="overflow-hidden bg-lilac pt-20 md:pt-32" style={art("nox")}>
        <div className="wrap">
          <h2 className={big}>You say when it’s bedtime.</h2>
          <p className={`mt-8 max-w-xl ${lead}`}>Set the minutes, switch on bedtime or pause it all. Go on, these work.</p>
          <div className="mt-12"><TimeControls /></div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-32" style={art("zizi", "paper")}>
        <div className="wrap">
          <h2 className={medium}>What happens to a question</h2>
          <ol className="mt-12 grid gap-3 md:mt-16 md:grid-cols-6 md:gap-4">
            {JOURNEY.map((s, i) => (
              <li key={s.title} className={`flex flex-col rounded-[2rem] p-7 md:min-h-72 md:p-8 ${["bg-yellow md:col-span-2", "bg-mint md:col-span-2", "bg-sky md:col-span-2", "bg-mint md:col-span-3", "bg-pink md:col-span-3"][i]}`}>
                <span aria-hidden className="display text-6xl md:text-7xl">{i + 1}</span>
                <h3 className="mt-5 text-2xl font-black md:mt-auto md:pt-6">{s.title}</h3>
                <p className="mt-2 max-w-md text-pretty">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-3xl font-bold text-pretty"><Rich text="This is how Wobble will work when it launches. We’re still building it, and no check catches everything. Read [how we keep kids safe](/safety) for what AI gets wrong." /></p>
        </div>
      </section>

      <section className="overflow-hidden bg-tomato" style={art("tumble")}>
        <div className="wrap grid items-end gap-10 pt-20 md:grid-cols-[1.7fr_1fr] md:pt-32">
          <div className="pb-4 md:pb-32">
            <h2 className={big}>We’ll never</h2>
            <ul className="mt-10 grid gap-x-10 gap-y-5 text-2xl font-black text-balance sm:grid-cols-2 md:text-3xl">
              {NEVER.map((p) => <li key={p} className="flex gap-3"><ProhibitIcon size={34} weight="bold" aria-hidden className="mt-0.5 shrink-0" />{p}</li>)}
            </ul>
            <Pill href="/safety" className="mt-12">How we keep kids safe</Pill>
          </div>
          <Toy id="zizi" className="rise mx-auto w-64 md:w-full md:max-w-md" />
        </div>
      </section>

      <section id="price" className="bg-yellow py-20 md:py-32" style={art("bloo")}>
        <div className="wrap">
          <h2 className={big}>Try it free for a week.</h2>
          <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 md:gap-5">
            <div className="flex flex-col rounded-[2.5rem] bg-ink p-7 text-white md:p-10">
              <p className="self-start rounded-full bg-yellow px-4 py-1.5 font-bold text-ink">Best value</p>
              <h3 className="mt-6"><span className="display text-[clamp(3.6rem,7vw,6.5rem)]">{price.year}</span> <span className="text-xl font-bold">a year</span></h3>
              <p className="mt-2 text-xl font-bold">That’s about {price.yearByMonth} a month.</p>
            </div>
            <div className="flex flex-col rounded-[2.5rem] bg-white p-7 md:p-10">
              <h3 className="mt-auto"><span className="display text-[clamp(3.6rem,7vw,6.5rem)]">{price.month}</span> <span className="text-xl font-bold">a month</span></h3>
              <p className="mt-2 text-xl font-bold">Stop any time.</p>
            </div>
            <p className="rounded-[2.5rem] bg-paper p-7 text-xl font-bold text-pretty md:p-10 md:text-2xl">Both plans have everything: up to 4 kids, all six characters, saved chats and every control.</p>
            <ol className="flex flex-col justify-center gap-3 rounded-[2.5rem] bg-paper p-7 md:p-10">
              {[["Today", "Free. Everything is open."], ["Day 5", "We email you a reminder."], ["Day 7", "Your first payment, unless you cancelled."]].map(([d, t]) => <li key={d} className="flex gap-5"><span className="w-16 shrink-0 font-black">{d}</span>{t}</li>)}
            </ol>
          </div>
          <p className="mt-7 max-w-3xl text-pretty">Not ready? Your kid can still play three ready-made chats without a plan. These are our planned prices in US dollars. The App Store shows the exact price for your country before you pay. You cancel in your Apple account.</p>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-32" style={art("puddle", "paper")}>
        <div className="wrap max-w-5xl">
          <h2 className={big}>Good to know.</h2>
          <div className="mt-12"><Faq items={topFaq} /></div>
          <Pill href="/help" className="mt-8">See all questions</Pill>
        </div>
      </section>

      <section className="overflow-hidden bg-cobalt text-white" style={art("tumble", "deep")}>
        <div className="wrap pt-20 md:pt-32">
          <h2 className={big}>What will they ask first?</h2>
          {site.appStoreUrl ? <GetApp fill="yellow" className="mt-10" /> : <><p className={`mt-8 max-w-xl ${lead}`}>Wobble is coming to iPhone. Leave your email and we’ll tell you when it’s out.</p><Waitlist /></>}
          <div className="mt-14 -mb-2 grid grid-cols-3 items-end gap-2 md:grid-cols-5 md:gap-6">
            {CAST.filter((c) => c.id !== "bloo").map((c, i) => <Toy key={c.id} id={c.id} className={`rise w-full ${i > 2 ? "hidden md:block" : ""}`} />)}
          </div>
        </div>
      </section>
    </>
  );
}
