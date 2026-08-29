import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteShell } from "@/components/layout/site-shell";
import { Wordmark } from "@/components/layout/wordmark";
import { getSiteContent } from "@/content";
import { isSiteIndexable, siteUrl } from "@/lib/site-url";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
});

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteContent();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: site.seo.title,
      template: `%s — ${site.seo.siteName}`,
    },
    description: site.seo.description,
    applicationName: site.seo.siteName,
    icons: "/argonauts.svg",
    openGraph: {
      type: "website",
      locale: site.seo.locale,
      siteName: site.seo.siteName,
    },
    twitter: {
      card: "summary_large_image",
    },
    robots: {
      index: isSiteIndexable,
      follow: isSiteIndexable,
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const site = await getSiteContent();
  const copyright = site.footer.copyrightTemplate.replace(
    "{year}",
    String(new Date().getFullYear()),
  );

  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <SiteShell
          footer={
            <SiteFooter
              brand={<Wordmark name={site.brand.name} />}
              copyright={copyright}
              description={site.footer.description}
              linkGroups={site.footer.groups}
              socialLinks={site.social}
            />
          }
          header={
            <SiteHeader
              action={site.headerAction}
              brand={<Wordmark name={site.brand.name} />}
              brandLabel={`${site.brand.name} — beranda`}
              navigationItems={site.navigation}
            />
          }
        >
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
