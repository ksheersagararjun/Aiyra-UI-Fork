# Theming Quick Reference

## Setup (One-Time)

```tsx
// Wrap your app in App.tsx
import { ThemeProvider } from './utils/ThemeContext';

function App() {
  return (
    <ThemeProvider defaultTheme="system">
      {/* Your app */}
    </ThemeProvider>
  );
}
```

## Add Theme Toggle

```tsx
import { ThemeToggle } from './components/ThemeToggle';

// In your header/navbar
<ThemeToggle />
```

## Use Theme in Components

```tsx
import { useTheme } from './utils/ThemeContext';

const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme();
```

## Toggle Components

| Component | Description | Usage |
|-----------|-------------|-------|
| `ThemeToggle` | Dropdown with light/dark/system | `<ThemeToggle />` |
| `SimpleThemeToggle` | Simple light/dark toggle | `<SimpleThemeToggle />` |
| `HeaderThemeToggle` | Pre-styled for headers | `<HeaderThemeToggle />` |

### Props

```tsx
<ThemeToggle
  size="sm | md | lg"     // Button size (default: md)
  showLabel={true}        // Show theme label (default: false)
  className="custom"      // Custom classes
/>
```

## Theme Hook Methods

```tsx
const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme();

// Set specific theme
setTheme('light')    // Force light mode
setTheme('dark')     // Force dark mode
setTheme('system')   // Follow OS preference

// Quick toggle
toggleTheme()        // Switch between light/dark
```

## Using Theme Colors

### Inline Styles (Recommended)

```tsx
<div style={{ backgroundColor: 'var(--background)', color: 'var(--foreground)' }}>
  <p style={{ color: 'var(--gold-primary)' }}>$125,750</p>
</div>
```

### Tailwind Classes

```tsx
<div className="bg-background text-foreground">
  <Card className="bg-card text-card-foreground">
    <p className="text-primary">Content</p>
  </Card>
</div>
```

## Essential CSS Variables

| Variable | Light | Dark | Purpose |
|----------|-------|------|---------|
| `--background` | #fdfcf8 | #0f1419 | Main background |
| `--foreground` | #1a237e | #e8e6e3 | Main text |
| `--card` | #ffffff | #1a1f29 | Card background |
| `--primary` | #1a237e | #4e5ba6 | Primary color |
| `--accent` | #d4af37 | #e6c654 | Gold accent |
| `--gold-primary` | #d4af37 | #e6c654 | Royal gold |
| `--border` | rgba() | rgba() | Borders |

## Surface Levels

```tsx
// Create depth with surfaces
<div style={{ backgroundColor: 'var(--surface-primary)' }}>Base</div>
<div style={{ backgroundColor: 'var(--surface-secondary)' }}>Elevated</div>
<div style={{ backgroundColor: 'var(--surface-tertiary)' }}>Highest</div>
```

## Status Colors

```tsx
// Success
<Alert style={{
  backgroundColor: 'var(--success-light)',
  borderColor: 'var(--success)',
}}>
  <AlertTitle style={{ color: 'var(--success-foreground)' }}>Success</AlertTitle>
</Alert>

// Warning
<Alert style={{
  backgroundColor: 'var(--warning-light)',
  borderColor: 'var(--warning)',
}}>
  <AlertTitle style={{ color: 'var(--warning-foreground)' }}>Warning</AlertTitle>
</Alert>

// Error
<Alert style={{
  backgroundColor: 'var(--error-light)',
  borderColor: 'var(--error)',
}}>
  <AlertTitle style={{ color: 'var(--error-foreground)' }}>Error</AlertTitle>
</Alert>
```

## Common Patterns

### Dashboard Stat Card

```tsx
<div
  className="p-4 rounded-lg border"
  style={{
    backgroundColor: 'var(--surface-secondary)',
    borderColor: 'var(--border)',
  }}
>
  <p style={{ color: 'var(--muted-foreground)' }}>Revenue</p>
  <p className="text-2xl" style={{ color: 'var(--gold-primary)' }}>
    $125,750
  </p>
</div>
```

### Themed Button

```tsx
<button
  style={{
    backgroundColor: 'var(--primary)',
    color: 'var(--primary-foreground)',
  }}
>
  Submit
</button>
```

### Card with Border

```tsx
<Card
  style={{
    backgroundColor: 'var(--card)',
    borderColor: 'var(--border)',
    color: 'var(--card-foreground)',
  }}
>
  Content
</Card>
```

## All CSS Variables

### Core
- `--background`, `--foreground`
- `--card`, `--card-foreground`
- `--popover`, `--popover-foreground`
- `--primary`, `--primary-foreground`, `--primary-hover`
- `--secondary`, `--secondary-foreground`, `--secondary-hover`
- `--accent`, `--accent-foreground`, `--accent-hover`
- `--muted`, `--muted-foreground`

### Surfaces
- `--surface-primary`, `--surface-secondary`, `--surface-tertiary`

### Gold
- `--gold-primary`, `--gold-light`, `--gold-dark`, `--gold-shine`

### Status
- `--success`, `--success-foreground`, `--success-light`
- `--warning`, `--warning-foreground`, `--warning-light`
- `--error`, `--error-foreground`, `--error-light`
- `--info`, `--info-foreground`, `--info-light`

### UI
- `--border`, `--input`, `--input-background`
- `--input-border`, `--input-border-focus`
- `--ring`, `--ring-offset`

### Shadows
- `--shadow-sm`, `--shadow-md`, `--shadow-lg`, `--shadow-xl`

### Radius
- `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-xl`

## Quick Migration

### Before
```tsx
<div style={{ backgroundColor: '#fdfcf8', color: '#1a237e' }}>
  <p style={{ color: '#d4af37' }}>Gold text</p>
</div>
```

### After
```tsx
<div style={{ backgroundColor: 'var(--background)', color: 'var(--foreground)' }}>
  <p style={{ color: 'var(--gold-primary)' }}>Gold text</p>
</div>
```

## Conditional Rendering

```tsx
const { resolvedTheme } = useTheme();

{resolvedTheme === 'dark' ? <DarkIcon /> : <LightIcon />}
```

## Theme Change Effect

```tsx
const { resolvedTheme } = useTheme();

useEffect(() => {
  // Run when theme changes
  console.log('Theme is now:', resolvedTheme);
}, [resolvedTheme]);
```

## localStorage Key

- **Key:** `aiyra-theme`
- **Values:** `'light'`, `'dark'`, or `'system'`

## Testing

```tsx
// View example component
import ThemeExample from './components/examples/ThemeExample';
<ThemeExample />

// Manual test
import { useTheme } from './utils/ThemeContext';
const { setTheme } = useTheme();

<button onClick={() => setTheme('dark')}>Test Dark</button>
```

## Color Comparison

| Purpose | Light Mode | Dark Mode |
|---------|-----------|-----------|
| Background | #fdfcf8 (Cream) | #0f1419 (Charcoal) |
| Text | #1a237e (Navy) | #e8e6e3 (Cream) |
| Cards | #ffffff (White) | #1a1f29 (Dark Navy) |
| Gold | #d4af37 | #e6c654 (Brighter) |
| Primary | #1a237e (Navy) | #4e5ba6 (Lighter Navy) |

## Common Mistakes

### ❌ Hardcoded Colors
```tsx
<div style={{ backgroundColor: '#fdfcf8' }}>
```

### ✅ Theme Variables
```tsx
<div style={{ backgroundColor: 'var(--background)' }}>
```

### ❌ Not Wrapping with Provider
```tsx
function App() {
  return <Dashboard />; // ❌ useTheme will fail
}
```

### ✅ Wrapped with Provider
```tsx
function App() {
  return (
    <ThemeProvider>
      <Dashboard />  {/* ✅ Can use useTheme */}
    </ThemeProvider>
  );
}
```

## Cheatsheet

```tsx
// 1. Setup
import { ThemeProvider } from './utils/ThemeContext';
<ThemeProvider><App /></ThemeProvider>

// 2. Add toggle
import { ThemeToggle } from './components/ThemeToggle';
<ThemeToggle />

// 3. Use in component
import { useTheme } from './utils/ThemeContext';
const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme();

// 4. Use colors
style={{ color: 'var(--gold-primary)' }}

// 5. Conditional rendering
{resolvedTheme === 'dark' ? <Dark /> : <Light />}
```

## File Locations

- **Context:** `/utils/ThemeContext.tsx`
- **Toggle:** `/components/ThemeToggle.tsx`
- **Types:** `/types/theme.ts`
- **Styles:** `/styles/globals.css`
- **Example:** `/components/examples/ThemeExample.tsx`
- **Guide:** `/docs/THEMING-GUIDE.md`

---

**See Also:**
- [Full Guide](./THEMING-GUIDE.md)
- [Example Component](/components/examples/ThemeExample.tsx)
