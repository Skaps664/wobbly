"use server";
import { appendFile, readFile } from "node:fs/promises";

export type Signup = { ok?: boolean; error?: string; email?: string };

const LOCAL_LIST = "waitlist.local.txt";

/** Sends the address to WAITLIST_URL. Without one, `npm run dev` keeps a local file and a live site says signups are closed. */
export async function joinWaitlist(_: Signup, form: FormData): Promise<Signup> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  // People never see the "website" field, so anything in it came from a bot.
  if (form.get("website")) return { ok: true };
  if (!email) return { error: "Type your email first." };
  if (email.length > 254 || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>".]{2,}$/.test(email)) return { error: "That email doesn’t look right. Try something like you@example.com.", email };

  const url = process.env.WAITLIST_URL;
  try {
    if (url) {
      await send(url, email);
    } else if (process.env.NODE_ENV === "development") {
      const list = await readFile(LOCAL_LIST, "utf8").catch(() => "");
      if (!list.split("\n").includes(email)) await appendFile(LOCAL_LIST, `${email}\n`);
    } else {
      console.error("WAITLIST_URL is not set, so nobody can join the waitlist.");
      return { error: "Signups aren’t open yet. Please try again soon.", email };
    }
  } catch (e) {
    console.error("Waitlist signup failed:", e instanceof Error ? e.message : "unknown error");
    return { error: "That didn’t go through. Please try again in a minute.", email };
  }
  return { ok: true };
}

async function send(url: string, email: string) {
  const sheet = new URL(url).hostname === "script.google.com";
  // The sheet ignores repeats, so it's safe to try again when the connection to Google drops.
  for (let left = sheet ? 3 : 1; ; left--) {
    try {
      const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ email }), signal: AbortSignal.timeout(sheet ? 8000 : 15000) });
      if (!res.ok) throw new Error(`Waitlist service answered ${res.status}`);
      // Google answers 200 even when the script fails or needs a sign-in, so look for its own "ok".
      if (sheet && (await res.json().catch(() => null))?.ok !== true) throw new Error("The Google Sheet script didn’t save it. Check that its access is set to Anyone.");
      return;
    } catch (e) {
      if (left <= 1) throw e;
    }
  }
}
