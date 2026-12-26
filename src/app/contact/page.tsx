import type { Metadata } from "next";
import { Poster } from "@/components/Doc";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { mail, site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: "Email the people behind Wobble.", alternates: { canonical: "/contact" } };

const reasons = [
  { title: "Something unsafe", text: "A character said something wrong or worrying. We read these first.", subject: "Safety report", bg: "bg-tomato", wide: true },
  { title: "Help with the app", text: "Setup, PINs, sound or anything stuck.", subject: "Help with the app", bg: "bg-yellow" },
  { title: "Your data", text: "See it, fix it or delete it.", subject: "Privacy request", bg: "bg-lilac" },
  { title: "Anything else", text: "Ideas, press, schools or a very good joke.", subject: "Hello", bg: "bg-mint", wide: true },
];

export default function Contact() {
  return (
    <>
      <Poster title="Talk to us" lead="Real people read these. No characters." friend="puddle" bg="#8AD8FF" />
      <div className="wrap py-16 md:py-24">
        <ul className="grid gap-4 md:grid-cols-6 md:gap-5">
          {reasons.map((r) => (
            <li key={r.title} className={r.wide ? "md:col-span-4" : "md:col-span-2"}>
              <a href={mail(r.subject)} className={`group flex h-full min-h-60 flex-col rounded-[2.5rem] p-7 transition-transform duration-150 ease-out active:scale-[0.98] md:p-10 ${r.bg}`}>
                <h2 className="display text-4xl lg:text-5xl">{r.title}</h2>
                <p className="mt-4 mb-6 max-w-sm font-bold text-pretty">{r.text}</p>
                <span className="mt-auto inline-flex items-center gap-2 font-bold underline decoration-2 underline-offset-4">Write an email <ArrowRightIcon size={20} weight="bold" aria-hidden className="transition-transform duration-200 ease-out group-hover:translate-x-1" /></span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-2xl text-xl font-bold text-pretty">All of these go to <a href={mail("Hello")} className="underline decoration-2 underline-offset-4 hover:bg-yellow">{site.email}</a>. In an emergency, call your local emergency number. We can’t send help.</p>
      </div>
    </>
  );
}
