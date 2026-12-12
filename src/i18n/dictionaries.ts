import { LANGUAGES, type Dict, type Lang } from "./types";

export { LANGUAGES, type Dict, type Lang };

const LOADERS: Record<Lang, () => Promise<Dict>> = {
  en: async () => ({}),
  es: async () => (await import("./dictionaries/es")).default,
  de: async () => (await import("./dictionaries/de")).default,
};

export async function loadDictionary(lang: Lang): Promise<Dict> {
  return LOADERS[lang]();
}
