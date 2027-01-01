import { computed, ref } from "vue";
import { cvEn, cvZh } from "@/data/cv";
import type { Cv } from "@/data/cv";

export type Locale = "en" | "zh";

const STORAGE_KEY = "locale";

const messages = {
  en: {
    documentTitle: "Kaitai Zhang",
    contents: "Contents",
    closeContents: "Close contents",
    tocLabel: "Table of contents",
    switchLanguage: "Switch to Chinese",
    switchLanguageShort: "中文",
  },
  zh: {
    documentTitle: "张开泰",
    contents: "目录",
    closeContents: "关闭目录",
    tocLabel: "目录",
    switchLanguage: "切换到英文",
    switchLanguageShort: "English",
  },
} as const;

export type MessageKey = keyof (typeof messages)["en"];

function isLocale(value: unknown): value is Locale {
  return value === "en" || value === "zh";
}

function readStoredLocale(): Locale | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return isLocale(value) ? value : null;
  } catch {
    return null;
  }
}

/** Browser language: any Chinese preference → zh, everything else → en. */
function detectLocale(): Locale {
  const languages =
    navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
  return languages.some((lang) => lang.toLowerCase().startsWith("zh")) ? "zh" : "en";
}

const stored = readStoredLocale();
const locale = ref<Locale>(stored ?? detectLocale());
/** True on a first visit (no saved choice) — the language dialog is shown. */
const needsChoice = ref(stored === null);

function applyDocumentLanguage() {
  document.documentElement.lang = locale.value === "zh" ? "zh-CN" : "en";
  document.title = messages[locale.value].documentTitle;
}

applyDocumentLanguage();

export function useI18n() {
  const cv = computed<Cv>(() => (locale.value === "zh" ? cvZh : cvEn));

  function t(key: MessageKey): string {
    return messages[locale.value][key];
  }

  function setLocale(next: Locale) {
    locale.value = next;
    needsChoice.value = false;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable — the choice lasts for this visit */
    }
    applyDocumentLanguage();
  }

  function toggleLocale() {
    setLocale(locale.value === "en" ? "zh" : "en");
  }

  return { locale, cv, t, needsChoice, setLocale, toggleLocale };
}
