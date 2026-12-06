"use client";

import { useEffect } from "react";
import { bindSiteInteractions, type MeasurementWindow } from "../lib/contact-tracking";
import { googleAds } from "../lib/google-ads";
import { business } from "../lib/site";

export function SiteInteractions() {
  useEffect(() => {
    return bindSiteInteractions(document, window as MeasurementWindow, {
      ...googleAds,
      phone: business.internationalPhone.replace(/\D/g, ""),
    });
  }, []);

  return null;
}
