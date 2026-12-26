import { PlusIcon } from "@phosphor-icons/react/dist/ssr";
import { Rich } from "./Rich";

export type QA = { q: string; a: string };

export function Faq({ items }: { items: QA[] }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((x) => (
        <details key={x.q} className="group rounded-[2rem] bg-white">
          <summary className="flex cursor-pointer list-none items-center gap-4 rounded-[2rem] px-6 py-5 text-xl font-bold transition-colors duration-150 group-open:bg-transparent hover:bg-yellow md:px-8 [&::-webkit-details-marker]:hidden">
            <span className="min-w-0 flex-1 text-pretty">{x.q}</span>
            <PlusIcon size={26} weight="bold" aria-hidden className="shrink-0 transition-transform duration-200 ease-out group-open:rotate-45" />
          </summary>
          <p className="max-w-[62ch] px-6 pb-7 leading-relaxed md:px-8"><Rich text={x.a} /></p>
        </details>
      ))}
    </div>
  );
}
