export const galleryImages = [
  "/assets/rifa-solar/solar-gallery-01.svg",
  "/assets/rifa-solar/solar-gallery-02.svg",
  "/assets/rifa-solar/solar-gallery-03.svg",
  "/assets/rifa-solar/solar-gallery-04.svg",
];

export const galleryVideos: string[] = [];

export const featuredImages = {
  hero: "/assets/rifa-solar/rifa-hero.png",
  storeHero: "/assets/rifa-solar/solar-store.svg",
  about: "/assets/rifa-solar/solar-raffle.svg",
  bannerOne: "/assets/rifa-solar/solar-gallery-01.svg",
  bannerTwo: "/assets/rifa-solar/solar-gallery-02.svg",
  bannerThree: "/assets/rifa-solar/solar-gallery-03.svg",
};

const imageByKey: Record<string, string> = {
  wood: "/assets/rifa-solar/solar-raffle.svg",
  gold: "/assets/rifa-solar/rifa-hero.png",
  dark: "/assets/rifa-solar/solar-store.svg",
};

export const homeGalleryImages = [
  "/assets/rifa-solar/solar-gallery-01.svg",
  "/assets/rifa-solar/solar-gallery-02.svg",
  "/assets/rifa-solar/solar-gallery-03.svg",
  "/assets/rifa-solar/solar-gallery-04.svg",
];

export function imageFor(value: string | undefined, fallback = featuredImages.hero) {
  if (!value) return fallback;
  if (
    value.startsWith("/") ||
    value.startsWith("data:image/") ||
    value.startsWith("http://") ||
    value.startsWith("https://")
  )
    return value;
  return imageByKey[value] ?? fallback;
}
