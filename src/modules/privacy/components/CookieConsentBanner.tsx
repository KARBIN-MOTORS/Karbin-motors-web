"use client";

import Link from "next/link";
import { useCookieConsent } from "../hooks/CookieConsentProvider";

export function CookieConsentBanner() {
  const { isReady, isOpen, choice, accept, reject } = useCookieConsent();
  if (!isReady || !isOpen) return null;

  return (
    <section
      aria-describedby="cookie-consent-description"
      aria-labelledby="cookie-consent-title"
      className="fixed bottom-4 left-4 right-20 z-40 max-w-3xl border border-neutral-300 bg-white p-3 text-neutral-950 shadow-2xl sm:right-auto sm:w-[min(42rem,calc(100vw-6rem))] sm:p-5"
    >
      <h2
        className="font-display text-lg font-black uppercase tracking-wide"
        id="cookie-consent-title"
      >
        Preferencias de cookies
      </h2>
      <p
        className="mt-2 text-sm leading-5 text-neutral-700 sm:leading-6"
        id="cookie-consent-description"
      >
        Google Analytics mide visitas solo si aceptas. Sin cookies de
        publicidad. Cambia tu decisión en el pie. Lee la{" "}
        <Link
          className="mx-1 font-bold text-red-700 underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          href="/politica-de-cookies"
        >
          política de cookies
        </Link>
        .
        {choice
          ? " Tus preferencias actuales se actualizarán al elegir."
          : null}
      </p>
      <div className="mt-4 flex gap-3">
        <button
          className="min-h-11 flex-1 border border-neutral-900 bg-neutral-900 px-5 py-3 text-sm font-black uppercase tracking-wide text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          onClick={accept}
          type="button"
        >
          Aceptar
        </button>
        <button
          className="min-h-11 flex-1 border border-neutral-900 bg-neutral-900 px-5 py-3 text-sm font-black uppercase tracking-wide text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          onClick={reject}
          type="button"
        >
          Rechazar
        </button>
      </div>
    </section>
  );
}
