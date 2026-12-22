import "~/styles/globals.css";

import { Analytics } from "@vercel/analytics/react";
import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { SiteFooter } from "~/components/site/siteFooter";
import { SiteHeader } from "~/components/site/siteHeader";
import { site } from "~/content/site";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

const description =
  "Joe Villavicencio is a full-stack product engineer in Oakland who builds web products in TypeScript and React. Looking for a full-time role in the Bay Area or remote.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}, ${site.role.toLowerCase()}`,
    template: `%s | ${site.name}`,
  },
  description,
  openGraph: { type: "website", siteName: site.name },
  twitter: { card: "summary_large_image", creator: "@hone1er" },
};

export const viewport: Viewport = { themeColor: "#f7bd1d" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <a
          href="#main"
          className="sr-only rounded bg-foreground text-background focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:px-4 focus:py-3"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
