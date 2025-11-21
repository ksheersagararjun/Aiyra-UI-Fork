# Hooks Architecture Diagram

## 📂 Directory Structure

```
┌─────────────────────────────────────────────────────────────┐
│                    AIYRA PMS HOOKS                          │
│                   (17 Hooks Total)                          │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  /hooks/index.ts  (BARREL EXPORT - CENTRAL HUB)            │
│  ════════════════════════════════════════════════════════   │
│  Import all hooks from a single location:                   │
│  import { useAuth, useTheme, useDebounce, ... } from './hooks' │
└─────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
        ▼                     ▼                     ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│   LOCAL      │    │    UTILS     │    │    STORE     │
│   HOOKS      │    │    HOOKS     │    │    HOOKS     │
│   (4 files)  │    │  (2 files)   │    │  (1 file)    │
└──────────────┘    └──────────────┘    └──────────────┘
```

## 🗂️ Detailed File Map

```
/hooks/                          ← Main hooks directory
├── index.ts                     ← 📍 IMPORT FROM HERE (barrel export)
│   ├── Re-exports: useFormatters, useResponsive (from utils)
│   ├── Re-exports: useAppDispatch, useAppSelector (from store)
│   └── Exports: useAuth, useTheme, useDebounce, useLocalStorage (local)
│
├── useAuth.ts                   ← 🔐 Authentication wrapper
│   └── Wraps SimpleAuthContext
│
├── useTheme.ts                  ← 🎨 Theme wrapper
│   └── Wraps ThemeContext
│
├── useDebounce.ts               ← ⏱️ Debouncing utilities
│   ├── useDebounce(value, delay)
│   └── useDebouncedCallback(fn, delay)
│
├── useLocalStorage.ts           ← 💾 localStorage sync
│   ├── useLocalStorage(key, initial)
│   └── useLocalStorageBoolean(key, initial)
│
└── README.md                    ← 📖 Complete documentation


/utils/hooks/                    ← Utility hooks
├── useFormatters.ts             ← 💰 i18n Formatters (13 functions)
│   ├── useFormatters()          Main hook
│   ├── useCurrency()            Direct currency
│   ├── usePercentage()          Direct percentage
│   └── useNumber()              Direct number
│
└── useResponsive.ts             ← 📱 Responsive utilities (3 hooks)
    ├── useResponsive()          Screen state
    ├── useBreakpoint()          Breakpoint check
    └── useOrientation()         Orientation detection


/store/hooks.ts                  ← 🔄 Redux typed hooks (2 hooks)
    ├── useAppDispatch()         Typed dispatch
    └── useAppSelector()         Typed selector
```

## 🎯 Import Flow

```
┌─────────────────────────────────────────────────────────┐
│  Component (e.g., Dashboard.tsx)                        │
│  ─────────────────────────────────                      │
│  import { useAppSelector, useFormatters } from '../hooks' │
└─────────────────────────────────────────────────────────┘
                        │
                        │ imports from
                        ▼
┌─────────────────────────────────────────────────────────┐
│  /hooks/index.ts                                        │
│  ──────────────────                                     │
│  export { useAppSelector } from '../store/hooks'        │
│  export * from '../utils/hooks/useFormatters'          │
└─────────────────────────────────────────────────────────┘
           │                               │
           │ fetches from                  │ fetches from
           ▼                               ▼
┌──────────────────┐           ┌──────────────────────┐
│ /store/hooks.ts  │           │ /utils/hooks/        │
│ ────────────     │           │ useFormatters.ts     │
│ Redux hooks      │           │ ──────────────       │
│                  │           │ Formatter hooks      │
└──────────────────┘           └──────────────────────┘
```

## 🔄 Alternative Import Paths

All three patterns work and are valid:

```tsx
// Pattern 1: Centralized (RECOMMENDED)
import { useAuth, useFormatters, useAppDispatch } from '../hooks';

// Pattern 2: Direct from source
import { useAppDispatch } from '../store/hooks';
import { useFormatters } from '../utils/hooks/useFormatters';
import { useAuth } from '../hooks/useAuth';

// Pattern 3: Mixed (works but not recommended)
import { useAuth } from '../hooks';
import { useAppDispatch } from '../store/hooks';
```

**Why Pattern 1 is Recommended:**
- ✅ Single import location
- ✅ Easier refactoring
- ✅ Cleaner code
- ✅ IDE autocomplete works better
- ✅ Consistent with modern React patterns

## 📊 Hook Categories

```
┌─────────────────────────────────────────────┐
│  AUTH & THEME (2 hooks)                     │
│  ────────────────────────                   │
│  • useAuth()          - Authentication      │
│  • useTheme()         - Dark/Light mode     │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│  FORMATTING (4 hooks, 13+ functions)        │
│  ──────────────────────────────────          │
│  • useFormatters()    - All formatters      │
│  • useCurrency()      - Currency shorthand  │
│  • usePercentage()    - Percentage shorthand│
│  • useNumber()        - Number shorthand    │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│  RESPONSIVE (3 hooks)                        │
│  ───────────────────                         │
│  • useResponsive()    - Screen state        │
│  • useBreakpoint()    - Breakpoint checks   │
│  • useOrientation()   - Portrait/Landscape  │
└─────────────────────────────────────────────┘

┌──────────────────────��──────────────────────┐
│  UTILITIES (4 hooks)                         │
│  ──────────────────                          │
│  • useDebounce()           - Value debounce │
│  • useDebouncedCallback()  - Callback debounce│
│  • useLocalStorage()       - Storage sync   │
│  • useLocalStorageBoolean()- Boolean storage│
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│  REDUX (2 hooks)                             │
│  ──────────────                              │
│  • useAppDispatch()   - Typed dispatch      │
│  • useAppSelector()   - Typed selector      │
└─────────────────────────────────────────────┘
```

## 🎨 Usage Examples by Module

### Dashboard Module
```tsx
import { useAppSelector, useFormatters } from '../hooks';

const { formatCurrency, formatPercentage } = useFormatters();
const revenue = useAppSelector(state => state.dashboard.revenue);

return <div>{formatCurrency(revenue)}</div>;
```

### Front Desk Module
```tsx
import { useAppDispatch, useDebounce } from '../hooks';

const dispatch = useAppDispatch();
const [search, setSearch] = useState('');
const debouncedSearch = useDebounce(search, 500);

useEffect(() => {
  dispatch(searchGuests(debouncedSearch));
}, [debouncedSearch]);
```

### Rates Module
```tsx
import { useAppSelector, useCurrency } from '../hooks';

const rate = useAppSelector(state => state.rates.currentRate);
const formatted = useCurrency(rate);

return <div>{formatted}</div>;
```

### Responsive Layout
```tsx
import { useResponsive } from '../hooks';

const { isMobile, isDesktop } = useResponsive();

return (
  <>
    {isMobile && <MobileMenu />}
    {isDesktop && <DesktopSidebar />}
  </>
);
```

### User Preferences
```tsx
import { useLocalStorage, useTheme } from '../hooks';

const [prefs, setPrefs] = useLocalStorage('userPrefs', {});
const { theme, toggleTheme } = useTheme();
```

## 🔧 Maintenance

### Adding a New Hook

1. Create the file in appropriate location:
   - General utility → `/hooks/useNewHook.ts`
   - Formatting/number → `/utils/hooks/useNewHook.ts`
   - Redux-specific → Add to `/store/hooks.ts`

2. Export from barrel:
   ```typescript
   // In /hooks/index.ts
   export * from './useNewHook';
   ```

3. Document in `/hooks/README.md`

4. Use in components:
   ```tsx
   import { useNewHook } from '../hooks';
   ```

### Deprecating a Hook

1. Add deprecation notice in JSDoc:
   ```typescript
   /**
    * @deprecated Use useNewHook instead
    */
   ```

2. Update documentation

3. Maintain for 1-2 versions before removal

## ✅ Verification Checklist

- [x] All hook files created
- [x] Barrel export configured
- [x] TypeScript types defined
- [x] JSDoc documentation added
- [x] README created
- [x] No circular dependencies
- [x] Backward compatibility maintained
- [x] Import paths verified

## 📚 Additional Resources

- [React Hooks Documentation](https://react.dev/reference/react)
- [Redux Hooks Documentation](https://react-redux.js.org/api/hooks)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)

---

**Last Updated:** 2025-11-02  
**Status:** ✅ Complete and Production Ready
