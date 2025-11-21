# Hooks Directory

Central location for all custom React hooks used throughout the Aiyra PMS application.

## Directory Structure

```
/hooks/
├── index.ts                 # Barrel export - central export point
├── useAuth.ts              # Authentication hook
├── useTheme.ts             # Theme management hook
├── useDebounce.ts          # Value/callback debouncing
├── useLocalStorage.ts      # localStorage sync hook
└── README.md               # This file

/utils/hooks/               # Specialized utility hooks
├── useFormatters.ts        # i18n number/currency formatting
└── useResponsive.ts        # Responsive design breakpoints

/store/hooks.ts             # Redux typed hooks
```

## Available Hooks

### 🔐 Authentication

#### `useAuth()`
Access authentication state and methods.

```tsx
import { useAuth } from '../hooks';

const { currentUser, login, logout, isAuthenticated } = useAuth();
```

### 🎨 Theme

#### `useTheme()`
Access and toggle theme (dark/light mode).

```tsx
import { useTheme } from '../hooks';

const { theme, toggleTheme } = useTheme();
```

### 💰 Formatters

#### `useFormatters()`
Locale-aware number and currency formatting that automatically updates with i18n language changes.

```tsx
import { useFormatters } from '../hooks';

const {
  formatCurrency,
  formatPercentage,
  formatNumber,
  formatPhoneNumber,
  formatCompactNumber,
  formatFileSize,
  formatDateRange,
  formatCreditCard,
  maskCreditCard,
  formatDuration,
  formatOrdinal,
  parseLocalizedNumber
} = useFormatters();

// Usage
<div>{formatCurrency(199.99)}</div>        // "$199.99"
<div>{formatPercentage(0.85)}</div>        // "85%"
<div>{formatCompactNumber(1500000)}</div>  // "1.5M"
```

#### `useCurrency(value, currencyCode?)`
Hook for directly formatting a currency value.

```tsx
const formattedPrice = useCurrency(199.99, 'USD'); // "$199.99"
```

#### `usePercentage(value, decimals?)`
Hook for directly formatting a percentage value.

```tsx
const formattedRate = usePercentage(0.8523, 2); // "85.23%"
```

#### `useNumber(value, options?)`
Hook for directly formatting a number value.

```tsx
const formattedNumber = useNumber(1234567.89); // "1,234,567.89"
```

### 📱 Responsive Design

#### `useResponsive()`
Get current screen state and dimensions.

```tsx
import { useResponsive } from '../hooks';

const { 
  isMobile,      // < 768px
  isTablet,      // 768px - 1023px
  isDesktop,     // >= 1024px
  isSmallMobile, // < 640px
  width,
  height
} = useResponsive();

return (
  <div>
    {isMobile ? <MobileView /> : <DesktopView />}
  </div>
);
```

#### `useBreakpoint(breakpoint)`
Check if screen is at or above a specific breakpoint.

```tsx
import { useBreakpoint } from '../hooks';

const isLargeScreen = useBreakpoint('lg'); // >= 1024px
const isXL = useBreakpoint('xl');          // >= 1280px
```

Breakpoints: `'sm'` (640px), `'md'` (768px), `'lg'` (1024px), `'xl'` (1280px), `'2xl'` (1536px)

#### `useOrientation()`
Detect device orientation.

```tsx
import { useOrientation } from '../hooks';

const orientation = useOrientation(); // 'portrait' | 'landscape'
```

### ⏱️ Debouncing

#### `useDebounce(value, delay?)`
Debounce a value - useful for search inputs.

```tsx
import { useDebounce } from '../hooks';

const [searchTerm, setSearchTerm] = useState('');
const debouncedSearchTerm = useDebounce(searchTerm, 500);

useEffect(() => {
  // Only triggers after 500ms of no changes
  searchAPI(debouncedSearchTerm);
}, [debouncedSearchTerm]);
```

#### `useDebouncedCallback(callback, delay?)`
Debounce a callback function.

```tsx
import { useDebouncedCallback } from '../hooks';

const handleSearch = useDebouncedCallback((term) => {
  searchAPI(term);
}, 500);

<input onChange={(e) => handleSearch(e.target.value)} />
```

### 💾 Local Storage

#### `useLocalStorage(key, initialValue)`
Sync state with localStorage.

```tsx
import { useLocalStorage } from '../hooks';

const [userName, setUserName, removeUserName] = useLocalStorage('userName', 'Guest');

<input 
  value={userName} 
  onChange={(e) => setUserName(e.target.value)} 
/>
```

#### `useLocalStorageBoolean(key, initialValue?)`
Specialized hook for boolean values.

```tsx
import { useLocalStorageBoolean } from '../hooks';

const [showWelcome, toggleShowWelcome, setShowWelcome] = useLocalStorageBoolean('showWelcome', true);

<button onClick={toggleShowWelcome}>
  Toggle Welcome Message
</button>
```

### 🔄 Redux (State Management)

#### `useAppDispatch()`
Typed dispatch for Redux actions.

```tsx
import { useAppDispatch } from '../hooks';

const dispatch = useAppDispatch();
dispatch(checkInGuest({ guestId: '123', roomNumber: '101' }));
```

#### `useAppSelector(selector)`
Typed selector for Redux state.

```tsx
import { useAppSelector } from '../hooks';

const rooms = useAppSelector(state => state.rooms.rooms);
const guests = useAppSelector(state => state.guests.list);
```

## Import Patterns

### ✅ Recommended (from centralized barrel export)
```tsx
import { 
  useAuth, 
  useTheme, 
  useDebounce,
  useFormatters,
  useResponsive,
  useAppDispatch,
  useAppSelector
} from '../hooks';
```

### ✅ Also Valid (direct imports)
```tsx
import { useAppDispatch } from '../store/hooks';
import { useFormatters } from '../utils/hooks/useFormatters';
```

### ❌ Avoid (creates confusion)
```tsx
// Don't import from multiple locations when barrel export exists
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
// Instead, use: import { useAuth, useTheme } from '../hooks';
```

## Best Practices

1. **Always use typed hooks for Redux**: Use `useAppDispatch` and `useAppSelector` instead of plain `useDispatch` and `useSelector`

2. **Prefer barrel imports**: Import from `/hooks` index for cleaner imports and easier refactoring

3. **Memoize computed values**: Hooks like `useFormatters` already memoize their outputs, but use `useMemo` for derived values:
   ```tsx
   const expensiveValue = useMemo(() => {
     return computeExpensiveValue(data);
   }, [data]);
   ```

4. **Debounce expensive operations**: Use `useDebounce` for API calls, search queries, and heavy computations

5. **Responsive design**: Use `useResponsive` instead of CSS media queries when you need JS logic based on screen size

6. **Persist user preferences**: Use `useLocalStorage` for settings that should survive page refreshes

## Creating New Hooks

When creating a new custom hook:

1. Create the file in `/hooks/` directory
2. Name it with the `use` prefix (React convention)
3. Add comprehensive JSDoc comments
4. Export it from `/hooks/index.ts`
5. Add documentation here in the README

Example template:
```tsx
/**
 * useCustomHook
 * Brief description of what the hook does
 */

import { useState, useEffect } from 'react';

/**
 * Detailed description
 * @param param1 - Description of param1
 * @returns Description of return value
 * 
 * @example
 * const result = useCustomHook('value');
 */
export function useCustomHook(param1: string) {
  // Implementation
  return result;
}

export default useCustomHook;
```

## Hook Dependencies

- **React**: `useState`, `useEffect`, `useCallback`, `useMemo`, `useContext`
- **React Redux**: `useDispatch`, `useSelector` (wrapped as typed hooks)
- **React i18next**: `useTranslation` (used internally in `useFormatters`)

## Performance Considerations

- All formatting hooks (`useFormatters`, `useCurrency`, etc.) are memoized and only re-compute when dependencies change
- `useResponsive` uses a single resize listener with debouncing
- `useDebounce` prevents excessive re-renders and API calls
- Redux hooks are optimized by React Redux's internal selector memoization

## Migration Notes

The hooks directory was recently consolidated from multiple locations:
- Redux hooks were in `/store/hooks.ts` (still there, re-exported)
- Formatter hooks were in `/utils/hooks/` (still there, re-exported)
- New utility hooks added: `useAuth`, `useTheme`, `useDebounce`, `useLocalStorage`
- All hooks now accessible from single barrel export at `/hooks`

This allows flexibility: components can import from the centralized location or directly from the source, while maintaining a clean API.
