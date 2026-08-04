/**
 * Everything you'd want to edit before sending the link out lives in this file.
 * Change it, commit, push — Vercel redeploys.
 *
 * Anything left as "" renders as "To confirm" in muted ink, which is honest and
 * shows a publisher exactly which credits still need settling.
 */

export type Track = {
  /** Displayed as 01, 02, ... in listing order */
  n: number;
  title: string;
  /** File in public/audio/ */
  src: string;
  /** Seconds. A placeholder until the audio metadata loads. */
  duration: number;
  /** Optional line under the title in the track list. Leave "" to hide. */
  note: string;
  /** Everyone credited as composer on Ditto. Comma-separated for more than one. */
  composer: string;
  /** Credited as songwriter / lyricist on Ditto. */
  lyricist: string;
  isrc: string;
};

export const RELEASE = {
  artist: "Ayelet HaShachar",
  title: "V’ranenu V’zameru",
  /** Top-left of every screen. */
  eyebrow: "Private pre-release listening — not for distribution",
  /** Top-right. Write it however you'd say it: "10 August 2026", "TBC". */
  releaseDate: "10 August 2026",
  releaseType: "EP",
  label: "Independent",
  distributor: "Ditto Music",
  genre: "Folk / World",
  language: "Hebrew",
  upc: "5064021876995",
  copyright: "2026 Ayelet HaShachar Sydney",

  /** The two or three lines a publisher reads before pressing play. */
  blurb:
    "A Jewish community in Sydney that gathers around music, running services since 2018. Five songs of Hebrew liturgy — traditional and contemporary texts over repeating melodies.",
  /** Short facts, shown as a row. Keep each one to a couple of words. */
  facts: ["5 tracks", "18 minutes", "Folk / World", "Hebrew"],

  contactEmail: "gpillemer@gmail.com",
  /** The ask, in your own words. */
  notice:
    "These recordings are shared privately for review and for confirming rights and credits. Please don't distribute or repost them, or share the link on.",
};

export const TRACKS: Track[] = [
  {
    n: 1,
    title: "Hineh Ze Bah",
    src: "/audio/00-hineh-zebah.mp3",
    duration: 209,
    note: "",
    composer: "Yoel Sykes, Ruth Gan Kagan, Daphna Rosenberg",
    lyricist: "Yoel Sykes",
    isrc: "GXLF32662444",
  },
  {
    n: 2,
    title: "Hari’u",
    src: "/audio/01-hariyu.mp3",
    duration: 279,
    note: "",
    composer: "Rina Epstein",
    lyricist: "Rina Epstein",
    isrc: "GXLF32662445",
  },
  {
    n: 3,
    title: "Ya’aloz Sadai",
    src: "/audio/02-yaaloz-sodei.mp3",
    duration: 204,
    note: "",
    composer: "Yoel Sykes, Navot Ben Barak",
    lyricist: "Yoel Sykes",
    isrc: "GXLF32662446",
  },
  {
    n: 4,
    title: "Ayala",
    src: "/audio/03-ayala.mp3",
    duration: 241,
    note: "",
    composer: "Eliav Oval-Naman",
    lyricist: "Yona Wallach",
    isrc: "GXLF32662447",
  },
  {
    n: 5,
    title: "Yismechu",
    src: "/audio/04-yismechu.mp3",
    duration: 197,
    note: "",
    composer: "Daphna Rosenberg",
    lyricist: "Daphna Rosenberg",
    isrc: "GXLF32662448",
  },
];

/** The release fields as they go to Ditto. Order is the order they appear. */
export const METADATA: { label: string; value: string }[] = [
  { label: "Release title", value: RELEASE.title },
  { label: "Artist", value: RELEASE.artist },
  { label: "Release type", value: RELEASE.releaseType },
  { label: "Release date", value: RELEASE.releaseDate },
  { label: "Label", value: RELEASE.label },
  { label: "Distributor", value: RELEASE.distributor },
  { label: "Genre", value: RELEASE.genre },
  { label: "Language", value: RELEASE.language },
  { label: "UPC", value: RELEASE.upc },
  { label: "Copyright", value: `© ${RELEASE.copyright}` },
];

/**
 * Empty until the EP is out. Add the official pages here and they appear under
 * the blurb — that's the switch from "private player" to "public signpost".
 */
export const STREAMING: { name: string; url: string }[] = [];

export const PLACEHOLDER = "To confirm";

export const LOGIN_COPY = {
  heading: "Ayelet HaShachar",
  prompt: "Enter the passcode from the email.",
  label: "Passcode",
  submit: "Listen",
  wrong: "That passcode doesn't match. Check the email, or reply and I'll resend it.",
  locked: "Too many tries. Wait a few minutes and start again.",
};
