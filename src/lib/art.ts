import type { CharacterId } from "./cast";

/** The soft pattern behind a section. Each character has one, "mix" is eyes and questions, and "space" has no character. Drawn by scripts/patterns.mjs. */
export type Art = CharacterId | "mix" | "space";
export const art = (theme: Art, tone: "soft" | "deep" | "paper" | "ink" = "soft") => ({ backgroundImage: `url(/art/${theme}-${tone}.svg)`, backgroundSize: "clamp(26rem, 44vw, 40rem)" });
