/**
 * useTheme Hook
 * Provides easy access to theme state and toggle functionality
 */

import { useTheme as useThemeCtx } from '../utils/ThemeContext';

export const useTheme = () => {
  return useThemeCtx();
};

export default useTheme;
