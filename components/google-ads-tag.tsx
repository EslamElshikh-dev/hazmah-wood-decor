import Script from "next/script";
import { googleAds, googleAdsBootstrap, isGoogleAdsConfigured } from "../lib/google-ads";

export function GoogleAdsTag() {
  // Preview deployments and local development must never send production conversions.
  if (process.env.VERCEL_ENV !== "production" || !isGoogleAdsConfigured(googleAds)) return null;

  return (
    <>
      <Script id="google-ads-init" strategy="beforeInteractive">
        {googleAdsBootstrap(googleAds)}
      </Script>
      <Script id="google-ads-library" strategy="afterInteractive"
        src={"https://www.googletagmanager.com/gtag/js?id=" + googleAds.id} />
    </>
  );
}
