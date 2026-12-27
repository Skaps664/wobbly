import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Poster } from "@/components/Doc";
import { Join } from "@/components/Join";
import { getCharacter } from "@/lib/cast";
import { QUESTIONS } from "@/lib/questions";

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => { const { slug } = await params; return QUESTIONS.find((x) => x.slug === slug); };

export const generateStaticParams = () => QUESTIONS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const x = await find(params);
  return x ? { title: `${x.q} An answer for kids`, description: x.kid, alternates: { canonical: `/questions/${x.slug}` } } : { title: "Page not found" };
}

export default async function Page({ params }: Props) {
  const x = await find(params);
  if (!x) notFound();
  const c = getCharacter(x.who), at = QUESTIONS.indexOf(x);
  const more = [1, 2, 3].map((n) => QUESTIONS[(at + n) % QUESTIONS.length]);
  return (
    <>
      <article>
        <Poster title={x.q} who={x.who} bg={c.bg} />
        <div className="wrap grid gap-4 py-16 md:gap-5 md:py-24 lg:grid-cols-2">
          <section className="rounded-[2.5rem] bg-ink p-7 text-white md:p-12 lg:col-span-2">
            <h2 className="text-xl font-black text-yellow">Say this to your kid</h2>
            <p className="mt-4 max-w-4xl text-2xl leading-snug font-bold text-pretty md:text-4xl md:leading-snug">{x.kid}</p>
          </section>
          <section className="rounded-[2.5rem] bg-white p-7 md:p-10">
            <h2 className="display text-3xl md:text-4xl">A bit more for you</h2>
            <p className="mt-5 leading-relaxed text-pretty">{x.grown}</p>
            <p className="mt-6">Check it yourself: <a href={x.source.url} className="font-bold underline decoration-2 underline-offset-4 hover:bg-yellow">{x.source.label}</a></p>
          </section>
          <section className="rounded-[2.5rem] bg-yellow p-7 md:p-10">
            <h2 className="display text-3xl md:text-4xl">{x.tryIt.title}</h2>
            <p className="mt-5 text-xl font-bold text-pretty">{x.tryIt.text}</p>
          </section>
        </div>
      </article>
      <nav aria-labelledby="more" className="wrap pb-20 md:pb-28">
        <h2 id="more" className="display text-4xl md:text-6xl">Ask another one</h2>
        <ul className="mt-8 grid gap-3 md:grid-cols-3 md:gap-5">
          {more.map((m) => <li key={m.slug}><Link href={`/questions/${m.slug}`} className="flex h-full min-h-28 items-center rounded-[2rem] px-7 py-6 text-2xl font-black text-balance transition-transform duration-150 ease-out active:scale-[0.98]" style={{ background: getCharacter(m.who).bg }}>{m.q}</Link></li>)}
        </ul>
        <Link href="/questions" className="mt-8 inline-block py-2 text-xl font-bold underline decoration-2 underline-offset-4 hover:bg-yellow">See all questions</Link>
      </nav>
      <Join title="What will they ask next?" />
    </>
  );
}
