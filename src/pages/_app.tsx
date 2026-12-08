import "../app/globals.css";

import type { AppProps } from "next/app";
import { CookieConsentBanner } from "@/modules/privacy/components/CookieConsentBanner";
import { GoogleAnalytics } from "@/modules/privacy/components/GoogleAnalytics";
import { CookieConsentProvider } from "@/modules/privacy/hooks/CookieConsentProvider";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <CookieConsentProvider>
      <Component {...pageProps} />
      <CookieConsentBanner />
      <GoogleAnalytics />
    </CookieConsentProvider>
  );
}
