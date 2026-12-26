// Everything to fill in before launch lives here. Pages update themselves.
export const site = {
  name: "Wobble",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description: "Kids ask big questions out loud, and silly characters answer. Parents see every chat, set a daily limit and pick the topics to avoid.",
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
  /** Outside companies that handle data, for example { name: "…", job: "…" }. */
  providers: [] as { name: string; job: string }[],
  /** Set to false once a lawyer has approved the policies: hides the draft note and lets search engines in. */
  policiesAreDrafts: true,
};

export const getApp = site.appStoreUrl ?? "/get-the-app";

export const mail = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

export const nav = [
  { href: "/#parents", label: "For parents" },
  { href: "/safety", label: "Safety" },
  { href: "/help", label: "Help" },
  { href: "/about", label: "About" },
];

export const footer = [
  { title: "Wobble", links: [["/about", "About"], ["/safety", "Safety"], ["/help", "Help"], ["/contact", "Contact"], ["/get-the-app", "Get the app"]] },
  { title: "Privacy", links: [["/privacy", "Privacy policy"], ["/privacy/kids", "Privacy for kids"], ["/privacy/children", "Children’s data notice"], ["/delete-data", "Delete your data"], ["/cookies", "Cookies"]] },
  { title: "Rules", links: [["/terms", "Terms of use"], ["/accessibility", "Accessibility"]] },
] as const;
