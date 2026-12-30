export type Artist = {
  /** Artist's real name. Left empty until confirmed; nothing is shown in its place. */
  name?: string;
  /** Short caption. Pre-filled only where the photograph itself shows the instrument. */
  role?: string;
  /** Where the spotlight rests, as a fraction of the picture's width and height. */
  at: [x: number, y: number];
};

export type Troupe = { id: string; src: string; width: number; height: number; alt: string; artists: Artist[] };

export const LEAD = {
  src: "/assets/cast/lead.webp",
  alt: "Lead singer performing with a microphone",
  name: undefined as string | undefined,
  role: "Vocals" as string | undefined,
};

export const TROUPES: Troupe[] = [
  {
    id: "band",
    src: "/assets/cast/band.webp",
    width: 1510,
    height: 1042,
    alt: "Five musicians in brown leather jackets, two of them with guitars",
    artists: [
      { at: [0.285, 0.21], role: "Guitar" },
      { at: [0.473, 0.17] },
      { at: [0.685, 0.2], role: "Bass Guitar" },
      { at: [0.57, 0.55] },
      { at: [0.28, 0.56] },
    ],
  },
  {
    id: "seniors",
    src: "/assets/cast/seniors.webp",
    width: 1322,
    height: 1018,
    alt: "Four artists in formal black jackets",
    artists: [{ at: [0.4, 0.3] }, { at: [0.185, 0.36] }, { at: [0.645, 0.34] }, { at: [0.86, 0.42] }],
  },
];
