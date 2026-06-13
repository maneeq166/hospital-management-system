"use client"

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react"
import {
  getTranslation,
  type TranslationKeys,
  type LanguageCode,
} from "@/lib/translations"

interface LanguageContextType {
  lang: LanguageCode
  dir: "ltr" | "rtl"
  t: TranslationKeys
  setLanguage: (lang: LanguageCode) => void
  toggleLanguage: () => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<LanguageCode>("ar")

  useEffect(() => {
    const stored = localStorage.getItem("hospital-lang") as LanguageCode | null
    if (stored === "en" || stored === "ar") {
      queueMicrotask(() => setLang(stored))
    }
  }, [])

  const dir = lang === "ar" ? "rtl" : "ltr"
  const t = getTranslation(lang)

  useEffect(() => {
    document.documentElement.dir = dir
    document.documentElement.lang = lang
    localStorage.setItem("hospital-lang", lang)
  }, [lang, dir])

  const setLanguage = useCallback((newLang: LanguageCode) => {
    setLang(newLang)
  }, [])

  const toggleLanguage = useCallback(() => {
    setLang((prev) => (prev === "ar" ? "en" : "ar"))
  }, [])

  return (
    <LanguageContext.Provider
      value={{ lang, dir, t, setLanguage, toggleLanguage }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
