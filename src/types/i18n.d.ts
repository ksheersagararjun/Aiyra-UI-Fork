/**
 * TypeScript definitions for i18next
 * This file provides type safety and autocomplete for translation keys
 */

import 'react-i18next';

declare module 'react-i18next' {
  interface CustomTypeOptions {
    // Return type for t() function
    returnNull: false;
    
    // Resources type - defines the structure of translations
    // You can uncomment and customize this for full type safety
    // resources: {
    //   translation: typeof import('../locales/en/translation.json');
    // };
  }
}

declare module 'i18next' {
  interface CustomTypeOptions {
    returnNull: false;
  }
}

/**
 * Supported languages in the application
 */
export type SupportedLanguage = 'en' | 'fr' | 'es';

/**
 * Language configuration
 */
export interface LanguageConfig {
  code: SupportedLanguage;
  name: string;
  flag: string;
}

/**
 * Translation namespace (for future use if splitting translations)
 */
export type TranslationNamespace = 'translation';

/**
 * Common translation key patterns
 * These provide hints for developers about available translation keys
 */
export type CommonTranslationKeys = 
  | `common.${string}`
  | `auth.${string}`
  | `navigation.${string}`
  | `dashboard.${string}`
  | `frontDesk.${string}`
  | `rates.${string}`
  | `reservations.${string}`
  | `housekeeping.${string}`
  | `reports.${string}`
  | `inventory.${string}`
  | `administration.${string}`
  | `assistant.${string}`
  | `form.${string}`
  | `roomTypes.${string}`
  | `paymentMethods.${string}`
  | `notFound.${string}`
  | `language.${string}`;

/**
 * Translation interpolation values
 * Used when translations contain dynamic content
 */
export interface TranslationValues {
  [key: string]: string | number | boolean | null | undefined;
}

/**
 * Extended i18next instance with custom methods
 * (For future enhancements)
 */
export interface CustomI18nInstance {
  /**
   * Get translation with type hints
   */
  t(key: CommonTranslationKeys, values?: TranslationValues): string;
  
  /**
   * Change language
   */
  changeLanguage(lang: SupportedLanguage): Promise<void>;
  
  /**
   * Get current language
   */
  language: SupportedLanguage;
}
