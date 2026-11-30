"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { SUPPORTED_LANGUAGES, TRANSLATIONS } from "./translations";
import type { FormQuestions, LanguageMeta, SupportedLanguage, Translations } from "./translations";

type PhraseLookup = (text: string, language: SupportedLanguage) => string;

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
const englishLookup: PhraseLookup = (text) => text;
const excluded = "script, style, noscript, code, [data-no-translate], [type=password]";
const placeholders = "input[placeholder], textarea[placeholder]";

type TranslatedText = { original: string; applied: string };
const translatedNodes = new WeakMap<Node, TranslatedText>();
const translatedPlaceholders = new WeakMap<Element, TranslatedText>();

function translateLegacyContent(root: Node, translate: (text: string) => string) {
  function translateNode(node: Node) {
    const text = node.nodeValue;
    if (!text?.trim() || node.parentElement?.closest(excluded)) return;

    const previous = translatedNodes.get(node);
    const original = text === previous?.applied ? previous.original : text;
    const applied = translate(original);
    if (applied !== original || previous) translatedNodes.set(node, { original, applied });
    if (text !== applied) node.nodeValue = applied;
  }

  function translatePlaceholder(element: Element) {
    const current = element.getAttribute("placeholder");
    if (current === null || element.closest(excluded)) return;

    const previous = translatedPlaceholders.get(element);
    const original = current === previous?.applied ? previous.original : current;
    const applied = translate(original);
    if (applied !== original || previous) translatedPlaceholders.set(element, { original, applied });
    if (current !== applied) element.setAttribute("placeholder", applied);
  }

  if (root.nodeType === Node.TEXT_NODE) {
    translateNode(root);
    return;
  }
  if (!(root instanceof Element) || root.closest(excluded)) return;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) translateNode(walker.currentNode);

  if (root.matches(placeholders)) translatePlaceholder(root);
  root.querySelectorAll(placeholders).forEach(translatePlaceholder);
}

function readSavedLanguage() {
  const cookie = document.cookie.match(/(?:^|;\s*)kt_lang=(en|gu|hi|mr|bn)(?:;|$)/)?.[1];
  let stored = cookie;
  if (!stored) {
    try {
      stored = localStorage.getItem("kt_lang") ?? undefined;
    } catch {}
  }
  return SUPPORTED_LANGUAGES.find(({ code }) => code === stored)?.code;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState({ language: "en" as SupportedLanguage, lookup: englishLookup });
  const [hasSelectedLanguage, setHasSelectedLanguage] = useState(true);
  const requestId = useRef(0);
  const translatedPage = useRef(false);
  const { language, lookup } = locale;

  const changeLanguage = useCallback(async (next: SupportedLanguage) => {
    const id = ++requestId.current;
    try {
      const nextLookup = next === "en" ? englishLookup : (await import("./phrase-dictionary")).lookupPhrase;
      if (id === requestId.current) setLocale({ language: next, lookup: nextLookup });
    } catch (error) {
      console.warn("Could not load translations:", error);
    }
  }, []);

  useEffect(() => {
    const saved = readSavedLanguage();
    setHasSelectedLanguage(Boolean(saved));
    if (saved && saved !== "en") void changeLanguage(saved);
  }, [changeLanguage]);

  const translateText = useCallback((text: string) => lookup(text, language), [lookup, language]);

  useEffect(() => {
    document.documentElement.lang = language;
    if (language === "en" && !translatedPage.current) return;
    translatedPage.current = language !== "en";
    translateLegacyContent(document.body, translateText);
    if (language === "en") return;

    // React renders translated labels directly. Scan only updated subtrees for older markup.
    const observer = new MutationObserver((records) => {
      const roots = new Set<Node>();
      for (const record of records) {
        if (record.type === "characterData") {
          roots.add(record.target);
        } else if (record.type === "attributes") {
          // React may update a placeholder without replacing the input.
          roots.add(record.target);
        } else {
          record.addedNodes.forEach((node) => roots.add(node));
        }
      }
      for (const root of roots) {
        if (root.isConnected) translateLegacyContent(root, translateText);
      }
    });
    observer.observe(document.body, {
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["placeholder"],
      subtree: true,
    });
    return () => observer.disconnect();
  }, [language, translateText]);

  const setLanguage = useCallback((next: SupportedLanguage) => {
    document.cookie = `kt_lang=${next}; max-age=31536000; path=/; SameSite=Lax`;
    try {
      localStorage.setItem("kt_lang", next);
    } catch {}
    setHasSelectedLanguage(true);
    void changeLanguage(next);
  }, [changeLanguage]);

  const currentMeta = SUPPORTED_LANGUAGES.find(({ code }) => code === language) ?? SUPPORTED_LANGUAGES[0];
  const t = useCallback((key: keyof Translations): string => {
    const value = TRANSLATIONS[language][key];
    if (typeof value === "string") return value;
    const fallback = TRANSLATIONS.en[key];
    return typeof fallback === "string" ? fallback : String(key);
  }, [language]);

  return (
    <LanguageContext.Provider value={{
      language,
      setLanguage,
      speechLang: currentMeta.speechCode,
      currentMeta,
      t,
      translateText,
      questions: TRANSLATIONS[language].questions,
      hasSelectedLanguage,
      setHasSelectedLanguage,
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  return useContext(LanguageContext) ?? {
    language: "en" as const,
    setLanguage: () => {},
    speechLang: "en-IN",
    currentMeta: SUPPORTED_LANGUAGES.find(({ code }) => code === "en")!,
    t: (key: keyof Translations) => String(key),
    translateText: (text) => text,
    questions: TRANSLATIONS.en.questions,
    hasSelectedLanguage: true,
    setHasSelectedLanguage: () => {},
  };
}
