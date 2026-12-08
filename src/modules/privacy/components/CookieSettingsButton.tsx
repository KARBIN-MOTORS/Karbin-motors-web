"use client";

import { COOKIE_SETTINGS_EVENT } from "../constants/consent.const";

export function CookieSettingsButton() {
  return (
    <button
      className="text-left text-xs font-semibold text-neutral-300 underline underline-offset-2 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
      onClick={() => window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT))}
      type="button"
    >
      Configurar cookies
    </button>
  );
}
