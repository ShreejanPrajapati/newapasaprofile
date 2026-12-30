/**
 * Frames from Newa Pasa's own films, used where a page needs a wide picture
 * without lettering on it. YouTube keeps three frames of every video.
 */
export interface Still {
  videoId: string;
  frame: 1 | 2 | 3;
  /** What the frame shows. */
  alt: string;
  /** Enlarges the frame to crop letterbox bars or a corner logo. */
  zoom?: number;
  /** CSS object-position, for narrow or wide crops. */
  position?: string;
}

/** Films whose YouTube thumbnail has black bars above and below. */
const LETTERBOX_ZOOM = 1.34;
const LETTERBOXED = ["TR95GRdKHYI", "3afopC0k0_E"];

/** How far to enlarge a YouTube picture so that no black bars show. */
export function getLetterboxZoom(url: string): number | undefined {
  return LETTERBOXED.some((id) => url.includes(`/vi/${id}/`))
    ? LETTERBOX_ZOOM
    : undefined;
}

export const STILLS = {
  drummers: {
    videoId: "73tVyW7akoo",
    frame: 2,
    alt: "Drummers and dancers covered in vermilion powder at Biska Jatra",
    position: "50% 35%",
  },
  procession: {
    videoId: "73tVyW7akoo",
    frame: 1,
    alt: "Men dancing beside a large drum at Biska Jatra",
  },
  vermilion: {
    videoId: "kzuytZOVksE",
    frame: 1,
    alt: "Boys rubbing vermilion powder on each other's faces at Biska Jatra",
    zoom: 1.35,
  },
  mahakaliMask: {
    videoId: "iEr-1_coty0",
    frame: 3,
    alt: "A painted Mahakali mask with a gilded crown",
    zoom: 1.3,
  },
  flame: {
    videoId: "0b50wBLDpYQ",
    frame: 1,
    alt: "A boy watching a ritual flame at night",
    position: "60% 40%",
  },
  candle: {
    videoId: "3afopC0k0_E",
    frame: 2,
    alt: "A man holding up a small oil lamp before sunrise",
    zoom: LETTERBOX_ZOOM,
  },
  shrine: {
    videoId: "3afopC0k0_E",
    frame: 3,
    alt: "Elders gathered at a stone shrine in Patan",
    zoom: LETTERBOX_ZOOM,
  },
  dhime: {
    videoId: "LyuAVxP5Blk",
    frame: 2,
    alt: "An elder seated on the floor playing a dhime drum",
    zoom: LETTERBOX_ZOOM,
  },
  maskedDancer: {
    videoId: "yBqxnbxvghY",
    frame: 1,
    alt: "A masked Bhaila dancer among a crowd in Madhyapur Thimi",
    position: "50% 30%",
  },
  courtyard: {
    videoId: "2qYzNK28gaI",
    frame: 2,
    alt: "Dancers practising in a courtyard in front of an audience",
  },
  storyteller: {
    videoId: "Wz7jgjjGM9A",
    frame: 2,
    alt: "A man in a Dhaka topi speaking beside a lamplit shrine",
    position: "60% 40%",
  },
  yomari: {
    videoId: "JFpCzYUpJI0",
    frame: 3,
    alt: "Hands opening a yomari to show its molasses filling",
    zoom: 1.2,
  },
} satisfies Record<string, Still>;
