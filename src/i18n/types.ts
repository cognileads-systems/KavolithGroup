export const LANGUAGES = [
  { code: "en", label: "EN", name: "English" },
  { code: "es", label: "ES", name: "Español" },
  { code: "de", label: "DE", name: "Deutsch" },
] as const;

export type Lang = (typeof LANGUAGES)[number]["code"];

/**
 * Translations keyed by the English source string.
 * English is the base language; any string without an entry falls back to English.
 */
export type Dict = Record<string, string>;
