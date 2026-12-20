// Where each section starts (y) and how tall it is (h), in Figma px.
// These match the "export / bg-<section>" slices. If design moves a guide,
// change it here and re-export the two sections that touch it.
export const LAYOUT = {
  hero: { y: 0, h: 1100 },
  about: { y: 1100, h: 660 },
  tracks: { y: 1760, h: 2740 },
  schedule: { y: 4500, h: 1950 },
  speakers: { y: 6450, h: 1282 },
  sponsors: { y: 7732, h: 1085 },
  faqs: { y: 8817, h: 1149 },
}
