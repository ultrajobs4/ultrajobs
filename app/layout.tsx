import type { Metadata } from "next";
import { inter, sora } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "UltraJobs",
    template: "%s | UltraJobs",
  },
  description:
    "Plateforme premium internationale : bootcamps, Hub business, TravelBootcamps et événements.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${sora.variable} ${inter.variable} h-full scroll-smooth antialiased`}
    >
      <body
        className={`${inter.className} min-h-full bg-[#1E1E22] text-[#D9D9D9]`}
      >
        {children}
      </body>
    </html>
  );
}
