import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono, Reenie_Beanie } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const reenie = Reenie_Beanie({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-reenie",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Deepak Kadur",
  description:
    "Software engineer building AI products. Founding engineer at whiz.study, now 100,000+ users. Agentic AI at Zebra Technologies. CS + Business Management, Stony Brook University.",
  metadataBase: new URL("https://dkadur.com"),
  openGraph: {
    title: "Deepak Kadur",
    description:
      "Software engineer building AI products. Founding engineer at whiz.study, now 100,000+ users. Agentic AI at Zebra Technologies.",
    url: "https://dkadur.com",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${plexMono.variable} ${reenie.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
