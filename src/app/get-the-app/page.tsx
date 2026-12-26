import type { Metadata } from "next";
import { Character } from "@/components/Character";
import { Phone, Pill } from "@/components/ui";
import { Waitlist } from "@/components/Waitlist";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Get the app", description: "Get Wobble for iPhone.", alternates: { canonical: "/get-the-app" } };

export default function GetTheApp() {
  const live = site.appStoreUrl;
  return (
    <section className="overflow-hidden bg-cobalt text-white">
      <div className="wrap grid gap-12 pt-32 md:min-h-svh md:grid-cols-[1.4fr_1fr] md:pt-40">
        <div className="md:pb-24">
          <h1 className="display text-[clamp(3.6rem,10vw,9.5rem)]">{live ? "Get Wobble." : "Almost ready."}</h1>
          <p className="mt-7 max-w-md text-xl font-bold text-pretty md:text-2xl">{live ? "Wobble is on the App Store for iPhone." : "Wobble is coming to iPhone. Leave your email and we’ll tell you when it’s out."}</p>
          {live ? <Pill href={live} fill="yellow" className="mt-8">Open the App Store</Pill> : <Waitlist />}
        </div>
        <div className="relative mx-auto w-full max-w-sm self-end">
          <Phone screen="talk" alt="Tumble, an orange character in a party hat, talking on the app’s talk screen." preload className="-mb-[45%] w-full" />
          <Character id="sprout" open={0.5} look={[0.8, -0.4]} className="arrive absolute -bottom-4 -left-6 w-40 md:-left-36 md:w-56" />
        </div>
      </div>
    </section>
  );
}
