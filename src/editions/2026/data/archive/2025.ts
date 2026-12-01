import type { ArchiveEdition } from "./types";
import { acts } from "./2025-chapters";
import { imagePicker, photoPicker } from "./gallery-folder";
import hero from "../../assets/archive/2025/hero.webp";
import poster from "../../assets/archive/2025/poster.webp";

const photo = photoPicker(
  import.meta.glob<{ default: ImageMetadata }>("../../assets/archive/2025/gallery/*.webp", { eager: true }),
);
const speaker = imagePicker(
  import.meta.glob<{ default: ImageMetadata }>("../../assets/archive/2025/speakers/*.webp", { eager: true }),
);

const RECAP = "https://www.home-assistant.io/blog/2025/04/16/state-of-the-open-home-recap/";

export const edition2025: ArchiveEdition = {
  year: 2025,
  description:
    "Relive State of the Open Home 2025: watch the full livestream chapter by chapter as we look back on the Open Home Foundation’s first year and set out the 2025 roadmap.",
  theme: {
    background: "linear-gradient(267.27deg, #2162ad 14.34%, #b5a2c9 126.72%)",
  },
  hero: {
    image: hero,
    alt: "The State of the Open Home 2025 presenters together on the studio set",
    paragraphs: [
      "A year after the Open Home Foundation was founded, State of the Open Home 2025 looked back on a very big year: Home Assistant doubled to more than 2 million households, and Music Assistant and HACS became Foundation projects.",
      "Streamed live on April 12, the program celebrated our community, shared what’s next for the Works with Home Assistant program, and set out the 2025 roadmap, including plans for a new device database.",
    ],
  },
  livestream: {
    videoId: "o4Vctz1_KYE",
    poster,
    acts,
    defaultOpenAct: 1,
  },
  speakers: {
    intro: "The people who took to the stage to share what we’d been building.",
    photos: [
      { firstName: "Paulus", lastName: "Schoutsen", role: "President", company: "Open Home Foundation", image: speaker("paulus") },
      { firstName: "Miranda", lastName: "Bishop", role: "Partnership Manager", company: "Open Home Foundation", image: speaker("miranda") },
      { firstName: "Ben", lastName: "Bangert", role: "Co-founder and CTO", company: "Nabu Casa", image: speaker("ben") },
      { firstName: "Annika", lastName: "Schulz", role: "UX Researcher", company: "Open Home Foundation", image: speaker("annika") },
      { firstName: "Marcel", lastName: "van der Veldt", role: "Lead of Ecosystem", company: "Open Home Foundation", image: speaker("marcel") },
      { firstName: "Madelena", lastName: "Mak", role: "Lead of Product & Design", company: "Open Home Foundation", image: speaker("madelena") },
      { firstName: "Franck", lastName: "Nijhof", role: "Lead of Home Assistant", company: "Open Home Foundation", image: speaker("franck") },
      { firstName: "Mike", lastName: "Hansen", role: "Voice tech lead", company: null, image: speaker("mike") },
    ],
  },
  gallery: {
    intro: "A look back at State of the Open Home 2025, on and behind the scenes.",
    rows: [
      [
        photo("control-room-thumbs-up", "The production crew giving a thumbs up from the control room", "landscape"),
        photo("sofa-conversation", "Two presenters in conversation on the sofas in front of the big screen", "landscape"),
        photo("mic-check", "A crew member fitting a presenter’s microphone before going live", "portrait"),
        photo("sofa-under-the-screen", "Two presenters chatting on the sofa set under the State of the Open Home 2025 screen", "landscape"),
        photo("sofa-laptop-chat", "Miranda Bishop talking with a guest on the sofa set", "landscape"),
        photo("franck-at-desk", "Franck Nijhof presenting from the desk", "portrait"),
        photo("camera-on-desk", "A studio camera trained on the presenter’s desk", "portrait"),
        photo("studio-wide-presenter", "A wide view of the studio as a presenter rehearses on set", "landscape"),
      ],
      [
        photo("voice-pe-demo", "A presenter talking about Home Assistant Voice Preview Edition", "portrait"),
        photo("presenter-at-desk", "Annika Schulz presenting from the desk", "landscape"),
        photo("armchair-guest", "A guest in a pink jacket in an armchair on the sofa set", "portrait"),
        photo("sofa-set-wide", "A wide view of a conversation on the sofa set", "landscape"),
        photo("armchair-chat", "A guest relaxing in an armchair on set", "landscape"),
        photo("behind-the-camera", "A conversation on the sofa set seen from behind a camera", "portrait"),
        photo("studio-crew-wide", "The crew and cameras at work across the studio", "landscape"),
        photo("backstage-smile", "Miranda Bishop smiling backstage", "portrait"),
      ],
    ],
  },
  keepExploring: [
    {
      title: "Read the recap",
      description: "Paulus Schoutsen’s write-up, “2 million homes strong”, on the Home Assistant blog.",
      href: RECAP,
    },
    {
      title: "Explore the roadmap",
      description: "See what we’re working on now, and tell us what is missing.",
      href: "https://github.com/orgs/OpenHomeFoundation/projects/8",
    },
    {
      title: "Catch the newsletter",
      description: "“Big first year, bigger second”: a look back at the event, from the Open Home Foundation newsletter.",
      href: "https://newsletter.openhomefoundation.org/big-first-year-bigger-second/",
    },
  ],
  card: {
    image: hero,
    alt: "The State of the Open Home 2025 presenters together on the studio set",
    recapHref: RECAP,
  },
};
