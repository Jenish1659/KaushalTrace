"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";
import { 
  SupportedLanguage, 
  SUPPORTED_LANGUAGES, 
  LanguageMeta, 
  TRANSLATIONS, 
  Translations,
  FormQuestions 
} from "./translations";
import { lookupPhrase, MASTER_PHRASES } from "./phrase-dictionary";

interface LanguageContextType {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  speechLang: string;
  currentMeta: LanguageMeta;
  t: (key: keyof Translations) => string;
  translateText: (text: string) => string;
  questions: FormQuestions;
  hasSelectedLanguage: boolean;
  setHasSelectedLanguage: (val: boolean) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return match ? decodeURIComponent(match[2]) : null;
}

function setCookie(name: string, value: string, days = 365) {
  if (typeof document === "undefined") return;
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}

// Global WeakMaps to cache original untranslated strings for reliable language swapping
const originalNodeTexts = new WeakMap<Node, string>();
const originalInputPlaceholders = new WeakMap<Element, string>();

function translatePageDOM(targetLang: SupportedLanguage) {
  if (typeof document === "undefined") return;

  try {
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          const tag = parent.tagName.toLowerCase();
          if (tag === "script" || tag === "style" || tag === "noscript" || tag === "code") {
            return NodeFilter.FILTER_REJECT;
          }
          if (parent.closest("[data-no-translate]")) {
            return NodeFilter.FILTER_REJECT;
          }
          // Never translate inside password fields
          if (parent.getAttribute("type") === "password") {
            return NodeFilter.FILTER_REJECT;
          }
          const text = node.nodeValue?.trim();
          if (!text || text.length < 2) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        },
      }
    );

    let currentNode: Node | null;
    while ((currentNode = walker.nextNode())) {
      let original = originalNodeTexts.get(currentNode);
      if (original === undefined) {
        original = currentNode.nodeValue || "";
        originalNodeTexts.set(currentNode, original);
      }

      const translated = lookupPhrase(original, targetLang);
      if (translated && currentNode.nodeValue !== translated) {
        currentNode.nodeValue = translated;
      }
    }

    // Also translate input/textarea placeholders
    const inputElements = document.querySelectorAll("input[placeholder], textarea[placeholder]");
    inputElements.forEach((el) => {
      if (el.getAttribute("type") === "password") return;
      let origPlaceholder = originalInputPlaceholders.get(el);
      const currentPlaceholder = el.getAttribute("placeholder") || "";
      if (origPlaceholder === undefined) {
        origPlaceholder = currentPlaceholder;
        originalInputPlaceholders.set(el, origPlaceholder);
      }

      const translatedPlaceholder = lookupPhrase(origPlaceholder, targetLang);
      if (translatedPlaceholder && currentPlaceholder !== translatedPlaceholder) {
        el.setAttribute("placeholder", translatedPlaceholder);
      }
    });
  } catch (err) {
    console.warn("DOM translation error:", err);
  }
}

export function LanguageProvider({ 
  children,
  initialLanguage = "en",
  initialHasSelected = true,
}: { 
  children: ReactNode;
  initialLanguage?: SupportedLanguage;
  initialHasSelected?: boolean;
}) {
  const [language, setLanguageState] = useState<SupportedLanguage>(initialLanguage);
  const [hasSelectedLanguage, setHasSelectedLanguage] = useState(initialHasSelected);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // 1. Check cookie first
    const cookieLang = getCookie("kt_lang") as SupportedLanguage | null;
    if (cookieLang && SUPPORTED_LANGUAGES.some((l) => l.code === cookieLang)) {
      setLanguageState(cookieLang);
      setHasSelectedLanguage(true);
    } else {
      // 2. Check localStorage
      const localLang = typeof window !== "undefined" ? (localStorage.getItem("kt_lang") as SupportedLanguage | null) : null;
      if (localLang && SUPPORTED_LANGUAGES.some((l) => l.code === localLang)) {
        setLanguageState(localLang);
        setCookie("kt_lang", localLang);
        setHasSelectedLanguage(true);
      } else if (!cookieLang) {
        // First visit: prompt user with modal
        setHasSelectedLanguage(false);
      }
    }
    setIsInitialized(true);
  }, []);

  // Run DOM translation effect whenever language changes or DOM updates
  useEffect(() => {
    if (!isInitialized) return;

    // Immediately translate current DOM
    translatePageDOM(language);

    // Set document lang attribute
    if (typeof document !== "undefined") {
      document.documentElement.lang = language;
    }

    if (language === "en") return;

    // Setup mutation observer so dynamic elements (dialogs, cards, async data) also get translated
    let debounceTimer: any;
    const observer = new MutationObserver(() => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        translatePageDOM(language);
      }, 60);
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: false,
    });

    return () => {
      observer.disconnect();
      clearTimeout(debounceTimer);
    };
  }, [language, isInitialized]);

  const setLanguage = (lang: SupportedLanguage) => {
    setLanguageState(lang);
    setCookie("kt_lang", lang, 365);
    if (typeof window !== "undefined") {
      localStorage.setItem("kt_lang", lang);
    }
    setHasSelectedLanguage(true);
    translatePageDOM(lang);
    if (typeof window !== "undefined") {
      window.location.reload();
    }
  };

  const currentMeta =
    SUPPORTED_LANGUAGES.find((l) => l.code === language) || SUPPORTED_LANGUAGES[0];

  const speechLang = currentMeta.speechCode;

  const t = useCallback((key: keyof Translations): string => {
    const langDict = TRANSLATIONS[language] || TRANSLATIONS.en;
    const value = langDict[key];
    if (typeof value === "string") return value;
    const fallback = TRANSLATIONS.en[key];
    return typeof fallback === "string" ? fallback : String(key);
  }, [language]);

  const translateText = useCallback((text: string): string => {
    return lookupPhrase(text, language);
  }, [language]);

  const questions: FormQuestions =
    TRANSLATIONS[language]?.questions || TRANSLATIONS.en.questions;

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        speechLang,
        currentMeta,
        t,
        translateText,
        questions,
        hasSelectedLanguage,
        setHasSelectedLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    return {
      language: "en" as SupportedLanguage,
      setLanguage: () => {},
      speechLang: "en-IN",
      currentMeta: SUPPORTED_LANGUAGES[0],
      t: (key: any) => String(key),
      translateText: (text: string) => lookupPhrase(text, "en"),
      questions: TRANSLATIONS.en.questions,
      hasSelectedLanguage: true,
      setHasSelectedLanguage: () => {},
    };
  }
  return {
    ...context,
    translateText:
      typeof context.translateText === "function"
        ? context.translateText
        : (text: string) => lookupPhrase(text, context.language || "en"),
  };
}
