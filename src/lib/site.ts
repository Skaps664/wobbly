// Everything to fill in before launch lives here. Pages update themselves.
export const site = {
  name: "Wobble",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://wobble.skordlabs.com",
  description: "Kids ask big questions out loud, and silly characters answer. Parents read the chats, set the time and choose the topics to avoid.",
  /** The App Store link. While it is null, buttons lead to the "coming soon" page. */
  appStoreUrl: null as string | null,
  /** A placeholder address. Mail sent to .example goes nowhere. */
  email: "hello@wobble.example",
  /** Who makes Wobble. Shown on the About page and in the footer. */
  maker: { name: "Skordlabs", url: "https://www.skordlabs.com" },
  /** The legal company name, used in the policies. */
  company: null as string | null,
  address: null as string | null,
  country: null as string | null,
  /** Shown on every policy, for example "1 March 2027". */
  policyDate: null as string | null,
  /** Outside companies that handle data. Keep this the same as the real setup. */
  providers: [
    { name: "Anthropic", job: "its AI, Claude, writes the characters’ answers and helps check that they’re safe" },
    { name: "Cloudflare", job: "stores accounts and chats, and sends our emails" },
    { name: "Apple", job: "sign-in, if you choose it, and payments" },
    { name: "Google", job: "sign-in, if you choose it, and the list of waitlist emails" },
    { name: "RevenueCat", job: "keeps track of which plan you have" },
    { name: "Vercel", job: "runs this website" },
  ],
  /** Set to false once a lawyer has approved the policies: hides the draft note and lets search engines in. */
  policiesAreDrafts: true,
};

/** The same prices as in the app (src/app/plan.tsx). */
export const price = { month: "$9.99", year: "$49.99", yearByMonth: "$4.17" };

export const getApp = site.appStoreUrl ?? "/get-the-app";

export const mail = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

export const nav = [
  { href: "/#parents", label: "For parents" },
  { href: "/safety", label: "Safety" },
  { href: "/#price", label: "Price" },
  { href: "/help", label: "Help" },
  { href: "/about", label: "About" },
];

export const footer = [
  { title: "Wobble", links: [["/about", "About"], ["/questions", "Questions kids ask"], ["/help", "Help"], ["/contact", "Contact"], ["/get-the-app", "Get the app"]] },
  { title: "Privacy", links: [["/privacy", "Privacy policy"], ["/privacy/kids", "Privacy for kids"], ["/privacy/children", "Children’s data notice"], ["/delete-data", "Delete your data"], ["/cookies", "Cookies"]] },
  { title: "Safety and rules", links: [["/safety", "Safety"], ["/safety/danger", "If a kid is in danger"], ["/terms", "Terms of use"], ["/accessibility", "Accessibility"]] },
] as const;
