import en from "./en"
import ar from "./ar"

export type TranslationKeys = typeof en
export type LanguageCode = "en" | "ar"

const translations: Record<LanguageCode, TranslationKeys> = { en, ar }

export function getTranslation(lang: LanguageCode): TranslationKeys {
  return translations[lang]
}

export { en, ar }
export default translations
