import type { QA } from "@/components/Faq";
import { mail, price } from "./site";

export const topFaq: QA[] = [
  { q: "What is Wobble?", a: "An app where kids aged 4 to 11 talk to six silly characters. They ask a question out loud, and the character answers out loud. It’s made for learning, wondering and telling stories." },
  { q: "Is my kid talking to a real person?", a: "No. The characters are run by AI. They say so at the first chat of every day, and any time your kid asks. No other people can join a chat." },
  { q: "Can AI get things wrong?", a: "Yes. Wobble may mix up facts or miss something. Check anything important, and read [how we keep kids safe](/safety)." },
  { q: "Do they remember my kid from day to day?", a: "Not the chats. The characters know your kid’s age and what they like, but they don’t use anything from an earlier day’s chat." },
  { q: "What happens before my kid can start?", a: "You sign in, pick a PIN and read what we collect. Then you confirm by email that it’s OK. Only after that can your kid add a nickname and start." },
];

export const help: { title: string; items: QA[] }[] = [
  { title: "Getting started", items: [
    { q: "How do I set it up?", a: "Sign in with Apple, Google or your email, and pick a PIN. Say yes to the consent notice and confirm it by email. Then pass the phone to your kid. They add a nickname, their age and a few things they love, and pick a character." },
    { q: "Which phones does it work on?", a: "We’re getting Wobble ready for iPhone first. See [Get the app](/get-the-app) for the latest." },
    { q: "How much does it cost?", a: `The first 7 days are free. After that, we plan to charge ${price.year} a year or ${price.month} a month, in US dollars. The App Store shows the price for your country before you pay. One plan covers up to 4 kids.` },
    { q: "Can we try it without paying?", a: "Yes. You get the first 7 days free. If you tap “Not now” instead, your kid can still play three ready-made chats. Real questions need a plan." },
    { q: "Can we use it on two phones?", a: "Yes. Sign in with the same account on both. They share the same kids, settings and minutes." },
    { q: "Which countries and languages?", a: "Wobble will open in one country first, in English. We’ll say which one here before launch." },
    { q: "Does my kid need to read or type?", a: "No. They tap the microphone and talk. Words show on the screen as the character speaks, so kids can read along. You can turn that off in Settings. There’s a keyboard too." },
    { q: "Can my kid leave the app or open the settings?", a: "Tap the lock on the main screen, and only the talk button works until you type your PIN. Under Time, you can also ask for the PIN each time Wobble opens. To stop swipes to other apps, use Guided Access in your iPhone’s Settings." },
  ] },
  { title: "For grown-ups", items: [
    { q: "Where are the saved chats?", a: "Open Settings, tap Grown-ups only, enter your PIN and choose Chats. Chats delete themselves after 90 days." },
    { q: "How does the daily limit work?", a: "Pick anything from 10 minutes to 2 hours under Time. The character gives a one-minute warning, then says night night. You can add 10 more minutes for today, switch on bedtime or pause talking completely. There’s always a break after 1 hour." },
    { q: "What does “Worth a look” mean?", a: "It marks a chat you may want to talk about, like when your kid sounded sad or asked about a topic you set to “Ask me”. We can email you about it. It’s a nudge, not an alarm, and it can miss things." },
    { q: "How do I choose topics to avoid?", a: "Open Topics to avoid. For each one, pick Talk for a normal answer, Simple for a short and gentle one, or Ask me to send your kid to you. You can add your own words too, and try a question to see the answer. AI isn’t perfect, so something may slip through. If it does, [tell us](/contact)." },
    { q: "How do I report a bad answer?", a: "Open the chat and tap Report a bad answer, then say what was wrong. A person reads it and emails you back." },
    { q: "Which emails will I get?", a: "Sign-in codes, consent, a reminder before your free week ends and payment problems. We also email you about most [danger cases](/safety/danger). You can switch off emails about chats worth a look and the weekly round-up in Alerts. We never write to your kid." },
    { q: "I forgot my PIN", a: `Tap Forgot PIN and we’ll email you a code to set a new one. Still stuck? [Email us](${mail("I forgot my PIN")}).` },
    { q: "How do I cancel?", a: "Open Plan and payment in the grown-ups’ area, or go to Subscriptions in your Apple account. You keep Wobble until the end of the time you paid for." },
  ] },
  { title: "When it gets stuck", items: [
    { q: "The character can’t hear us", a: "Open your iPhone’s Settings, find Wobble and turn on the microphone. Your kid can type instead until then." },
    { q: "There’s no sound", a: "Turn the volume up and switch off silent mode. If Show words is on in Wobble’s settings, your kid can read along too." },
    { q: "It says there’s no internet", a: "Wobble needs the internet to answer. Check your connection and try again." },
    { q: "It says “I need a quick nap”", a: "Too many kids are talking at once, or our AI isn’t answering. Try again in a minute. It doesn’t use up any minutes." },
    { q: "The email didn’t come", a: "Look in your junk folder, then tap Send it again. Codes stop working after 5 minutes, so use the newest one." },
    { q: "I typed the wrong PIN", a: "After five wrong tries you wait 15 minutes. You can also get a code by email and set a new PIN." },
    { q: "My payment didn’t work", a: "Open the grown-ups’ area and tap Your payment didn’t work. You fix it with Apple, and your kid can keep talking for now." },
    { q: "Why is the character asleep?", a: "Your kid’s minutes are used up, it’s bedtime, or your plan has ended. Kids never see a price. The button for grown-ups asks for your PIN and shows you what to do." },
  ] },
  { title: "Privacy and safety", items: [
    { q: "Do you keep voice recordings?", a: "No. The phone turns your kid’s voice into words, and the sound never leaves it. See the [privacy policy](/privacy)." },
    { q: "Which AI do you use?", a: "Claude, made by Anthropic. It gets your kid’s words, age and interests, so it can answer. It doesn’t get your email or your kid’s saved name." },
    { q: "Are there ads?", a: "No. There are no ads in Wobble, and we don’t sell data." },
    { q: "How do I delete everything?", a: "Follow the steps on [Delete your data](/delete-data). You can delete one chat, all chats or the whole account." },
    { q: "What if my kid says something worrying?", a: "If they sound sad, the character is kind and points them to a grown-up. If they may be in danger, AI doesn’t answer. A fixed screen asks them to tell a grown-up they trust and shows who to call. Wobble can’t call for help. If someone is in danger, call your local emergency number. Read [every step](/safety/danger)." },
  ] },
];
