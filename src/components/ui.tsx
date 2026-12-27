import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { getApp } from "@/lib/site";

const fills = { ink: "bg-ink text-white", yellow: "bg-yellow text-ink", white: "bg-white text-ink" };

export function Pill({ href, children, fill = "ink", className = "" }: { href: string; children: React.ReactNode; fill?: keyof typeof fills; className?: string }) {
  const look = `group inline-flex min-h-14 items-center gap-3 rounded-full py-2 pr-2 pl-7 text-lg font-bold whitespace-nowrap transition-transform duration-150 ease-out active:scale-[0.97] ${fills[fill]} ${className}`;
  const inside = (
    <>
      {children}
      <span aria-hidden className={`grid size-10 place-items-center rounded-full transition-transform duration-200 ease-out group-hover:translate-x-1 ${fill === "ink" ? "bg-yellow text-ink" : "bg-ink text-white"}`}><ArrowRightIcon size={20} weight="bold" /></span>
    </>
  );
  return href.startsWith("/") ? <Link href={href} className={look}>{inside}</Link> : <a href={href} className={look}>{inside}</a>;
}

export const GetApp = ({ fill, className }: { fill?: keyof typeof fills; className?: string }) => <Pill href={getApp} fill={fill} className={className}>Get the app</Pill>;

/** A real app screen in a phone. Size it with a width class; everything inside scales. */
export function Phone({ screen, alt, className = "", preload }: { screen: string; alt: string; className?: string; preload?: boolean }) {
  return (
    <div className={`@container relative ${className}`}>
      <div className="rounded-[16cqw] bg-ink p-[2.8cqw]">
        <Image src={`/screens/${screen}.webp`} alt={alt} width={1206} height={2622} sizes="(min-width: 768px) 420px, 80vw" preload={preload} className="h-auto w-full rounded-[13.4cqw]" />
      </div>
      <div aria-hidden className="absolute top-[6.1cqw] left-1/2 h-[8.4cqw] w-[29cqw] -translate-x-1/2 rounded-full bg-ink" />
    </div>
  );
}
