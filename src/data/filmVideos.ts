export type FilmVideo = {
  src: string;
  poster: string;
};

const catPoster = {
  closeup:
    "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1800&q=80",
  window:
    "https://images.unsplash.com/photo-1529778873920-4da4926a72c2?auto=format&fit=crop&w=1800&q=80",
  playful:
    "https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=1800&q=80",
  cozy:
    "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=1800&q=80",
  green:
    "https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=1800&q=80",
  soft:
    "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=1800&q=80",
} as const;

export const petImageFallback = catPoster.closeup;

export type FilmImage = {
  src: string;
};

/** Full-bleed still for the second scroll screen (below the nucleus video hero). */
export const filmSecondReelImage: FilmImage = {
  src: catPoster.playful,
};

/** Mixkit CDN cat loops — local mp4s are too large for GitHub Pages deploy. */
const mixkitCat = {
  hero: "https://assets.mixkit.co/videos/1779/1779-720.mp4",
  play: "https://assets.mixkit.co/videos/22732/22732-720.mp4",
  soft: "https://assets.mixkit.co/videos/1778/1778-720.mp4",
} as const;

/** Primary continuous loop for the nucleus hero — single cat video, no cycling. */
export const filmNucleusHeroVideo: FilmVideo = {
  src: mixkitCat.hero,
  poster: catPoster.closeup,
};

/** Cat-only hero footage for brand reveal and memo screens. */
export const filmHeroVideos: FilmVideo[] = [
  filmNucleusHeroVideo,
  {
    src: mixkitCat.play,
    poster: catPoster.playful,
  },
  {
    src: mixkitCat.soft,
    poster: catPoster.cozy,
  },
];

/** Cat-only footage for adoption film sections below the hero. */
export const filmSecondPageVideos: FilmVideo[] = [
  filmNucleusHeroVideo,
  {
    src: mixkitCat.play,
    poster: catPoster.window,
  },
  {
    src: mixkitCat.soft,
    poster: catPoster.closeup,
  },
  {
    src: mixkitCat.play,
    poster: catPoster.soft,
  },
  {
    src: mixkitCat.hero,
    poster: catPoster.playful,
  },
  {
    src: mixkitCat.soft,
    poster: catPoster.cozy,
  },
];

export const filmPlayReelVideos: FilmVideo[] = filmSecondPageVideos.slice(0, 3);

export const filmReelVideos: FilmVideo[] = [
  filmSecondPageVideos[0],
  {
    src: mixkitCat.play,
    poster: catPoster.playful,
  },
  {
    src: mixkitCat.soft,
    poster: catPoster.window,
  },
];

export const FILM_HERO_CYCLE_SECONDS = 24;
export const FILM_PLAY_REEL_CYCLE_SECONDS = 18;
export const FILM_SECOND_PAGE_CYCLE_SECONDS = 22;
