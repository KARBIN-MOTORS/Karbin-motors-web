"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  COOKIE_CONSENT_STORAGE_KEY,
  COOKIE_SETTINGS_EVENT,
} from "../constants/consent.const";
import {
  type CookieConsentChoice,
  updateGoogleConsent,
} from "../utils/google-consent.util";

type CookieConsentContextValue = {
  choice: CookieConsentChoice | null;
  isReady: boolean;
  isOpen: boolean;
  accept: () => void;
  reject: () => void;
  openSettings: () => void;
};

const CookieConsentContext = createContext<CookieConsentContextValue | null>(
  null,
);

function readStoredChoice(): CookieConsentChoice | null {
  try {
    const stored = localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!stored) return null;
    const parsed: unknown = JSON.parse(stored);
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "choice" in parsed &&
      (parsed.choice === "accepted" || parsed.choice === "rejected")
    ) {
      return parsed.choice;
    }
  } catch {
    return null;
  }

  return null;
}

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [choice, setChoice] = useState<CookieConsentChoice | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const storedChoice = readStoredChoice();
    updateGoogleConsent(storedChoice);
    setChoice(storedChoice);
    setIsOpen(storedChoice === null);
    setIsReady(true);

    const handleOpenSettings = () => setIsOpen(true);
    window.addEventListener(COOKIE_SETTINGS_EVENT, handleOpenSettings);
    return () =>
      window.removeEventListener(COOKIE_SETTINGS_EVENT, handleOpenSettings);
  }, []);

  const saveChoice = useCallback((nextChoice: CookieConsentChoice) => {
    updateGoogleConsent(nextChoice);
    try {
      localStorage.setItem(
        COOKIE_CONSENT_STORAGE_KEY,
        JSON.stringify({
          choice: nextChoice,
          updatedAt: new Date().toISOString(),
        }),
      );
    } catch {
      // Consent still applies for the current page when storage is unavailable.
    }
    setChoice(nextChoice);
    setIsOpen(false);
  }, []);

  const openSettings = useCallback(() => setIsOpen(true), []);
  const value = useMemo(
    () => ({
      choice,
      isReady,
      isOpen,
      accept: () => saveChoice("accepted"),
      reject: () => saveChoice("rejected"),
      openSettings,
    }),
    [choice, isReady, isOpen, saveChoice, openSettings],
  );

  return (
    <CookieConsentContext.Provider value={value}>
      {children}
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent() {
  const context = useContext(CookieConsentContext);
  if (!context) {
    throw new Error(
      "useCookieConsent must be used inside CookieConsentProvider",
    );
  }
  return context;
}
