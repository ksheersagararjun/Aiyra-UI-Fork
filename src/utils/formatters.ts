/**
 * Number Formatting Utilities
 * Provides locale-aware formatting for numbers, currency, percentages, and phone numbers
 * Integrates with i18n language selection
 */

import i18n from './i18n';

/**
 * Locale to currency mapping
 * Maps language codes to their primary currencies
 */
const LOCALE_CURRENCY_MAP: Record<string, string> = {
  en: 'USD', // US Dollar
  fr: 'EUR', // Euro
  es: 'EUR', // Euro
};

/**
 * Get the current locale from i18n
 */
export const getCurrentLocale = (): string => {
  const language = i18n.language || 'en';
  // Convert language code to locale (e.g., 'en' -> 'en-US', 'fr' -> 'fr-FR')
  const localeMap: Record<string, string> = {
    en: 'en-US',
    fr: 'fr-FR',
    es: 'es-ES',
  };
  return localeMap[language] || 'en-US';
};

/**
 * Get the default currency for the current locale
 */
export const getLocaleCurrency = (): string => {
  const language = i18n.language || 'en';
  return LOCALE_CURRENCY_MAP[language] || 'USD';
};

/**
 * Format a number with locale-specific formatting
 * @param value - The number to format
 * @param options - Intl.NumberFormat options
 * @returns Formatted number string
 */
export const formatNumber = (
  value: number | string | null | undefined,
  options?: Intl.NumberFormatOptions
): string => {
  if (value === null || value === undefined || value === '') {
    return '0';
  }

  const numValue = typeof value === 'string' ? parseFloat(value) : value;
  
  if (isNaN(numValue)) {
    return '0';
  }

  const locale = getCurrentLocale();
  
  try {
    return new Intl.NumberFormat(locale, {
      maximumFractionDigits: 2,
      ...options,
    }).format(numValue);
  } catch (error) {
    console.error('Number formatting error:', error);
    return numValue.toString();
  }
};

/**
 * Format a number as currency
 * @param value - The number to format as currency
 * @param currency - Currency code (USD, EUR, etc.). Defaults to locale currency
 * @param options - Additional Intl.NumberFormat options
 * @returns Formatted currency string
 */
export const formatCurrency = (
  value: number | string | null | undefined,
  currency?: string,
  options?: Intl.NumberFormatOptions
): string => {
  if (value === null || value === undefined || value === '') {
    return formatNumber(0, {
      style: 'currency',
      currency: currency || getLocaleCurrency(),
      ...options,
    });
  }

  const numValue = typeof value === 'string' ? parseFloat(value) : value;
  
  if (isNaN(numValue)) {
    return formatNumber(0, {
      style: 'currency',
      currency: currency || getLocaleCurrency(),
      ...options,
    });
  }

  const locale = getCurrentLocale();
  const currencyCode = currency || getLocaleCurrency();
  
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currencyCode,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
      ...options,
    }).format(numValue);
  } catch (error) {
    console.error('Currency formatting error:', error);
    return `${currencyCode} ${numValue.toFixed(2)}`;
  }
};

/**
 * Format a number as a percentage
 * @param value - The number to format (0.15 = 15%)
 * @param decimals - Number of decimal places (default: 1)
 * @param options - Additional Intl.NumberFormat options
 * @returns Formatted percentage string
 */
export const formatPercentage = (
  value: number | string | null | undefined,
  decimals: number = 1,
  options?: Intl.NumberFormatOptions
): string => {
  if (value === null || value === undefined || value === '') {
    return '0%';
  }

  const numValue = typeof value === 'string' ? parseFloat(value) : value;
  
  if (isNaN(numValue)) {
    return '0%';
  }

  const locale = getCurrentLocale();
  
  try {
    return new Intl.NumberFormat(locale, {
      style: 'percent',
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
      ...options,
    }).format(numValue);
  } catch (error) {
    console.error('Percentage formatting error:', error);
    return `${(numValue * 100).toFixed(decimals)}%`;
  }
};

/**
 * Format a phone number based on locale
 * @param value - The phone number to format
 * @param countryCode - Optional country code (e.g., 'US', 'FR')
 * @returns Formatted phone number string
 */
export const formatPhoneNumber = (
  value: string | null | undefined,
  countryCode?: string
): string => {
  if (!value) {
    return '';
  }

  // Remove all non-digit characters
  const cleaned = value.replace(/\D/g, '');
  
  if (!cleaned) {
    return '';
  }

  const locale = getCurrentLocale();
  const code = countryCode || locale.split('-')[1] || 'US';
  
  // Format based on country code
  switch (code) {
    case 'US':
    case 'CA':
      // US/Canada format: (123) 456-7890
      if (cleaned.length === 10) {
        return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
      } else if (cleaned.length === 11 && cleaned[0] === '1') {
        return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
      }
      break;
      
    case 'FR':
      // France format: 01 23 45 67 89
      if (cleaned.length === 9) {
        return `0${cleaned[0]} ${cleaned.slice(1, 3)} ${cleaned.slice(3, 5)} ${cleaned.slice(5, 7)} ${cleaned.slice(7)}`;
      } else if (cleaned.length === 10) {
        return `${cleaned.slice(0, 2)} ${cleaned.slice(2, 4)} ${cleaned.slice(4, 6)} ${cleaned.slice(6, 8)} ${cleaned.slice(8)}`;
      }
      break;
      
    case 'ES':
      // Spain format: +34 912 34 56 78
      if (cleaned.length === 9) {
        return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 5)} ${cleaned.slice(5, 7)} ${cleaned.slice(7)}`;
      }
      break;
      
    default:
      // Generic international format: groups of 3-4 digits
      if (cleaned.length > 6) {
        return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6)}`;
      }
  }
  
  // Return cleaned number if no specific format matched
  return cleaned;
};

/**
 * Format a number as a compact notation (K, M, B)
 * @param value - The number to format
 * @param options - Additional Intl.NumberFormat options
 * @returns Formatted compact number string
 */
export const formatCompactNumber = (
  value: number | string | null | undefined,
  options?: Intl.NumberFormatOptions
): string => {
  if (value === null || value === undefined || value === '') {
    return '0';
  }

  const numValue = typeof value === 'string' ? parseFloat(value) : value;
  
  if (isNaN(numValue)) {
    return '0';
  }

  const locale = getCurrentLocale();
  
  try {
    return new Intl.NumberFormat(locale, {
      notation: 'compact',
      compactDisplay: 'short',
      maximumFractionDigits: 1,
      ...options,
    }).format(numValue);
  } catch (error) {
    // Fallback for browsers that don't support compact notation
    const abs = Math.abs(numValue);
    if (abs >= 1e9) {
      return `${(numValue / 1e9).toFixed(1)}B`;
    } else if (abs >= 1e6) {
      return `${(numValue / 1e6).toFixed(1)}M`;
    } else if (abs >= 1e3) {
      return `${(numValue / 1e3).toFixed(1)}K`;
    }
    return numValue.toString();
  }
};

/**
 * Format a file size in bytes to human-readable format
 * @param bytes - The number of bytes
 * @param decimals - Number of decimal places (default: 2)
 * @returns Formatted file size string
 */
export const formatFileSize = (
  bytes: number | null | undefined,
  decimals: number = 2
): string => {
  if (!bytes || bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(decimals))} ${sizes[i]}`;
};

/**
 * Format a date range in a localized way
 * @param startDate - Start date
 * @param endDate - End date
 * @returns Formatted date range string
 */
export const formatDateRange = (
  startDate: Date | string,
  endDate: Date | string
): string => {
  const locale = getCurrentLocale();
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
  const end = typeof endDate === 'string' ? new Date(endDate) : endDate;
  
  const dateFormat: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  };
  
  const startStr = new Intl.DateTimeFormat(locale, dateFormat).format(start);
  const endStr = new Intl.DateTimeFormat(locale, dateFormat).format(end);
  
  return `${startStr} - ${endStr}`;
};

/**
 * Parse a localized number string to a number
 * @param value - The localized number string
 * @returns Parsed number
 */
export const parseLocalizedNumber = (value: string): number => {
  const locale = getCurrentLocale();
  
  // Get the decimal and thousands separators for the locale
  const parts = new Intl.NumberFormat(locale).formatToParts(1234.5);
  const decimalSeparator = parts.find(p => p.type === 'decimal')?.value || '.';
  const thousandsSeparator = parts.find(p => p.type === 'group')?.value || ',';
  
  // Remove thousands separators and replace decimal separator with '.'
  const normalized = value
    .replace(new RegExp(`\\${thousandsSeparator}`, 'g'), '')
    .replace(new RegExp(`\\${decimalSeparator}`), '.');
  
  return parseFloat(normalized);
};

/**
 * Format a credit card number
 * @param value - The credit card number
 * @returns Formatted credit card number (groups of 4)
 */
export const formatCreditCard = (value: string | null | undefined): string => {
  if (!value) return '';
  
  const cleaned = value.replace(/\D/g, '');
  const groups = cleaned.match(/.{1,4}/g) || [];
  
  return groups.join(' ').trim();
};

/**
 * Mask a credit card number (show last 4 digits only)
 * @param value - The credit card number
 * @returns Masked credit card number
 */
export const maskCreditCard = (value: string | null | undefined): string => {
  if (!value) return '';
  
  const cleaned = value.replace(/\D/g, '');
  
  if (cleaned.length < 4) {
    return '•'.repeat(cleaned.length);
  }
  
  const lastFour = cleaned.slice(-4);
  const masked = '•'.repeat(cleaned.length - 4);
  
  return formatCreditCard(masked + lastFour);
};

/**
 * Format duration in milliseconds to human-readable format
 * @param ms - Duration in milliseconds
 * @returns Formatted duration string
 */
export const formatDuration = (ms: number): string => {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  
  if (days > 0) {
    return `${days}d ${hours % 24}h`;
  } else if (hours > 0) {
    return `${hours}h ${minutes % 60}m`;
  } else if (minutes > 0) {
    return `${minutes}m ${seconds % 60}s`;
  }
  return `${seconds}s`;
};

/**
 * Format a number with ordinal suffix (1st, 2nd, 3rd, etc.)
 * @param value - The number
 * @returns Number with ordinal suffix
 */
export const formatOrdinal = (value: number): string => {
  const locale = getCurrentLocale();
  
  try {
    // Use Intl.PluralRules for proper ordinal formatting
    const pr = new Intl.PluralRules(locale, { type: 'ordinal' });
    const rule = pr.select(value);
    
    const suffixes: Record<string, Record<string, string>> = {
      'en-US': {
        one: 'st',
        two: 'nd',
        few: 'rd',
        other: 'th',
      },
      'fr-FR': {
        one: 'er',
        other: 'e',
      },
      'es-ES': {
        one: 'º',
        other: 'º',
      },
    };
    
    const suffix = suffixes[locale]?.[rule] || suffixes['en-US'][rule] || 'th';
    return `${value}${suffix}`;
  } catch (error) {
    // Fallback for English
    const j = value % 10;
    const k = value % 100;
    if (j === 1 && k !== 11) return `${value}st`;
    if (j === 2 && k !== 12) return `${value}nd`;
    if (j === 3 && k !== 13) return `${value}rd`;
    return `${value}th`;
  }
};

export default {
  formatNumber,
  formatCurrency,
  formatPercentage,
  formatPhoneNumber,
  formatCompactNumber,
  formatFileSize,
  formatDateRange,
  formatCreditCard,
  maskCreditCard,
  formatDuration,
  formatOrdinal,
  parseLocalizedNumber,
  getCurrentLocale,
  getLocaleCurrency,
};
