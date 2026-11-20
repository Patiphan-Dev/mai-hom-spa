/**
 * Every image slot on the site. Each id maps to `public/media/<id>.webp`.
 * Prompts for generating these files live in docs/MEDIA-PROMPTS.md.
 */
export const MEDIA_IDS = [
  "hero-lobby",
  "about-reception",
  "svc-thai-massage",
  "svc-aroma-oil",
  "svc-foot-reflex",
  "svc-office-relief",
  "svc-herbal-compress",
  "svc-hot-stone",
  "svc-body-scrub",
  "svc-facial",
  "pkg-signature",
  "pkg-couple-room",
  "therapist-hands-thai",
  "therapist-hands-oil",
  "therapist-facial-tools",
  "therapist-stretch-back",
  "gal-single-room",
  "gal-tea-lounge",
  "gal-shower-suite",
  "gal-courtyard",
  "promo-gift-voucher",
] as const;

export type MediaId = (typeof MEDIA_IDS)[number];
