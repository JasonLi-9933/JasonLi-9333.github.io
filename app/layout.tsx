import type { Metadata } from "next";
import { Space_Grotesk, Zen_Kaku_Gothic_New } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-grotesk",
});

const zenKaku = Zen_Kaku_Gothic_New({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-kaku",
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const siteUrl = `https://jasonli-9933.github.io${basePath}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Jason Li — Software Engineer",
  description:
    "Jason (Haotian) Li — software engineer based in Vancouver, BC. Open source, work, and a blog of things learned along the way.",
  icons: { icon: `${basePath}/favicon.svg` },
  alternates: {
    types: { "application/rss+xml": `${basePath}/feed.xml` },
  },
  openGraph: {
    title: "Jason Li — Software Engineer",
    description:
      "Software engineer in Vancouver, BC. Open source, work, and a blog — city pop minimal.",
    url: siteUrl,
    siteName: "Jason Li",
    type: "website",
    images: [{ url: `${basePath}/og.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jason Li — Software Engineer",
    description:
      "Software engineer in Vancouver, BC. Open source, work, and a blog — city pop minimal.",
    images: [`${basePath}/og.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${zenKaku.variable}`}>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
