import Link from "next/link";
import { footer, site } from "@/lib/site";
import { art } from "@/lib/art";

export function Footer() {
  return (
    <footer className="overflow-hidden bg-ink pt-20 text-white" style={art("nox", "ink")}>
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <p className="col-span-2 max-w-xs md:col-span-1 text-xl font-bold text-pretty">Six silly characters who love big questions.</p>
        {footer.map((g) => (
          <nav key={g.title} aria-label={g.title}>
            <h2 className="mb-3 text-lg font-black text-yellow">{g.title}</h2>
            <ul>{g.links.map(([href, label]) => <li key={href}><Link href={href} className="inline-block py-1.5 decoration-2 underline-offset-4 hover:text-yellow hover:underline">{label}</Link></li>)}</ul>
          </nav>
        ))}
      </div>
      <p className="wrap mt-16 text-white">© {site.company ?? site.name}. Made for kids, run by grown&#8209;ups. Made by <a href={site.maker.url} translate="no" className="inline-block py-1 font-bold underline decoration-2 underline-offset-4 hover:text-yellow">{site.maker.name}</a>.</p>
      <p aria-hidden translate="no" className="display -mb-[3.2vw] mt-6 text-center text-[23.4vw] leading-[0.8] text-yellow">Wobble</p>
    </footer>
  );
}
