// The names and words come from the app (src/characters/cast.ts). The drawings are in shapes.ts.
export type CharacterId = "bloo" | "tumble" | "sprout" | "zizi" | "nox" | "puddle";
export type Character = { id: CharacterId; name: string; tagline: string; about: string; body: string; onBody: string; bg: string };

const INK = "#121016", WHITE = "#FFFFFF";

export const CAST: Character[] = [
  { id: "bloo", name: "Bloo", tagline: "Space spotter", about: "Knows every planet by its first name.", body: "#2743FF", onBody: WHITE, bg: "#FFD21F" },
  { id: "tumble", name: "Tumble", tagline: "Joke teller", about: "Laughs at the punchline before it lands.", body: "#EE3F10", onBody: INK, bg: "#FFA9E3" },
  { id: "sprout", name: "Sprout", tagline: "Nature nerd", about: "Once spent a whole day watching one snail.", body: "#00915A", onBody: WHITE, bg: "#8AD8FF" },
  { id: "zizi", name: "Zizi", tagline: "Mad inventor", about: "Built a toaster that butters itself. Mostly.", body: "#FFC400", onBody: INK, bg: "#FF6A3D" },
  { id: "nox", name: "Nox", tagline: "Bedtime storyteller", about: "Speaks softly. Afraid of absolutely nothing.", body: "#6B3DF5", onBody: WHITE, bg: "#D3C2FF" },
  { id: "puddle", name: "Puddle", tagline: "Art buddy", about: "Believes every wall is an unfinished painting.", body: "#FF8FD6", onBody: INK, bg: "#B6F2CF" },
];

export const getCharacter = (id: CharacterId) => CAST.find((c) => c.id === id) ?? CAST[0];
