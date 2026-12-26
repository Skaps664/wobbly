import type { Metadata } from "next";
import { Character } from "@/components/Character";
import { Pill } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="overflow-hidden bg-pink">
      <div className="wrap flex min-h-svh flex-col pt-32 md:pt-40">
        <h1 className="display text-[clamp(3.6rem,11vw,10.5rem)]">Nothing here.</h1>
        <p className="mt-6 max-w-md text-xl font-bold md:text-2xl">Tumble looked everywhere. This page doesn’t exist, or it moved.</p>
        <Pill href="/" className="mt-8 self-start">Go to the home page</Pill>
        <Character id="tumble" open={0.1} look={[-1, 0.2]} className="arrive mt-auto ml-auto -mb-6 w-60 md:w-96" />
      </div>
    </section>
  );
}
