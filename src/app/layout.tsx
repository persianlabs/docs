import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "@uix/design-system/styles/vazirmatn.css";
import "./globals.css";

const THEME_SCRIPT =
  '(function(){try{var s=localStorage.getItem("theme");var m=window.matchMedia("(prefers-color-scheme: dark)").matches;var d=s==="dark"||(s!=="light"&&m);var r=document.documentElement;r.classList.toggle("dark",d);r.style.colorScheme=d?"dark":"light"}catch(e){}})()';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || "https://docs.persian-labs.ir").replace(/\/+$/, "");
const SITE_NAME = "Persian Labs Docs";
const TITLE = "Persian Labs Docs — مستندات ایرانی، برای LLM";
const DESCRIPTION =
  "فهرست ۵۵ سرویس ایرانی در ۱۰ دسته‌بندی؛ llms.txt، llms-full، OpenAPI، MCP و Agent Skill. هر سرویس یک صفحهٔ Markdown و هر دسته یک فهرست جدا دارد.";
const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Persian Labs Docs — مستندات سرویس‌های ایرانی برای LLM",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "Persian Labs", url: "https://persian-labs.ir" }],
  creator: "Persian Labs",
  publisher: "Persian Labs",
  category: "technology",
  keywords: [
    "Persian Labs",
    "Persian Labs Docs",
    "Iranian APIs",
    "API ایران",
    "سرویس‌های ایرانی",
    "llms.txt",
    "llms-full",
    "OpenAPI",
    "MCP",
    "AI agents",
    "مستندات برای LLM",
    "زرین‌پال",
    "کاوه‌نگار",
    "بله",
    "نشان",
  ],
  alternates: {
    canonical: "/",
    types: {
      "text/plain": "/llms.txt",
      "application/xml": "/sitemap.xml",
    },
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: "/",
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    // oxlint-disable-next-line uix/semantic-tokens-only -- viewport themeColor only accepts literal colour values
    { media: "(prefers-color-scheme: light)", color: "oklch(0.976 0.002 247.8)" },
    // oxlint-disable-next-line uix/semantic-tokens-only -- viewport themeColor only accepts literal colour values
    { media: "(prefers-color-scheme: dark)", color: "oklch(0 0 0)" },
  ],
};

const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  alternateName: "Persian Labs — Docs",
  url: `${SITE_URL}/`,
  description: DESCRIPTION,
  inLanguage: "fa-IR",
  publisher: {
    "@type": "Organization",
    name: "Persian Labs",
    url: "https://persian-labs.ir",
    sameAs: ["https://github.com/persianlabs/docs"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_JSON_LD) }}
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
