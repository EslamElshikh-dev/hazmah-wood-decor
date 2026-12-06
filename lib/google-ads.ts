export type GoogleAdsConfiguration = {
  id: string;
  phoneLabel: string;
  whatsappLabel: string;
};

// These are public tag identifiers, not credentials. Vercel supplies them at build time.
export const googleAds: GoogleAdsConfiguration = {
  id: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "",
  phoneLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_PHONE_LABEL ?? "",
  whatsappLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL ?? "",
};

export function isGoogleAdsConfigured(config: GoogleAdsConfiguration) {
  return /^AW-\d+$/.test(config.id)
    && /^[\w-]+$/.test(config.phoneLabel)
    && /^[\w-]+$/.test(config.whatsappLabel)
    && config.phoneLabel !== config.whatsappLabel;
}

export function googleAdsBootstrap(config: GoogleAdsConfiguration) {
  if (!isGoogleAdsConfigured(config)) return "";
  return `window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
window.gtag('js', new Date());
window.gtag('config', ${JSON.stringify(config.id)}, {allow_ad_personalization_signals: false});`;
}
