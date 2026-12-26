"use client";
import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { ArrowRightIcon, CheckIcon, WarningCircleIcon } from "@phosphor-icons/react";
import { joinWaitlist, type Signup } from "@/app/get-the-app/actions";

export function Waitlist() {
  const [state, action, pending] = useActionState<Signup, FormData>(joinWaitlist, {});
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => { if (state.error) input.current?.focus(); }, [state]);

  if (state.ok) {
    return (
      <p ref={(el) => el?.focus()} tabIndex={-1} role="status" className="mt-8 flex max-w-xl items-center gap-4 rounded-[2rem] bg-yellow p-5 text-xl font-bold text-pretty text-ink shadow-none! outline-none!">
        <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-white"><CheckIcon size={24} weight="bold" /></span>
        You’re on the list. We’ll email you when Wobble is out.
      </p>
    );
  }

  return (
    <form action={action} noValidate className="mt-8 max-w-xl">
      <label htmlFor="email" className="mb-2 block text-lg font-bold">Your email</label>
      <div className="flex flex-col gap-3 lg:flex-row lg:gap-0 lg:rounded-full lg:bg-white lg:p-2 lg:has-[input:focus-visible]:outline-4 lg:has-[input:focus-visible]:outline-offset-4 lg:has-[input:focus-visible]:outline-yellow">
        <input
          ref={input} key={state.email} id="email" name="email" type="email" autoComplete="email" inputMode="email" spellCheck={false} autoCapitalize="none" required maxLength={254}
          defaultValue={state.email} placeholder="you@example.com" aria-invalid={state.error ? true : undefined} aria-describedby="email-error email-note"
          className="h-16 w-full min-w-0 shrink-0 lg:flex-1 lg:shrink rounded-full bg-white px-6 text-lg font-bold text-ink placeholder:font-medium placeholder:text-ink/65 lg:h-14 lg:shadow-none! lg:outline-none!"
        />
        <button type="submit" disabled={pending} className="group flex h-16 shrink-0 items-center justify-between gap-3 rounded-full bg-yellow pr-3 pl-6 text-lg font-bold whitespace-nowrap text-ink transition-transform duration-150 ease-out active:scale-[0.97] lg:h-14 lg:pr-2">
          {pending ? "Adding you…" : "Tell me when it’s out"}
          <span aria-hidden className="grid size-10 place-items-center rounded-full bg-ink text-white transition-transform duration-200 ease-out group-hover:translate-x-1"><ArrowRightIcon size={20} weight="bold" /></span>
        </button>
      </div>
      <div hidden><label>Leave this empty <input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <p id="email-error" role="alert" className="font-bold text-yellow">{state.error && <span className="mt-3 flex items-start gap-2"><WarningCircleIcon size={24} weight="fill" aria-hidden className="shrink-0" />{state.error}</span>}</p>
      <p id="email-note" className="mt-3 text-pretty">For grown-ups. One email when it’s out, then we delete your address. <Link href="/privacy" className="font-bold underline decoration-2 underline-offset-4 hover:text-yellow">Privacy policy</Link></p>
    </form>
  );
}
