import Link from "next/link";
import { getApp, nav } from "@/lib/site";
import { Menu } from "./Menu";

export function Header() {
  return (
    <header className="pointer-events-none sticky top-0 z-40 h-0">
      <div className="wrap pt-3 md:pt-5">
        <div className="pointer-events-auto flex h-16 items-center gap-1 rounded-full bg-white min-[360px]:gap-2 pr-2 pl-4 text-ink sm:pl-6">
          <Link href="/" translate="no" className="mr-auto rounded-full text-xl font-black min-[360px]:text-2xl tracking-tight">Wobble.</Link>
          <nav aria-label="Main" className="hidden items-center lg:flex">
            {nav.map((l) => <Link key={l.href} href={l.href} className="rounded-full px-4 py-2.5 font-bold whitespace-nowrap transition-colors duration-150 hover:bg-yellow">{l.label}</Link>)}
          </nav>
          <Link href={getApp} className="grid h-12 place-items-center rounded-full bg-ink px-4 font-bold max-[359px]:px-3 max-[359px]:text-sm sm:px-5 whitespace-nowrap text-white transition-colors duration-150 hover:bg-cobalt lg:ml-2">Get the app</Link>
          <Menu />
        </div>
      </div>
    </header>
  );
}
