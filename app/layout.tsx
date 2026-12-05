import type { Metadata } from "next";
import { Bricolage_Grotesque, Source_Sans_3, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const siteUrl = "https://alirustem.com";
const title = "Ali Rustem · IP/MPLS, automation, applied AI";
const description =
  "Senior IP/MPLS network engineer in Ottawa. Service-provider routing, Python automation, and applied AI. Nokia, from Istanbul to Kanata.";
const previewImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Ali Rustem, senior IP/MPLS network engineer. Cartoon portrait in a network lab.",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Ali Rustem",
    locale: "en_CA",
    title,
    description,
    images: [previewImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [previewImage],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
