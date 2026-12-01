import type { ArchiveEdition } from "./types";
import { acts } from "./2024-chapters";
import { imagePicker, photoPicker } from "./gallery-folder";
import hero from "../../assets/archive/2024/hero.webp";
import card from "../../assets/archive/2024/gallery/group-line-up.webp";
import poster from "../../assets/archive/2024/poster.webp";

const photo = photoPicker(
  import.meta.glob<{ default: ImageMetadata }>("../../assets/archive/2024/gallery/*.webp", { eager: true }),
);
const speaker = imagePicker(
  import.meta.glob<{ default: ImageMetadata }>("../../assets/archive/2024/speakers/*.webp", { eager: true }),
);

const RECAP = "https://www.home-assistant.io/blog/2024/04/24/state-of-the-open-home-2024/";

export const edition2024: ArchiveEdition = {
  year: 2024,
  description:
    "Relive State of the Open Home 2024: watch the full livestream chapter by chapter, including the launch of the Open Home Foundation.",
  theme: {
    background: "linear-gradient(262.22deg, #0cbef5 4.25%, #ac9cd1 94.66%)",
    tone: "dark",
  },
  hero: {
    image: hero,
    alt: "A camera operator filming the panel on the State of the Open Home 2024 studio set",
    paragraphs: [
      "State of the Open Home 2024 was the night we unveiled the Open Home Foundation: a new non-profit created to fight for privacy, choice, and sustainability in the smart home.",
      "Streamed live on April 20, it brought together the people behind Home Assistant, WLED, Zigbee2MQTT, Rhasspy and Z-Wave JS, celebrated an estimated 1 million Home Assistant installations, and shared a roadmap full of new features.",
    ],
  },
  livestream: {
    videoId: "oa__fLArsFk",
    poster,
    acts,
    defaultOpenAct: 0,
  },
  speakers: {
    intro: "The people who took to the stage to share what we’d been building.",
    photos: [
      { firstName: "Paulus", lastName: "Schoutsen", role: "President", company: "Open Home Foundation", image: speaker("paulus") },
      { firstName: "Mike", lastName: "Hansen", role: "Voice tech lead", company: null, image: speaker("mike") },
      { firstName: "Franck", lastName: "Nijhof", role: "Lead of Home Assistant", company: "Open Home Foundation", image: speaker("franck") },
      { firstName: "Uwe", lastName: "Bernitt", role: "Hardware lead", company: null, image: speaker("uwe") },
      { firstName: "Madelena", lastName: "Mak", role: "Lead of Product & Design", company: "Open Home Foundation", image: speaker("madelena") },
    ],
  },
  gallery: {
    intro: "A look back at State of the Open Home 2024, on and behind the scenes.",
    rows: [
      [
        photo("camera-on-panel", "A camera operator filming the panel at the long studio table", "landscape"),
        photo("presenter-red-jacket", "A presenter in a red jacket at the studio desk", "portrait"),
        photo("group-line-up", "The State of the Open Home 2024 team lined up behind the studio table", "landscape"),
        photo("unboxing-at-the-table", "A presenter showing hardware from a stack of boxes at the table", "landscape"),
        photo("panel-at-the-table", "A panel discussion around the studio table under the State of the Open Home screen", "landscape"),
        photo("paulus-at-desk", "Paulus Schoutsen presenting from the desk", "portrait"),
      ],
      [
        photo("camera-on-presenter", "A camera crew filming the presenter at the desk", "landscape"),
        photo("empty-set", "The empty studio set lit up before the show", "landscape"),
        photo("crew-on-set", "Crew and presenters chatting on set between segments", "portrait"),
        photo("camera-monitor", "A camera monitor showing the live shot", "portrait"),
        photo("franck-at-desk", "Franck Nijhof presenting from the desk", "landscape"),
      ],
    ],
  },
  keepExploring: [
    {
      title: "Read the recap",
      description: "“Thinking Bigger”: the full write-up of the event on the Home Assistant blog.",
      href: RECAP,
    },
    {
      title: "Explore the roadmap",
      description: "See what we’re working on now, and tell us what is missing.",
      href: "https://github.com/orgs/OpenHomeFoundation/projects/8",
    },
    {
      title: "Catch the newsletter",
      description: "“Announcing the Open Home Foundation”: the newsletter sent the day after the event.",
      href: "https://newsletter.openhomefoundation.org/announcing-the-open-home-foundation/",
    },
  ],
  card: {
    image: card,
    alt: "The State of the Open Home 2024 team lined up behind the studio table",
    recapHref: RECAP,
  },
};
