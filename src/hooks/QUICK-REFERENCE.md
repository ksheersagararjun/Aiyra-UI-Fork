# Hooks Quick Reference Card

## 🚀 One-Line Import

```tsx
import { 
  useAuth, useTheme, useDebounce, useLocalStorage,
  useFormatters, useResponsive, 
  useAppDispatch, useAppSelector 
} from '../hooks';
```

---

## 🔐 Authentication

```tsx
const { currentUser, login, logout, isAuthenticated } = useAuth();
```

---

## 🎨 Theme

```tsx
const { theme, toggleTheme } = useTheme();
// theme: 'light' | 'dark'
```

---

## 💰 Formatting

```tsx
const { formatCurrency, formatPercentage, formatNumber } = useFormatters();

formatCurrency(199.99)           // "$199.99"
formatPercentage(0.85)           // "85%"
formatNumber(1234567.89)         // "1,234,567.89"
```

### Shorthand Hooks
```tsx
const price = useCurrency(199.99);        // "$199.99"
const rate = usePercentage(0.85, 2);      // "85.00%"
const total = useNumber(1234567.89);      // "1,234,567.89"
```

---

## 📱 Responsive

```tsx
const { isMobile, isTablet, isDesktop } = useResponsive();

const isLarge = useBreakpoint('lg');      // >= 1024px
const orientation = useOrientation();      // 'portrait' | 'landscape'
```

---

## ⏱️ Debouncing

```tsx
// Debounce value
const debouncedSearch = useDebounce(searchTerm, 500);

// Debounce callback
const handleSearch = useDebouncedCallback((term) => {
  searchAPI(term);
}, 500);
```

---

## 💾 Local Storage

```tsx
// Store any value
const [name, setName, removeName] = useLocalStorage('userName', 'Guest');

// Store boolean
const [isDark, toggleDark, setDark] = useLocalStorageBoolean('darkMode', false);
```

---

## 🔄 Redux

```tsx
const dispatch = useAppDispatch();
const rooms = useAppSelector(state => state.rooms.rooms);

dispatch(checkInGuest({ guestId, roomNumber }));
```

---

## 📋 Common Patterns

### Search with Debounce
```tsx
const [search, setSearch] = useState('');
const debouncedSearch = useDebounce(search, 500);

useEffect(() => {
  dispatch(searchGuests(debouncedSearch));
}, [debouncedSearch]);
```

### Responsive Layout
```tsx
const { isMobile } = useResponsive();
return isMobile ? <MobileView /> : <DesktopView />;
```

### Format Currency
```tsx
const { formatCurrency } = useFormatters();
const revenue = useAppSelector(state => state.dashboard.revenue);
return <div>{formatCurrency(revenue)}</div>;
```

### Persist Settings
```tsx
const [settings, setSettings] = useLocalStorage('appSettings', {
  notifications: true,
  language: 'en'
});
```

### Auth Guard
```tsx
const { isAuthenticated, currentUser } = useAuth();
if (!isAuthenticated) return <LoginScreen />;
```

---

## 🎯 TypeScript Types

```tsx
import type { 
  Breakpoint,           // 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  ResponsiveState,      // { isMobile, isTablet, ... }
} from '../hooks';
```

---

## ⚡ Performance Tips

- ✅ Formatters are memoized - no need to wrap in `useMemo`
- ✅ Redux selectors auto-memoize with shallow equality
- ✅ Use `useDebounce` for expensive operations (API calls, searches)
- ✅ `useResponsive` uses single resize listener (optimized)

---

## 📚 Full Documentation

See `/hooks/README.md` for complete API documentation and examples.

---

**Last Updated:** 2025-11-02  
**All 17 Hooks Ready** ✅
