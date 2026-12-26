// Copied from the app (src/characters/cast.ts) so both draw the same friends.
const color = { ink: '#121016', white: '#FFFFFF', cobalt: '#2743FF', yellow: '#FFD21F', green: '#00915A', pink: '#FFA9E3', lilac: '#D3C2FF', sky: '#8AD8FF', mint: '#B6F2CF' };

export type CharacterId = 'bloo' | 'tumble' | 'sprout' | 'zizi' | 'nox' | 'puddle';

export type Eye = { x: number; y: number; r: number };
export type Teeth = 'none' | 'buck' | 'one' | 'fangs';
export type TopperKind = 'antenna' | 'hat' | 'leaves' | 'ears' | null;

export type Character = {
  id: CharacterId;
  name: string;
  tagline: string;
  about: string;
  hello: string;
  ideas: string[];
  body: string;
  /** Slightly darker body tone, for chips that sit on the body. */
  shade: string;
  bg: string;
  /** Text colour that reads on the body, and on the background. */
  onBody: string;
  onBg: string;
  /** Whole body in a 200 x 200 box, legs hang below. */
  smallPath: string;
  /** Same-colour stroke that rounds off pointy silhouettes. */
  round: number;
  topper: TopperKind;
  topperAt: { giant: [number, number]; small: [number, number]; smallScale: number };
  arms: [string, string];
  faceY: { giant: number; small: number };
  smallFace: number;
  eyes: Eye[];
  pupil: number;
  /** Resting eyelid, 0 is wide open. */
  lid: number;
  mouth: { y: number; w: number; curve: number };
  teeth: Teeth;
  cheeks?: { x: number; y: number; r: number; color: string };
  freckles?: [number, number][];
};

export const CAST: Character[] = [
  {
    id: 'bloo',
    name: 'Bloo',
    tagline: 'Space spotter',
    about: 'Knows every planet by its first name.',
    hello: 'What are we looking up at today?',
    ideas: ['Why is the sky blue?', 'How big is the Sun?', 'Do stars sleep?'],
    body: color.cobalt,
    shade: '#1B31CC',
    bg: color.yellow,
    onBody: color.white,
    onBg: color.ink,
    smallPath: 'M20 112 C20 52 54 20 100 20 C146 20 180 52 180 112 L180 148 C180 180 160 196 130 196 L70 196 C40 196 20 180 20 148 Z',
    round: 0,
    topper: 'antenna',
    topperAt: { giant: [160, 30], small: [100, 24], smallScale: 0.6 },
    arms: ['M24 130 C0 134 -10 154 -2 172', 'M176 130 C200 124 208 102 200 84'],
    faceY: { giant: 152, small: 96 },
    smallFace: 0.52,
    eyes: [{ x: 0, y: -10, r: 56 }],
    pupil: 0.5,
    lid: 0,
    mouth: { y: 76, w: 36, curve: 0.7 },
    teeth: 'none',
  },
  {
    id: 'tumble',
    name: 'Tumble',
    tagline: 'Joke teller',
    about: 'Laughs at the punchline before it lands.',
    hello: 'Want to hear a really silly one?',
    ideas: ['Tell me a joke', 'Why do we laugh?', 'Make up a silly song'],
    body: '#EE3F10',
    shade: '#C42F05',
    bg: color.pink,
    onBody: color.white,
    onBg: color.ink,
    smallPath: 'M30 160 A32 32 0 0 1 24 102 A33 33 0 0 1 62 56 A42 42 0 0 1 138 56 A33 33 0 0 1 176 102 A32 32 0 0 1 170 160 A28 28 0 0 1 135 192 A42 42 0 0 1 65 192 A28 28 0 0 1 30 160 Z',
    round: 0,
    topper: 'hat',
    topperAt: { giant: [160, 36], small: [100, 26], smallScale: 0.62 },
    arms: ['M20 128 C2 118 -8 100 -2 82', 'M180 128 C198 118 208 100 202 82'],
    faceY: { giant: 162, small: 108 },
    smallFace: 0.58,
    eyes: [{ x: -58, y: 0, r: 42 }, { x: 58, y: 0, r: 42 }],
    pupil: 0.55,
    lid: 0.42,
    mouth: { y: 66, w: 44, curve: 0.8 },
    teeth: 'buck',
  },
  {
    id: 'sprout',
    name: 'Sprout',
    tagline: 'Nature nerd',
    about: 'Once spent a whole day watching one snail.',
    hello: 'Shall we go and find a bug?',
    ideas: ['Do trees talk?', 'How do bees make honey?', 'What do worms eat?'],
    body: color.green,
    shade: '#00754A',
    bg: color.sky,
    onBody: color.white,
    onBg: color.ink,
    smallPath: 'M100 18 C130 18 145 42 152 76 C160 112 186 130 186 160 C186 186 160 196 100 196 C40 196 14 186 14 160 C14 130 40 112 48 76 C55 42 70 18 100 18 Z',
    round: 0,
    topper: 'leaves',
    topperAt: { giant: [160, 34], small: [100, 22], smallScale: 0.62 },
    arms: ['M26 136 C6 140 -6 158 0 174', 'M174 136 C194 140 206 158 200 174'],
    faceY: { giant: 150, small: 92 },
    smallFace: 0.56,
    eyes: [{ x: -44, y: 0, r: 37 }, { x: 44, y: 0, r: 37 }],
    pupil: 0.58,
    lid: 0,
    mouth: { y: 64, w: 22, curve: 0.8 },
    teeth: 'none',
    freckles: [[-84, 74], [-70, 88], [84, 74], [70, 88]],
  },
  {
    id: 'zizi',
    name: 'Zizi',
    tagline: 'Mad inventor',
    about: 'Built a toaster that butters itself. Mostly.',
    hello: 'Quick, what should we build?',
    ideas: ['How do robots think?', 'What is electricity?', 'Invent something with me'],
    body: '#FFC400',
    shade: '#E8A900',
    bg: '#FF6A3D',
    onBody: color.ink,
    onBg: color.ink,
    smallPath: 'M28 180 L26 88 L48 50 L72 80 L100 28 L128 80 L152 50 L174 88 L172 180 Q100 200 28 180 Z',
    round: 14,
    topper: null,
    topperAt: { giant: [160, 40], small: [100, 30], smallScale: 0.6 },
    arms: ['M24 130 C4 122 -6 104 2 88', 'M176 130 C196 136 206 154 200 172'],
    faceY: { giant: 188, small: 118 },
    smallFace: 0.52,
    eyes: [{ x: -76, y: 8, r: 28 }, { x: 0, y: -10, r: 38 }, { x: 76, y: 8, r: 28 }],
    pupil: 0.55,
    lid: 0,
    mouth: { y: 62, w: 46, curve: 0.7 },
    teeth: 'one',
  },
  {
    id: 'nox',
    name: 'Nox',
    tagline: 'Bedtime storyteller',
    about: 'Speaks softly. Afraid of absolutely nothing.',
    hello: 'Get cosy. Which story tonight?',
    ideas: ['Tell me a sleepy story', 'Why do we dream?', 'What do owls do at night?'],
    body: '#6B3DF5',
    shade: '#5429D4',
    bg: color.lilac,
    onBody: color.white,
    onBg: color.ink,
    smallPath: 'M28 92 L36 28 L74 54 Q100 46 126 54 L164 28 L172 92 C182 130 180 190 100 192 C20 190 18 130 28 92 Z',
    round: 12,
    topper: null,
    topperAt: { giant: [160, 40], small: [100, 30], smallScale: 0.6 },
    arms: ['M22 134 C2 138 -8 156 -2 172', 'M178 134 C198 138 208 156 202 172'],
    faceY: { giant: 168, small: 108 },
    smallFace: 0.56,
    eyes: [{ x: -54, y: 0, r: 38 }, { x: 54, y: 0, r: 38 }],
    pupil: 0.6,
    lid: 0.32,
    mouth: { y: 60, w: 32, curve: 0.8 },
    teeth: 'fangs',
  },
  {
    id: 'puddle',
    name: 'Puddle',
    tagline: 'Art buddy',
    about: 'Believes every wall is an unfinished painting.',
    hello: 'What colour do you feel like?',
    ideas: ['How do I draw a horse?', 'What makes a rainbow?', 'Give me a drawing idea'],
    body: '#FF8FD6',
    shade: '#F26FC2',
    bg: color.mint,
    onBody: color.ink,
    onBg: color.ink,
    smallPath: 'M22 126 C22 78 56 48 100 48 C144 48 178 78 178 126 C178 176 150 196 100 196 C50 196 22 176 22 126 Z',
    round: 0,
    topper: 'ears',
    topperAt: { giant: [160, 84], small: [100, 66], smallScale: 0.56 },
    arms: ['M26 142 C8 150 0 166 6 180', 'M174 142 C196 136 206 116 200 98'],
    faceY: { giant: 162, small: 116 },
    smallFace: 0.56,
    eyes: [{ x: -58, y: 0, r: 32 }, { x: 58, y: 0, r: 32 }],
    pupil: 0.68,
    lid: 0,
    mouth: { y: 42, w: 24, curve: 0.9 },
    teeth: 'none',
    cheeks: { x: 104, y: 42, r: 17, color: '#FF5DB8' },
  },
];

export const getCharacter = (id: CharacterId) => CAST.find((c) => c.id === id) ?? CAST[0];
