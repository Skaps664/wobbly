import type { QA } from "@/components/Faq";
import { mail } from "./site";

export const topFaq: QA[] = [
  { q: "What is Wobble?", a: "An app where kids talk to six silly characters. They ask a question out loud, and the character answers out loud. It’s made for learning, wondering and telling stories." },
  { q: "Is my kid talking to a real person?", a: "No. The characters are run by AI, and they say so if a kid asks. No other people can join a chat." },
  { q: "Can I see what they talk about?", a: "Yes. Every chat is saved as text in the grown-ups’ area, which opens with a PIN you pick." },
  { q: "Can AI get things wrong?", a: "Yes, it can. Wobble may mix up facts or miss something. Check anything important, and read [how we keep kids safe](/safety)." },
];

export const help: { title: string; items: QA[] }[] = [
  { title: "Getting started", items: [
    { q: "How do I set it up?", a: "A grown-up signs in first and picks a PIN. Then your kid adds a name or nickname, their age and a few things they love, and chooses a friend." },
    { q: "Which phones does it work on?", a: "We’re getting Wobble ready for iPhone first. See [Get the app](/get-the-app) for the latest." },
    { q: "How much does it cost?", a: "We haven’t set a price yet. We’ll show it here and in the App Store before you pay anything." },
    { q: "Does my kid need to read or type?", a: "No. They tap the microphone and talk. If they like reading, turn on Show words in Settings. There’s a keyboard too." },
  ] },
  { title: "For grown-ups", items: [
    { q: "Where are the saved chats?", a: "Open Settings, then choose Saved chats, time and topics, and enter your PIN." },
    { q: "How does the daily limit work?", a: "Pick anything from 10 minutes to 2 hours in the grown-ups’ area. You can change it any time." },
    { q: "What does “Worth a look” mean?", a: "It marks a chat you may want to talk about, like when your kid sounded sad. It’s a nudge, not an alarm, and it can miss things." },
    { q: "What does “Steer away from” do?", a: "It tells the characters to change the subject when a topic you picked comes up, like scary stories or news. AI isn’t perfect, so something may slip through. If it does, [tell us](/contact)." },
    { q: "I forgot my PIN", a: `Sign out and sign in again with your email to set a new one. Still stuck? [Email us](${mail("I forgot my PIN")}).` },
  ] },
  { title: "Privacy and safety", items: [
    { q: "Do you keep voice recordings?", a: "No. Your kid’s voice is turned into text, then the recording is deleted. See the [privacy policy](/privacy)." },
    { q: "Are there ads?", a: "No. There are no ads in Wobble, and we don’t sell data." },
    { q: "How do I delete everything?", a: "Follow the steps on [Delete your data](/delete-data). You can delete one chat or the whole account." },
    { q: "What if my kid says something worrying?", a: "The character is kind, keeps it short and points your kid to a grown-up they trust. Wobble can’t call for help. If someone is in danger, call your local emergency number." },
  ] },
];
