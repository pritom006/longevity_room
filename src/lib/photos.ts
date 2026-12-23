/**
 * The client's own photographs of the venue, by file name in public/photos.
 * They show in their true colours. The green grade is only for the stock
 * stand-ins, so those sit together until real photos replace them: add a
 * name here when its stand-in is replaced.
 */
const ownPhotos = new Set([
  "hero",
  "infrared-sauna",
  "contrast-therapy",
  "cold-plunge",
  "lymphatic-body-roller",
  "reception",
]);

/** The grade class for a photograph: "graded" for a stand-in, nothing for the client's own photos. */
export function grade(src: string) {
  const name = src.split("/").pop()?.replace(/\.\w+$/, "") ?? "";
  return ownPhotos.has(name) ? "" : "graded";
}
