import localFont from "next/font/local";

/**
 * Fonts are self-hosted (SIL Open Font License, see src/fonts/*-OFL.txt):
 * no third-party font requests, and next/font removes layout shift.
 *
 * Note: Winzer Serif, supplied with the brand files, is licensed for personal use
 * only. Once a commercial licence is bought, add its .woff2 files to src/fonts and
 * point `newsreader` below (or a new display font) at them.
 */
export const newsreader = localFont({
  src: [
    { path: "../fonts/newsreader-latin-opsz-normal.woff2", style: "normal", weight: "200 800" },
    { path: "../fonts/newsreader-latin-opsz-italic.woff2", style: "italic", weight: "200 800" },
  ],
  variable: "--font-newsreader",
  display: "swap",
  fallback: ["Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});

export const interTight = localFont({
  src: [{ path: "../fonts/inter-tight-latin-wght-normal.woff2", style: "normal", weight: "100 900" }],
  variable: "--font-inter-tight",
  display: "swap",
  fallback: ["system-ui", "Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});

/** Variation 2 ("magazine") headline face — a geometric sans in the spirit of Gotham. */
export const montserrat = localFont({
  src: [{ path: "../fonts/montserrat-latin-wght-normal.woff2", style: "normal", weight: "100 900" }],
  variable: "--font-montserrat",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
  adjustFontFallback: "Arial",
  // Not preloaded so Variation 1 pages never download it; display: swap + metric-matched fallback avoid layout shift.
  preload: false,
});
