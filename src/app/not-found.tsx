import type { Metadata } from "next";
import { Toy } from "@/components/Toy";
import { Pill } from "@/components/ui";
import { art } from "@/lib/art";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="overflow-hidden bg-pink" style={art("tumble")}>
      <div className="wrap flex min-h-svh flex-col pt-32 md:pt-40">
        <h1 className="display text-[clamp(3.6rem,11vw,10.5rem)]">Nothing here.</h1>
        <p className="mt-6 max-w-md text-xl font-bold md:text-2xl">Tumble looked everywhere. This page doesn’t exist, or it moved.</p>
        <Pill href="/" className="mt-8 self-start">Go to the home page</Pill>
        <Toy id="tumble" className="arrive mt-auto ml-auto mb-0 w-60 md:w-96" />
      </div>
    </section>
  );
}
