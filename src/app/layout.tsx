import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource-variable/unbounded/index.css";
import "./globals.css";
import { config } from "@/data/config";
import SiteFrame from "@/components/site-frame";
import { Providers } from "@/components/providers";

const image = {
  url: "/assets/seo/og-image.png",
  width: 1200,
  height: 630,
  alt: "Harsh Awasthi and his interactive technology keyboard",
};
export const metadata: Metadata = {
  metadataBase: new URL(
    config.site || "http://localhost:" + (process.env.PORT || "3000"),
  ),
  alternates: config.site ? { canonical: "./" } : undefined,
  title: config.title,
  description: config.description.long,
  keywords: config.keywords,
  authors: [{ name: config.author }],
  openGraph: {
    title: config.title,
    description: config.description.short,
    url: config.site ? "./" : undefined,
    images: [image],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: config.title,
    description: config.description.short,
    images: [image.url],
  },
  robots: { index: Boolean(config.site), follow: true },
};
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: config.author,
  jobTitle: config.tagline,
  url: config.site || undefined,
  description: config.description.long,
  sameAs: Object.values(config.social),
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="font-sans" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
      </head>
      <body>
        <Providers>
          <SiteFrame>{children}</SiteFrame>
        </Providers>
      </body>
    </html>
  );
}
