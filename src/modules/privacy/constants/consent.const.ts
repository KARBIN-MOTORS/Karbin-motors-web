export const COOKIE_CONSENT_STORAGE_KEY = "karbin-cookie-consent-v1";
export const COOKIE_SETTINGS_EVENT = "karbin:open-cookie-settings";

export const CONSENT_DENIED = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
} as const;

export const CONSENT_ANALYTICS_GRANTED = {
  analytics_storage: "granted",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
} as const;
