/**
 * React Hooks for Number Formatting
 * Provides hooks that automatically update when the i18n language changes
 */

import { useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
  formatNumber as formatNumberUtil,
  formatCurrency as formatCurrencyUtil,
  formatPercentage as formatPercentageUtil,
  formatPhoneNumber as formatPhoneNumberUtil,
  formatCompactNumber as formatCompactNumberUtil,
  formatFileSize as formatFileSizeUtil,
  formatDateRange as formatDateRangeUtil,
  formatCreditCard as formatCreditCardUtil,
  maskCreditCard as maskCreditCardUtil,
  formatDuration as formatDurationUtil,
  formatOrdinal as formatOrdinalUtil,
  parseLocalizedNumber as parseLocalizedNumberUtil,
  getCurrentLocale,
  getLocaleCurrency,
} from '../formatters';

/**
 * Hook that provides locale-aware number formatting functions
 * Automatically updates when i18n language changes
 */
export const useFormatters = () => {
  const { i18n } = useTranslation();
  
  // Re-create formatters when language changes
  const locale = useMemo(() => getCurrentLocale(), [i18n.language]);
  const currency = useMemo(() => getLocaleCurrency(), [i18n.language]);
  
  const formatNumber = useCallback(
    (value: number | string | null | undefined, options?: Intl.NumberFormatOptions) => {
      return formatNumberUtil(value, options);
    },
    [locale]
  );
  
  const formatCurrency = useCallback(
    (
      value: number | string | null | undefined,
      currencyCode?: string,
      options?: Intl.NumberFormatOptions
    ) => {
      return formatCurrencyUtil(value, currencyCode, options);
    },
    [locale, currency]
  );
  
  const formatPercentage = useCallback(
    (
      value: number | string | null | undefined,
      decimals?: number,
      options?: Intl.NumberFormatOptions
    ) => {
      return formatPercentageUtil(value, decimals, options);
    },
    [locale]
  );
  
  const formatPhoneNumber = useCallback(
    (value: string | null | undefined, countryCode?: string) => {
      return formatPhoneNumberUtil(value, countryCode);
    },
    [locale]
  );
  
  const formatCompactNumber = useCallback(
    (value: number | string | null | undefined, options?: Intl.NumberFormatOptions) => {
      return formatCompactNumberUtil(value, options);
    },
    [locale]
  );
  
  const formatFileSize = useCallback(
    (bytes: number | null | undefined, decimals?: number) => {
      return formatFileSizeUtil(bytes, decimals);
    },
    []
  );
  
  const formatDateRange = useCallback(
    (startDate: Date | string, endDate: Date | string) => {
      return formatDateRangeUtil(startDate, endDate);
    },
    [locale]
  );
  
  const formatCreditCard = useCallback(
    (value: string | null | undefined) => {
      return formatCreditCardUtil(value);
    },
    []
  );
  
  const maskCreditCard = useCallback(
    (value: string | null | undefined) => {
      return maskCreditCardUtil(value);
    },
    []
  );
  
  const formatDuration = useCallback(
    (ms: number) => {
      return formatDurationUtil(ms);
    },
    []
  );
  
  const formatOrdinal = useCallback(
    (value: number) => {
      return formatOrdinalUtil(value);
    },
    [locale]
  );
  
  const parseLocalizedNumber = useCallback(
    (value: string) => {
      return parseLocalizedNumberUtil(value);
    },
    [locale]
  );
  
  return {
    locale,
    currency,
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
  };
};

/**
 * Hook for formatting currency values
 * @param value - The value to format
 * @param currencyCode - Optional currency code
 * @returns Formatted currency string
 */
export const useCurrency = (
  value: number | string | null | undefined,
  currencyCode?: string
): string => {
  const { formatCurrency } = useFormatters();
  return useMemo(
    () => formatCurrency(value, currencyCode),
    [formatCurrency, value, currencyCode]
  );
};

/**
 * Hook for formatting percentage values
 * @param value - The value to format (0.15 = 15%)
 * @param decimals - Number of decimal places
 * @returns Formatted percentage string
 */
export const usePercentage = (
  value: number | string | null | undefined,
  decimals?: number
): string => {
  const { formatPercentage } = useFormatters();
  return useMemo(
    () => formatPercentage(value, decimals),
    [formatPercentage, value, decimals]
  );
};

/**
 * Hook for formatting number values
 * @param value - The value to format
 * @param options - Intl.NumberFormat options
 * @returns Formatted number string
 */
export const useNumber = (
  value: number | string | null | undefined,
  options?: Intl.NumberFormatOptions
): string => {
  const { formatNumber } = useFormatters();
  return useMemo(
    () => formatNumber(value, options),
    [formatNumber, value, options]
  );
};

export default useFormatters;
