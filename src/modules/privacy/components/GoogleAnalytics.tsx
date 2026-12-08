"use client";

import Script from "next/script";
import { useCookieConsent } from "../hooks/CookieConsentProvider";
import { isGoogleAnalyticsConfigured } from "../utils/google-consent.util";

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export function GoogleAnalytics() {
  const { choice } = useCookieConsent();
  if (!isGoogleAnalyticsConfigured || choice !== "accepted" || !measurementId) {
    return null;
  }

  return (
    <Script
      id="google-analytics"
      src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      strategy="afterInteractive"
      onLoad={() => {
        window.gtag?.("js", new Date());
        window.gtag?.("config", measurementId);
      }}
    />
  );
}
