"use client";
import Link from "next/link";
import { useRef } from "react";
import { ListIcon, XIcon } from "@phosphor-icons/react";
import { nav } from "@/lib/site";

export function Menu() {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div className="lg:hidden">
      <button type="button" popoverTarget="menu" aria-label="Open menu" className="grid size-12 place-items-center rounded-full bg-yellow transition-transform duration-150 active:scale-95"><ListIcon size={24} weight="bold" aria-hidden /></button>
      <div ref={ref} id="menu" popover="auto" className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-yellow p-5 text-ink">
        <div className="flex justify-end"><button type="button" popoverTarget="menu" popoverTargetAction="hide" aria-label="Close menu" className="grid size-14 place-items-center rounded-full bg-ink text-white transition-transform duration-150 active:scale-95"><XIcon size={24} weight="bold" aria-hidden /></button></div>
        <nav aria-label="Menu" className="mt-8 flex flex-col gap-3">
          {[...nav, { href: "/contact", label: "Contact" }, { href: "/privacy", label: "Privacy" }].map((l) => (
            <Link key={l.href} href={l.href} onClick={() => ref.current?.hidePopover()} className="display py-1 text-[min(13vw,5rem)]">{l.label}</Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
