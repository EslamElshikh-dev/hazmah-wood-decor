import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/noto-sans-arabic";
import "@fontsource-variable/noto-kufi-arabic";
import { SiteHeader, SiteFooter } from "../components/site-chrome";
import { SiteInteractions } from "../components/site-interactions";
import { GoogleAdsTag } from "../components/google-ads-tag";
import { JsonLd } from "../components/service-content";
import { siteSchema } from "../lib/seo";
import { business } from "../lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  applicationName: business.shortName,
  creator: "إسلام الشيخ",
  robots: { index: process.env.VERCEL_ENV !== "preview", follow: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar-SA" dir="rtl">
      <body>
        <GoogleAdsTag />
        <a className="skip-link" href="#main">تخطَّ إلى المحتوى</a>
        <JsonLd data={siteSchema} />
        <SiteHeader />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
        <SiteInteractions />
      </body>
    </html>
  );
}
