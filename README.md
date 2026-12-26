# Wobble website

Next.js 16, Tailwind 4. Every page is static.

```bash
npm install
npm run dev
```

## Before launch

Fill in `src/lib/site.ts`: email, company, address, country, App Store link, providers and policy date.
Set `NEXT_PUBLIC_SITE_URL` to the real address when you build.
Connect the waitlist (below).
Have a lawyer check the policies, then set `policiesAreDrafts` to `false`.

## Waitlist

Signups go to a Google Sheet through [waitlist-sheet.gs](waitlist-sheet.gs).

1. In the sheet, open Extensions > Apps Script, replace what's there with that file, and save.
2. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
3. Copy the web app URL (it ends in `/exec`) into `WAITLIST_URL`, in `.env.local` here and in your host's settings.

If you edit the script later, use Deploy > Manage deployments > Edit > New version, so the URL stays the same.
Any other service works too if it accepts `{"email": "..."}` as a JSON POST.
Without `WAITLIST_URL`, `npm run dev` saves signups in `waitlist.local.txt`, and a live site says signups aren't open yet.

## Where things are

- `src/app/page.tsx`: landing page
- `src/lib/docs.ts`: safety, privacy, terms, cookies, deletion and accessibility text
- `src/lib/faq.ts`: questions and answers
- `src/components/Character.tsx`: the six characters, drawn from the app's own shapes
- `public/screens`: real app screens
