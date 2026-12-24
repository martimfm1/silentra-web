import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { JsonLd, organizationJsonLd } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.silentra.me"),
  title: {
    default: "Silentra — Websites, apps e software à medida",
    template: "%s | Silentra",
  },
  description:
    "A Silentra cria websites, landing pages, aplicações web, SaaS, automações e software à medida para negócios em qualquer parte do mundo. Projetos a partir de 75 €.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Silentra",
    "criação de websites",
    "landing pages",
    "desenvolvimento de aplicações web",
    "SaaS",
    "automações",
    "software à medida",
    "desenvolvimento web",
  ],
  authors: [{ name: "Silentra" }],
  openGraph: {
    title: "Silentra — Websites, apps e software à medida",
    description:
      "Websites, landing pages, aplicações web, SaaS e automações feitos à medida para negócios.",
    url: "https://www.silentra.me",
    siteName: "Silentra",
    locale: "pt_PT",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Silentra — Desenvolvimento digital à medida",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Silentra — Websites, apps e software à medida",
    description:
      "Websites, landing pages, aplicações web, SaaS e automações feitos à medida.",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-PT" className="bg-[#050505]">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <JsonLd data={organizationJsonLd} />
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
