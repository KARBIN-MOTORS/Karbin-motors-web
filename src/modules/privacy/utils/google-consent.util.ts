import {
  CONSENT_ANALYTICS_GRANTED,
  CONSENT_DENIED,
} from "../constants/consent.const";

export type CookieConsentChoice = "accepted" | "rejected";

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
export const isGoogleAnalyticsConfigured = Boolean(
  measurementId && /^G-[A-Z0-9]+$/.test(measurementId),
);

export function updateGoogleConsent(choice: CookieConsentChoice | null) {
  if (!isGoogleAnalyticsConfigured || typeof window === "undefined") return;

  window.dataLayer = window.dataLayer ?? [];
  window.gtag ??= (...args: unknown[]) => {
    window.dataLayer?.push(args);
  };

  if (!window.__karbinConsentDefaultSet) {
    window.gtag("consent", "default", CONSENT_DENIED);
    window.__karbinConsentDefaultSet = true;
  }

  window.gtag(
    "consent",
    "update",
    choice === "accepted" ? CONSENT_ANALYTICS_GRANTED : CONSENT_DENIED,
  );
}

declare global {
  interface Window {
    __karbinConsentDefaultSet?: boolean;
  }
}
