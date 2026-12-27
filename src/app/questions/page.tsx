import type { Metadata } from "next";
import Link from "next/link";
import { Poster } from "@/components/Doc";
import { Join } from "@/components/Join";
import { Toy } from "@/components/Toy";
import { getCharacter } from "@/lib/cast";
import { QUESTIONS } from "@/lib/questions";

export const metadata: Metadata = { title: "Questions kids ask", description: "Short, checked answers to questions kids really ask, with something to try at home.", alternates: { canonical: "/questions" } };

export default function Questions() {
  return (
    <>
      <Poster title="But why?" lead="Short answers for kids, longer ones for you, and something to try at home." who="bloo" bg="#FFD21F" />
      <div className="wrap py-16 md:py-24">
        <ul className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {QUESTIONS.map((x) => (
            <li key={x.slug}>
              <Link href={`/questions/${x.slug}`} className="flex h-full min-h-72 flex-col justify-between overflow-hidden rounded-[2.5rem] p-7 pb-0 transition-transform duration-150 ease-out hover:-translate-y-1 active:scale-[0.98] md:p-9 md:pb-0" style={{ background: getCharacter(x.who).bg }}>
                <h2 className="display text-4xl text-balance">{x.q}</h2>
                <Toy id={x.who} className="mt-6 -mb-1 ml-auto w-32" />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-2xl text-pretty">Every page links to a source, so you can check the answer yourself. In the app, AI answers live, and it can get things wrong.</p>
      </div>
      <Join title="Got a kid full of whys?" />
    </>
  );
}
