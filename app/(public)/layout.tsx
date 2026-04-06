import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accueil — Bootcamps, Hub & international",
  description:
    "UltraJobs : accélérez votre carrière sur les marchés internationaux. Bootcamps premium, Hub, travel et agenda événements — IPMD Abidjan.",
  openGraph: {
    title: "UltraJobs",
    description:
      "Plateforme internationale premium pour jeunes professionnels ambitieux.",
    siteName: "UltraJobs",
    locale: "fr_CI",
  },
};

export default function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
