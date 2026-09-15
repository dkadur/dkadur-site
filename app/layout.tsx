import type { Metadata } from "next";
import { Anton, Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Deepak Kadur — Software Engineer & Product",
  description:
    "Software engineer who owns the product decisions. Helped found whiz.study, now 100,000+ users. Edge computer vision at Zebra Technologies. CS + Business Management, Stony Brook University '26.",
  metadataBase: new URL("https://dkadur.com"),
  openGraph: {
    title: "Deepak Kadur — Software Engineer & Product",
    description:
      "Software engineer who owns the product decisions. Helped found whiz.study, now 100,000+ users. Edge AI at Zebra.",
    url: "https://dkadur.com",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${anton.variable} ${archivo.variable} ${plexMono.variable}`}>
      <body className="grain bg-ink text-bone">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
