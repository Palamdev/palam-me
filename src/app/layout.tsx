import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://palam.me"),
  title: "François Palamara — palam.me",
  description:
    "Développeur & Créateur — 20 ans de musique électronique, maintenant je construis avec l'IA",
  robots: "index, follow",
  openGraph: {
    title: "François Palamara — palam.me",
    description:
      "Développeur & Créateur — 20 ans de musique électronique, maintenant je construis avec l'IA",
    siteName: "palam.me",
    url: "https://palam.me",
    type: "website",
    images: [{ url: "/screenshots/palam-me.png", width: 2880, height: 1800 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/screenshots/palam-me.png"],
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
