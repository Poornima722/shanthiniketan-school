import en from "./en.json";
import kn from "./kn.json";

export type Lang = "en" | "kn";

export const DEFAULT_LANG: Lang = "en";
export const LOCALES: readonly Lang[] = ["en", "kn"] as const;

const dictionaries: Record<Lang, Record<string, unknown>> = {
  en,
  kn,
};

function getNestedValue(
  obj: Record<string, unknown>,
  key: string
): string | undefined {
  const parts = key.split(".");
  let current: unknown = obj;

  for (const part of parts) {
    if (
      current === null ||
      typeof current !== "object" ||
      !(part in (current as Record<string, unknown>))
    ) {
      return undefined;
    }
    current = (current as Record<string, unknown>)[part];
  }

  return typeof current === "string" ? current : undefined;
}

export function getLang(url: URL): Lang {
  const [, maybeLocale] = url.pathname.split("/");
  return maybeLocale === "kn" ? "kn" : "en";
}

export function t(lang: Lang, key: string): string {
  const value = getNestedValue(dictionaries[lang], key);
  if (value !== undefined) {
    return value;
  }

  if (lang === "kn") {
    console.warn(
      `[i18n] Missing Kannada translation for key "${key}". Falling back to English.`
    );
    const fallback = getNestedValue(dictionaries.en, key);
    if (fallback !== undefined) {
      return fallback;
    }
  }

  console.warn(`[i18n] Missing translation for key "${key}".`);
  return key;
}

export function getLocalePath(lang: Lang, path: string): string {
  let cleanPath = path.trim();
  if (!cleanPath.startsWith("/")) {
    cleanPath = `/${cleanPath}`;
  }

  if (cleanPath === "/kn" || cleanPath.startsWith("/kn/")) {
    cleanPath = cleanPath.slice(3) || "/";
  }

  if (cleanPath === "/index.html") {
    cleanPath = "/";
  } else if (cleanPath === "/404.html") {
    cleanPath = "/404";
  }

  if (cleanPath === "/") {
    return lang === "kn" ? "/kn/" : "/";
  }

  return lang === "kn" ? `/kn${cleanPath}` : cleanPath;
}
