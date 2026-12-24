import type { StaticImageData } from "next/image";
import advancedAesthetics from "../../public/photos/advanced-aesthetics.jpg";
import bodyCompositionScan from "../../public/photos/body-composition-scan.jpg";
import coldPlunge from "../../public/photos/cold-plunge.jpg";
import contrastTherapy from "../../public/photos/contrast-therapy.jpg";
import hero from "../../public/photos/hero.jpg";
import hrvBreathwork from "../../public/photos/hrv-breathwork.jpg";
import hydrogenInhalation from "../../public/photos/hydrogen-inhalation.jpg";
import infraredSauna from "../../public/photos/infrared-sauna.jpg";
import lymphaticBodyRoller from "../../public/photos/lymphatic-body-roller.jpg";
import reception from "../../public/photos/reception.jpg";
import ridge from "../../public/photos/ridge.jpg";
import valdStrengthTesting from "../../public/photos/vald-strength-testing.jpg";
import valley from "../../public/photos/valley.jpg";
import vo2Max from "../../public/photos/vo2-max.jpg";

/**
 * Every photograph in public/photos, imported so its URL carries a content
 * hash: a file replaced under the same name is never served from a stale
 * image cache. Add new photos here as well as to the folder.
 */
const files: Record<string, StaticImageData> = {
  "advanced-aesthetics": advancedAesthetics,
  "body-composition-scan": bodyCompositionScan,
  "cold-plunge": coldPlunge,
  "contrast-therapy": contrastTherapy,
  hero,
  "hrv-breathwork": hrvBreathwork,
  "hydrogen-inhalation": hydrogenInhalation,
  "infrared-sauna": infraredSauna,
  "lymphatic-body-roller": lymphaticBodyRoller,
  reception,
  ridge,
  "vald-strength-testing": valdStrengthTesting,
  valley,
  "vo2-max": vo2Max,
};

/**
 * The client's own photographs of the venue. They show in their true colours.
 * The green grade is only for the stock stand-ins, so those sit together until
 * real photos replace them: add a name here when its stand-in is replaced.
 */
const ownPhotos = new Set([
  "hero",
  "infrared-sauna",
  "contrast-therapy",
  "cold-plunge",
  "lymphatic-body-roller",
  "reception",
]);

const nameOf = (src: string) => src.split("/").pop()?.replace(/\.\w+$/, "") ?? "";

/** A photograph by path or name, e.g. "/photos/cold-plunge.jpg" or "cold-plunge". */
export function photo(src: string): StaticImageData | string {
  return files[nameOf(src)] ?? src;
}

/** Whether a photograph is the client's own (rather than a stock stand-in). */
export function ownPhoto(src: string) {
  return ownPhotos.has(nameOf(src));
}

/** The grade class for a photograph: "graded" for a stand-in, nothing for the client's own photos. */
export function grade(src: string) {
  return ownPhotos.has(nameOf(src)) ? "" : "graded";
}
