import localFont from "next/font/local";

/**
 * Font of the titles, with all weights from light to bold in one file.
 *
 * The file is here and not loaded from Google Fonts, because that makes some builds
 * fail by chance. It has Latin letters only. The other texts use Palatino, which
 * comes with the operating system.
 */
export const cormorantGaramond = localFont({
  src: "./fonts/cormorant-garamond-latin.woff2",
  weight: "300 700",
  variable: "--font-cormorant",
  adjustFontFallback: "Times New Roman",
});
