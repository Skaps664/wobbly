import type { Metadata } from "next";
import { NotYet, Poster } from "@/components/Doc";
import { Faq } from "@/components/Faq";
import { Pill } from "@/components/ui";
import { help } from "@/lib/faq";

export const metadata: Metadata = { title: "Help", description: "Answers about setting up Wobble, the grown-ups’ area, privacy and safety.", alternates: { canonical: "/help" } };

export default function Help() {
  return (
    <>
      <Poster title="Need a hand?" lead="Quick answers for grown-ups." who="tumble" bg="#FFA9E3" />
      <div className="wrap max-w-5xl py-16 md:py-24">
        <NotYet className="mb-12" />
        {help.map((g) => (
          <section key={g.title} className="mb-16">
            <h2 className="display mb-6 text-4xl md:text-6xl">{g.title}</h2>
            <Faq items={g.items} />
          </section>
        ))}
        <p className="mb-5 text-2xl font-black">Can’t find it?</p>
        <Pill href="/contact">Contact us</Pill>
      </div>
    </>
  );
}
