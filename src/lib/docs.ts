import type { Metadata } from "next";
import type { DocPage } from "@/components/Doc";
import { mail, site } from "./site";

const who = site.company ?? "the company behind Wobble (we’ll add its legal name before launch)";
const where = site.address ?? "a postal address we’ll add before launch";
const law = site.country ? `the law of ${site.country}` : "the law of the country where our company is based, which we’ll name here before launch";
const write = (subject: string) => `[${site.email}](${mail(subject)})`;
const providers = site.providers.length ? site.providers.map((p) => `${p.name}: ${p.job}`) : ["The AI model that writes the answers", "The service that turns speech into text, and text into speech", "Secure hosting for accounts and chats", "The service that sends account emails"];

export const docs = {
  safety: {
    title: "How we keep kids safe", description: "The rules Wobble’s AI friends follow, what parents control, and what AI can’t do.", friend: "bloo", bg: "#FFD21F",
    short: ["Kids talk to AI characters, never to strangers.", "Parents can see every chat.", "AI makes mistakes, so we tell you what it can’t do too."],
    sections: [
      { id: "honest", title: "Friends say they’re a computer", body: ["Bloo, Tumble, Sprout, Zizi, Nox and Puddle are characters run by AI. If a kid asks whether they’re real, they say they’re a computer friend. They don’t say they have feelings, get lonely or miss anyone.", "They also don’t ask kids to keep secrets, and they don’t beg them to stay when it’s time to stop."] },
      { id: "closed", title: "No strangers and no open internet", body: ["Nobody else can join a chat. There are no friend requests, no public profiles and no messages from other people. Characters don’t send links, and kids can’t browse the web from Wobble."] },
      { id: "topics", title: "What friends won’t talk about", body: ["Some topics are always off, whatever your settings are:", ["Sexual content", "How to hurt yourself or someone else", "Drugs, alcohol, weapons and gambling", "Hate or bullying", "Asking for a full name, address, school, phone number or photo"], "You can also pick topics to steer away from, such as scary stories, news, fighting and potty jokes."] },
      { id: "feelings", title: "Big feelings go to a real grown-up", body: ["When a kid sounds sad, scared or hurt, the character is kind, keeps it short and suggests talking to a grown-up they trust. The chat is marked “Worth a look” in the grown-ups’ area.", "This isn’t an emergency service. It can miss things, and we may not see a chat as it happens. If someone is in danger, call your local emergency number."] },
      { id: "limits", title: "What AI gets wrong", body: ["AI can say something false and sound sure about it. It can misunderstand a young kid’s speech. Filters catch a lot, but not everything.", ["Check facts that matter, like health or homework.", "Don’t use Wobble for medical, legal or safety advice.", "Try the first few chats together."]] },
      { id: "parents", title: "What you control", body: [["Read every chat, saved as text behind your PIN.", "Set a daily limit from 10 minutes to 2 hours.", "Pick topics to steer away from.", "Delete one chat or [everything](/delete-data)."], "Kids deserve to know too. We suggest telling your kid that you can read the chats."] },
      { id: "report", title: "Tell us when something’s wrong", body: [`Email ${write("Safety report")} with the date and time of the chat and what happened. Please don’t send your kid’s full name. We read safety reports before anything else.`] },
    ],
  },
  privacy: {
    title: "Privacy policy", description: "What Wobble collects, why, how long we keep it and how to delete it.", friend: "nox", bg: "#D3C2FF", legal: true,
    short: ["We collect only what Wobble needs to work.", "Voice recordings are deleted once they become text.", "No ads, and we never sell data.", "Parents can see, download and delete it all."],
    sections: [
      { id: "who", title: "Who we are", body: [`Wobble is run by ${who}. You can write to us at ${where}, or email ${write("Privacy question")}.`, "This policy covers the Wobble app and this website. If your kid uses Wobble, please also read the [children’s data notice](/privacy/children). There’s a [version for kids](/privacy/kids) too."] },
      { id: "collect", title: "What we collect", body: ["From the grown-up:", ["Your email address, and a protected version of your password. If you use Apple or Google to sign in, we get an ID and an email address from them.", "Your PIN, stored in a protected form", "Your settings, like the daily limit and topics to avoid", "Messages you send us", "If you join the waitlist on this website, the email address you type in"], "About your kid:", ["A name or nickname. A nickname is fine.", "Their age", "Topics they love and the character they pick", "What they say, as text, and what the characters answer", "How many minutes they use each day"], "From the device:", ["Phone model, system version, app version and crash reports, so we can fix problems", "IP address, which every internet service sees when you connect"]] },
      { id: "voice", title: "What happens to voices", body: ["When your kid taps the microphone, we send the sound to be turned into text. We delete the recording as soon as that’s done. We don’t make voiceprints, and we don’t use voices to work out who someone is.", "The microphone is only on while the talk screen shows it’s listening."] },
      { id: "why", title: "Why we use it", body: [["To run the app: hear a question, answer it and save the chat for you", "To make answers fit your kid’s age and interests", "To keep kids safe and mark chats worth a look", "To fix bugs and stop misuse", "To reply when you write to us", "To tell you when Wobble is out, if you joined the waitlist", "To follow the law"], "We don’t use your kid’s chats to train AI models, and we require the same from the companies that help us.", "Where the law asks for a legal reason, we rely on your consent for your kid’s data and the waitlist, our agreement with you for your account, our legitimate interest in keeping Wobble safe, and legal duties."] },
      { id: "share", title: "Who we share it with", body: ["We don’t sell data or share it for ads. We use a few companies to run Wobble, and they may only use data to do that job for us:", providers, site.providers.length ? "We update this list when it changes." : "We’ll name each company here before launch.", "We may also share data if the law requires it, or to protect someone from serious harm. If Wobble is ever sold, we’ll tell you first, and you can delete your data before anything moves."] },
      { id: "keep", title: "How long we keep it", body: [["Voice recordings: deleted once they’re turned into text", "Waitlist emails: until we’ve told you Wobble is out, or you ask us to remove yours", "Chats and settings: until you delete them or close your account", "Accounts not used for 12 months: we email you, then delete them", "Emails to us: up to 2 years", "Crash reports: up to 90 days"], "When you delete something, it’s gone from our systems within 30 days, and from backups within 90 days."] },
      { id: "rights", title: "Your choices", body: ["You can ask us to show, correct, download or delete data about you or your kid. You can also take back your consent. Many things you can do yourself on [Delete your data](/delete-data).", `For anything else, email ${write("Privacy request")}. We’ll check that you’re the parent or guardian and reply within 30 days. Depending on where you live, you may also complain to your local privacy regulator.`] },
      { id: "safe", title: "How we protect it", body: ["We encrypt data while it travels and while it’s stored, and only people who need it for their job can reach it. No service is perfectly secure. If a breach puts you at risk, we’ll tell you and the authorities as the law requires."] },
      { id: "abroad", title: "Where data goes", body: ["The companies that help us may store data in other countries. When they do, we use the legal safeguards your local law asks for."] },
      { id: "changes", title: "Changes", body: ["If we change this policy in a way that matters, we’ll email you before it starts. If we want to use your kid’s data in a new way, we’ll ask for your consent again."] },
    ],
  },
  children: {
    title: "Children’s data notice", description: "A direct notice to parents about the data Wobble collects from children, and your consent.", friend: "puddle", bg: "#B6F2CF", legal: true,
    short: ["A grown-up has to agree before a kid can use Wobble.", "You can say no, and you can change your mind.", "We never make a kid share more than a chat needs."],
    sections: [
      { id: "why", title: "Why you’re reading this", body: ["Wobble is made for children, so laws like COPPA in the US, and the GDPR in Europe and the UK, give you extra rights. This notice sits beside our [privacy policy](/privacy)."] },
      { id: "consent", title: "We ask you first", body: ["A parent or guardian makes the account. Before your kid’s first chat, we’ll ask for your consent and check that you’re an adult. If you don’t agree, we don’t collect your kid’s data, and we delete the contact details you gave us for asking.", "Where the law requires it, we ask separately before sharing a child’s data with another company for anything the app doesn’t need. Today we don’t do any sharing like that."] },
      { id: "what", title: "What we collect from kids", body: [["A name or nickname, and their age", "Topics they love and the character they pick", "What they say: heard as sound, kept only as text", "Minutes used each day"], "We don’t ask for photos, contacts, a home address, a school or an exact location. If a kid says something like that out loud, it could end up in the saved chat, where you can delete it."] },
      { id: "public", title: "Nothing is public", body: ["Kids can’t post anything, share a profile or talk with other people in Wobble."] },
      { id: "rights", title: "What you can do", body: [["Read every chat in the grown-ups’ area", "Ask for a copy of your kid’s data", "Delete a chat, your kid’s profile or the whole account", "Stop us from collecting more, by closing the account"], `Start at [Delete your data](/delete-data), or email ${write("My child’s data")}. We’ll check that you’re the parent or guardian first.`] },
      { id: "contact", title: "Who to contact", body: [`Children’s data at Wobble is handled by ${who}. Email ${write("Children’s data")}, or write to ${where}.`] },
    ],
  },
  terms: {
    title: "Terms of use", description: "The rules for using Wobble, written in plain words.", friend: "zizi", bg: "#FF6A3D", legal: true,
    short: ["A grown-up makes the account and looks after it.", "AI can be wrong, so check what matters.", "Be kind and don’t try to break it.", "You can leave any time."],
    sections: [
      { id: "deal", title: "Our agreement", body: [`These terms are between you, the parent or guardian, and ${who}. By making an account, you agree to them for yourself and for the kids who use it.`] },
      { id: "account", title: "Your account", body: ["You need to be an adult where you live. Keep your password and PIN to yourself, and tell us if you think someone else has used them. You’re responsible for how your kid uses Wobble."] },
      { id: "ai", title: "Answers come from AI", body: ["The characters’ answers are made by AI. They can be wrong, out of date or odd. Wobble isn’t a teacher, doctor, therapist, babysitter or emergency service, and it doesn’t replace a grown-up being around.", "Read [how we keep kids safe](/safety) before the first chat."] },
      { id: "rules", title: "Fair use", body: ["Please don’t:", ["Try to make the characters say harmful things", "Copy, sell or take apart the app, unless the law lets you", "Use Wobble to break the law or hurt someone", "Overload it or get around its limits"], "We may pause or close an account that breaks these rules. We’ll tell you why, unless the law stops us."] },
      { id: "money", title: "Paying", body: ["We haven’t set a price. If Wobble has a subscription, you’ll see the price, the length and how it renews before you buy. Apple handles App Store payments, cancellations and refunds under its own terms. Deleting the app doesn’t cancel a subscription."] },
      { id: "yours", title: "What’s yours and what’s ours", body: ["What your kid says and makes up stays yours. You let us use it only to run Wobble, as the [privacy policy](/privacy) explains.", "The name, the characters, the art and the code belong to us. You can use the app at home, for your family."] },
      { id: "change", title: "Changes and downtime", body: ["We may add, change or remove features, and Wobble may be down at times. If we change these terms in a way that matters, we’ll email you first. If you don’t agree, you can close your account."] },
      { id: "liability", title: "If something goes wrong", body: ["We’ll run Wobble with care, but we can’t promise it will always work or always be right. As far as the law allows, we’re not responsible for losses we couldn’t have expected, or that came from using Wobble in a way these terms don’t allow.", "Nothing here takes away rights the law gives you as a consumer, or limits responsibility that can’t legally be limited."] },
      { id: "law", title: "Law and contact", body: [`These terms follow ${law}. You may also have protection under the law where you live. Questions? Email ${write("Terms question")}.`] },
    ],
  },
  cookies: {
    title: "Cookies", description: "This website doesn’t use cookies.", friend: "tumble", bg: "#FFA9E3", legal: true,
    short: ["This website doesn’t set any cookies.", "There’s no tracking and no ads.", "That’s why you didn’t see a cookie pop-up."],
    sections: [
      { id: "website", title: "On this website", body: ["We don’t set cookies here, and we don’t use analytics, ad trackers or social media buttons. Fonts and pictures come from our own site.", "Our hosting company sees your IP address and browser type when a page loads. Every website works this way."] },
      { id: "voice", title: "The “Hear it out loud” button", body: ["The sample answers on our home page are read by your own browser’s voice. Some browsers send the text to their maker to create the sound. We don’t record you, and the page never uses your microphone."] },
      { id: "app", title: "In the app", body: ["The app keeps you signed in and remembers your settings on your phone. It has no advertising ID and no ad trackers. The [privacy policy](/privacy) covers the rest."] },
      { id: "changes", title: "If this changes", body: ["If we ever need cookies that aren’t essential, we’ll ask you first and update this page."] },
    ],
  },
  deletion: {
    title: "Delete your data", description: "How to delete one chat, your kid’s profile or your whole Wobble account.", friend: "sprout", bg: "#8AD8FF",
    short: ["Delete one chat or the whole account.", "No app any more? Email us instead.", "It’s gone within 30 days, and from backups within 90."],
    sections: [
      { id: "app", title: "In the app", body: ["Open Settings, then Saved chats, time and topics, and enter your PIN. From there you can delete one chat, your kid’s profile or your account."] },
      { id: "email", title: "By email", body: [`Write to ${write("Delete my Wobble account")} from the address you signed up with, and say what you want deleted: a chat, a kid’s profile or everything. We’ll check it’s you and confirm when it’s done.`] },
      { id: "what", title: "What gets deleted", body: [["Your email, password and PIN", "Your kid’s name, age and interests", "All saved chats", "Settings and minutes used"], "We can’t bring it back afterwards. Read anything you’d like to keep first, or ask us for a copy."] },
      { id: "kept", title: "What we may keep", body: ["We keep a small record that you asked us to delete your data, and anything the law says we must keep, such as payment records. We don’t use it for anything else."] },
      { id: "subscription", title: "If you have a subscription", body: ["Deleting your account doesn’t cancel an App Store subscription. Cancel it in your iPhone’s Settings, under your name, then Subscriptions."] },
    ],
  },
  accessibility: {
    title: "Accessibility", description: "How we make Wobble and this website work for more people.", friend: "bloo", bg: "#2743FF", onDark: true,
    short: ["Kids can talk or type.", "Words can show while friends speak.", "Something not working for you? Tell us."],
    sections: [
      { id: "app", title: "In the app", body: [["Talk or use the keyboard", "Show words, so kids can read along", "Slow, normal and fast talking speeds", "Big buttons with clear labels", "Less movement when your phone asks for it"]] },
      { id: "website", title: "On this website", body: ["We aim for WCAG 2.2 level AA. You can use every part of it with a keyboard, text can be zoomed, and movement stops if your device asks for less motion."] },
      { id: "limits", title: "What we know isn’t great yet", body: ["Speech recognition can struggle with very young kids, strong accents, stutters and speech differences. The keyboard is always there as another way in."] },
      { id: "contact", title: "Tell us", body: [`If something is hard to use, email ${write("Accessibility")} and tell us what you were trying to do and which device you use.`] },
    ],
  },
} satisfies Record<string, DocPage>;

export const docMeta = (doc: DocPage, path: string): Metadata => ({
  title: doc.title, description: doc.description, alternates: { canonical: path },
  ...(doc.legal && site.policiesAreDrafts ? { robots: { index: false } } : {}),
});
