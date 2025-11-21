/**
 * Theme System Type Definitions
 * Defines types for dark/light mode theming
 */

import type { ReactNode } from 'react';

/**
 * Available theme modes
 */
export type ThemeMode = 'light' | 'dark' | 'system';

/**
 * Actual applied theme (resolved from system preference if needed)
 */
export type ResolvedTheme = 'light' | 'dark';

/**
 * Theme context value
 */
export interface ThemeContextValue {
  /** Current theme mode */
  theme: ThemeMode;
  /** Resolved theme (light or dark) */
  resolvedTheme: ResolvedTheme;
  /** Set theme mode */
  setTheme: (theme: ThemeMode) => void;
  /** Toggle between light and dark */
  toggleTheme: () => void;
}

/**
 * Theme provider props
 */
export interface ThemeProviderProps {
  children: ReactNode;
  /** Default theme if none is stored */
  defaultTheme?: ThemeMode;
  /** localStorage key for storing theme preference */
  storageKey?: string;
}

/**
 * Theme toggle button props
 */
export interface ThemeToggleProps {
  /** Size of the toggle button */
  size?: 'sm' | 'md' | 'lg';
  /** Whether to show labels */
  showLabel?: boolean;
  /** Custom className */
  className?: string;
}

// no default export
