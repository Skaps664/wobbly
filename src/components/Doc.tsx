import type { CharacterId } from "@/lib/cast";
import { site } from "@/lib/site";
import { Rich } from "./Rich";
import { Toy } from "./Toy";
import { art } from "@/lib/art";

/** A string is a paragraph, a list of strings is a bullet list. */
export type Section = { id: string; title: string; body: (string | string[])[] };
export type DocPage = { title: string; description: string; short: string[]; sections: Section[]; who: CharacterId; bg: string; onDark?: boolean; legal?: boolean };

export function Poster({ title, lead, who, bg, onDark }: { title: string; lead?: string; who: CharacterId; bg: string; onDark?: boolean }) {
  return (
    <div className="overflow-hidden" style={{ backgroundColor: bg, ...art(who, onDark ? "deep" : "soft") }}>
      <div className={`wrap grid items-end gap-8 pt-32 md:grid-cols-[1fr_auto] md:pt-40 ${onDark ? "text-white" : ""}`}>
        <div className="pb-4 md:pb-16">
          <h1 className="display text-[clamp(3.2rem,8.6vw,8.5rem)] [overflow-wrap:anywhere] hyphens-none">{title}</h1>
          {lead && <p className="mt-6 max-w-xl text-xl font-bold text-pretty md:text-2xl">{lead}</p>}
        </div>
        <Toy id={who} className="arrive ml-auto w-40 md:w-72" />
      </div>
    </div>
  );
}

/** Says these pages describe an app that isn't out yet. Goes away with the App Store link. */
export function NotYet({ className = "" }: { className?: string }) {
  return site.appStoreUrl ? null : <p className={`rounded-[2rem] bg-yellow p-6 font-bold text-pretty ${className}`}>Wobble isn’t out yet. This is how it will work when it launches.</p>;
}

export function Doc({ doc }: { doc: DocPage }) {
  return (
    <article>
      <Poster title={doc.title} who={doc.who} bg={doc.bg} onDark={doc.onDark} />
      <div className="wrap grid gap-10 py-16 md:py-24 lg:grid-cols-[18rem_1fr] lg:gap-20">
        <nav aria-label="On this page" className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="font-black">On this page</h2>
          <ul className="mt-2">
            {doc.sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="inline-block py-1.5 decoration-2 underline-offset-4 hover:underline">{s.title}</a></li>)}
          </ul>
        </nav>
        <div className="max-w-[44rem] min-w-0">
          {doc.legal && site.policiesAreDrafts && (
            <p className="mb-6 rounded-[2rem] bg-yellow p-6 font-bold">This is a draft. We’ll finish it and have it checked before Wobble launches.</p>
          )}
          {!doc.legal && <NotYet className="mb-6" />}
          <div className="rounded-[2rem] bg-white p-6 md:p-9">
            <h2 className="display text-3xl md:text-4xl">The short version</h2>
            <ul className="mt-5 flex list-disc flex-col gap-2.5 pl-5 text-xl font-bold marker:text-cobalt">{doc.short.map((x) => <li key={x} className="text-pretty">{x}</li>)}</ul>
          </div>
          {doc.legal && <p className="mt-6">{site.policyDate ? `In force from ${site.policyDate}.` : "We’ll add the start date at launch."}</p>}
          {doc.sections.map((s) => (
            <section key={s.id} id={s.id} className="mt-14">
              <h2 className="text-3xl leading-tight font-black tracking-tight text-balance md:text-4xl">{s.title}</h2>
              {s.body.map((b, i) => typeof b === "string"
                ? <p key={i} className="mt-4 leading-relaxed text-pretty"><Rich text={b} /></p>
                : <ul key={i} className="mt-4 flex list-disc flex-col gap-2 pl-5 leading-relaxed marker:text-cobalt">{b.map((x) => <li key={x}><Rich text={x} /></li>)}</ul>)}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
