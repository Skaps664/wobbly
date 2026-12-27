import { site } from "@/lib/site";
import { GetApp } from "./ui";
import { Waitlist } from "./Waitlist";
import { art } from "@/lib/art";

/** The waitlist box, or the App Store button once there's a link. */
export function Join({ title }: { title: string }) {
  return (
    <section className="bg-cobalt py-20 text-white md:py-28" style={art("mix", "deep")}>
      <div className="wrap">
        <h2 className="display text-[clamp(2.8rem,8vw,7rem)]">{title}</h2>
        <p className="mt-6 max-w-xl text-xl font-bold text-pretty md:text-2xl">Wobble is an app where kids ask out loud and silly characters answer.{site.appStoreUrl ? "" : " It’s coming to iPhone. Leave your email and we’ll tell you when it’s out."}</p>
        {site.appStoreUrl ? <GetApp fill="yellow" className="mt-8" /> : <Waitlist />}
      </div>
    </section>
  );
}
