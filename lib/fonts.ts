import { Inter, Sora } from "next/font/google";

/** Titres — Sora : géométrique, tech premium, lisible */
export const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** Corps — Inter : référence lisibilité UI professionnelle */
export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});
