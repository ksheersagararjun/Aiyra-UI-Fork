# Dark / Light Mode Theming Guide

## Overview

Aiyra PMS includes a comprehensive theming system supporting **light mode**, **dark mode**, and **system preference** with localStorage persistence. The luxury color scheme (Deep Navy, Cream White, Royal Gold) is carefully adapted for both themes.

## Features

✅ **Light & Dark Modes** - Premium color schemes for both  
✅ **System Preference** - Respects OS dark/light setting  
✅ **localStorage Persistence** - Theme choice remembered  
✅ **Smooth Transitions** - 150ms animated theme changes  
✅ **CSS Custom Properties** - All colors via CSS variables  
✅ **TypeScript Support** - Fully typed theme context  
✅ **Multiple Toggle Styles** - Dropdown, simple, and header variants  
✅ **Tailwind Integration** - Works with Tailwind v4.0 dark mode  
✅ **Luxury Design** - Navy, Cream & Royal Gold preserved in both themes

## Quick Start

### 1. Wrap App with ThemeProvider

```tsx
import { ThemeProvider } from './utils/ThemeContext';

function App() {
  return (
    <ThemeProvider defaultTheme="system">
      {/* Your app content */}
    </ThemeProvider>
  );
}
```

### 2. Add Theme Toggle

```tsx
import { ThemeToggle } from './components/ThemeToggle';

function Header() {
  return (
    <header>
      <h1>Aiyra PMS</h1>
      <ThemeToggle />
    </header>
  );
}
```

### 3. Use Theme in Components

```tsx
import { useTheme } from './utils/ThemeContext';

function MyComponent() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  
  return (
    <div>
      <p>Current theme: {theme}</p>
      <p>Resolved: {resolvedTheme}</p>
    </div>
  );
}
```

## Theme System Architecture

### Color Variables

All colors are defined as CSS custom properties in `/styles/globals.css`:

```css
:root {
  /* Light mode colors */
  --background: #fdfcf8;
  --foreground: #1a237e;
  --primary: #1a237e;
  --accent: #d4af37;
  /* ... */
}

.dark {
  /* Dark mode colors */
  --background: #0f1419;
  --foreground: #e8e6e3;
  --primary: #4e5ba6;
  --accent: #e6c654;
  /* ... */
}
```

### Theme Context

The theme is managed via React Context (`ThemeContext`):

```tsx
interface ThemeContextValue {
  theme: 'light' | 'dark' | 'system';        // User's choice
  resolvedTheme: 'light' | 'dark';           // Actual applied theme
  setTheme: (theme: ThemeMode) => void;      // Change theme
  toggleTheme: () => void;                    // Toggle light/dark
}
```

### localStorage

Theme preference is stored in localStorage:
- **Key:** `aiyra-theme`
- **Values:** `'light'`, `'dark'`, or `'system'`
- **Persistence:** Survives page reloads and sessions

## Complete Color System

### Light Mode Colors

```css
Background:  #fdfcf8  /* Light cream white */
Foreground:  #1a237e  /* Deep navy blue */
Card:        #ffffff  /* Pure white */
Primary:     #1a237e  /* Deep navy */
Secondary:   #faf8f2  /* Light cream */
Accent:      #d4af37  /* Royal gold */
```

### Dark Mode Colors

```css
Background:  #0f1419  /* Rich dark charcoal */
Foreground:  #e8e6e3  /* Soft cream white */
Card:        #1a1f29  /* Elevated dark navy */
Primary:     #4e5ba6  /* Lighter navy */
Secondary:   #252a35  /* Dark surface */
Accent:      #e6c654  /* Brighter gold */
```

### Royal Gold Variations

Both themes maintain the royal gold luxury:

**Light Mode:**
```css
--gold-primary: #d4af37
--gold-light:   #e6c654
--gold-dark:    #b8941f
--gold-shine:   #f4e4a6
```

**Dark Mode:**
```css
--gold-primary: #e6c654  /* Brighter for contrast */
--gold-light:   #f4d670
--gold-dark:    #d4af37
--gold-shine:   #ffeaa7
```

### Surface Levels

Create depth with surface levels:

**Light Mode:**
```css
--surface-primary:   #ffffff   /* Base cards */
--surface-secondary: #fdfcf8   /* Elevated */
--surface-tertiary:  #f5f2e8   /* Highest */
```

**Dark Mode:**
```css
--surface-primary:   #1a1f29   /* Base cards */
--surface-secondary: #252a35   /* Elevated */
--surface-tertiary:  #2d3340   /* Highest */
```

## Using Theme Colors

### In CSS/Tailwind

```tsx
// Using Tailwind classes
<div className="bg-background text-foreground">
  <Card className="bg-card text-card-foreground">
    <Button className="bg-primary text-primary-foreground">
      Submit
    </Button>
  </Card>
</div>

// Using inline styles with CSS variables
<div style={{ backgroundColor: 'var(--background)', color: 'var(--foreground)' }}>
  <p style={{ color: 'var(--gold-primary)' }}>Royal Gold Text</p>
</div>
```

### Common Patterns

```tsx
// Card with theme colors
<div
  className="p-4 rounded-lg border"
  style={{
    backgroundColor: 'var(--card)',
    borderColor: 'var(--border)',
    color: 'var(--card-foreground)',
  }}
>
  Card content
</div>

// Status colors
<Alert style={{ backgroundColor: 'var(--success-light)', borderColor: 'var(--success)' }}>
  <AlertTitle style={{ color: 'var(--success-foreground)' }}>Success!</AlertTitle>
</Alert>

// Gold accent
<p style={{ color: 'var(--gold-primary)' }}>$125,750</p>
```

## Theme Toggle Components

### 1. ThemeToggle (Dropdown)

Full control with light, dark, and system options:

```tsx
import { ThemeToggle } from './components/ThemeToggle';

<ThemeToggle size="md" />
<ThemeToggle size="lg" showLabel />
```

**Props:**
- `size?: 'sm' | 'md' | 'lg'` - Button size (default: 'md')
- `showLabel?: boolean` - Show current theme label (default: false)
- `className?: string` - Custom CSS classes

### 2. SimpleThemeToggle

Quick toggle between light and dark (no system option):

```tsx
import { SimpleThemeToggle } from './components/ThemeToggle';

<SimpleThemeToggle size="md" />
```

### 3. HeaderThemeToggle

Pre-styled for navigation headers:

```tsx
import { HeaderThemeToggle } from './components/ThemeToggle';

<HeaderThemeToggle />
```

## useTheme Hook API

### Properties

```tsx
const {
  theme,           // 'light' | 'dark' | 'system'
  resolvedTheme,   // 'light' | 'dark'
  setTheme,        // (theme: ThemeMode) => void
  toggleTheme,     // () => void
} = useTheme();
```

### Methods

#### setTheme(theme)

Set specific theme mode:

```tsx
setTheme('light')   // Force light mode
setTheme('dark')    // Force dark mode
setTheme('system')  // Follow system preference
```

#### toggleTheme()

Toggle between light and dark (ignores system):

```tsx
toggleTheme()  // dark → light or light → dark
```

## Real-World Examples

### Dashboard Stats

```tsx
import { useTheme } from '../utils/ThemeContext';

function DashboardStats() {
  const { resolvedTheme } = useTheme();
  
  return (
    <div className="grid grid-cols-3 gap-4">
      <div
        className="p-4 rounded-lg"
        style={{ backgroundColor: 'var(--surface-secondary)' }}
      >
        <p style={{ color: 'var(--muted-foreground)' }}>Revenue</p>
        <p className="text-2xl" style={{ color: 'var(--gold-primary)' }}>
          $125,750
        </p>
      </div>
    </div>
  );
}
```

### Header with Theme Toggle

```tsx
import { HeaderThemeToggle } from './components/ThemeToggle';
import { AiyraLogo } from './components/AiyraLogo';

function AppHeader() {
  return (
    <header
      className="flex items-center justify-between p-4 border-b"
      style={{
        backgroundColor: 'var(--background)',
        borderColor: 'var(--border)',
      }}
    >
      <AiyraLogo />
      <div className="flex items-center gap-4">
        <nav>...</nav>
        <HeaderThemeToggle />
      </div>
    </header>
  );
}
```

### Themed Modal

```tsx
import { Dialog, DialogContent, DialogHeader } from './ui/dialog';

function ThemedModal({ open, onClose }) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        style={{
          backgroundColor: 'var(--card)',
          color: 'var(--card-foreground)',
          border: '1px solid var(--border)',
        }}
      >
        <DialogHeader>Modal Title</DialogHeader>
        <div>Content with theme colors</div>
      </DialogContent>
    </Dialog>
  );
}
```

### Theme-Aware Chart

```tsx
import { LineChart, Line } from 'recharts';
import { useTheme } from '../utils/ThemeContext';

function RevenueChart({ data }) {
  const { resolvedTheme } = useTheme();
  
  return (
    <LineChart data={data}>
      <Line
        stroke="var(--gold-primary)"
        fill="var(--gold-primary)"
      />
    </LineChart>
  );
}
```

## Advanced Usage

### Conditional Styling Based on Theme

```tsx
import { useTheme } from '../utils/ThemeContext';

function ThemedComponent() {
  const { resolvedTheme } = useTheme();
  
  return (
    <div>
      {resolvedTheme === 'dark' ? (
        <DarkModeContent />
      ) : (
        <LightModeContent />
      )}
    </div>
  );
}
```

### Listen to Theme Changes

```tsx
import { useEffect } from 'react';
import { useTheme } from '../utils/ThemeContext';

function ComponentWithThemeEffect() {
  const { resolvedTheme } = useTheme();
  
  useEffect(() => {
    console.log('Theme changed to:', resolvedTheme);
    // Update chart colors, reload assets, etc.
  }, [resolvedTheme]);
  
  return <div>Content</div>;
}
```

### Custom Theme Provider Configuration

```tsx
import { ThemeProvider } from './utils/ThemeContext';

<ThemeProvider
  defaultTheme="dark"           // Start in dark mode
  storageKey="my-custom-key"    // Custom localStorage key
>
  <App />
</ThemeProvider>
```

## Status Colors

### Success

```tsx
<Alert style={{
  backgroundColor: 'var(--success-light)',
  borderColor: 'var(--success)',
}}>
  <AlertTitle style={{ color: 'var(--success-foreground)' }}>
    Success!
  </AlertTitle>
</Alert>
```

### Warning

```tsx
<Alert style={{
  backgroundColor: 'var(--warning-light)',
  borderColor: 'var(--warning)',
}}>
  <AlertTitle style={{ color: 'var(--warning-foreground)' }}>
    Warning
  </AlertTitle>
</Alert>
```

### Error

```tsx
<Alert style={{
  backgroundColor: 'var(--error-light)',
  borderColor: 'var(--error)',
}}>
  <AlertTitle style={{ color: 'var(--error-foreground)' }}>
    Error
  </AlertTitle>
</Alert>
```

### Info

```tsx
<Alert style={{
  backgroundColor: 'var(--info-light)',
  borderColor: 'var(--info)',
}}>
  <AlertTitle style={{ color: 'var(--info-foreground)' }}>
    Info
  </AlertTitle>
</Alert>
```

## Shadows & Depth

Shadows automatically adjust for dark mode:

```tsx
<Card className="shadow-card">     {/* Medium shadow */}
<Card className="shadow-elevated"> {/* Large shadow */}
<Card className="shadow-floating"> {/* XL shadow */}
```

Or use CSS variables:

```tsx
<div style={{ boxShadow: 'var(--shadow-md)' }}>
  Card with shadow
</div>
```

## Typography

All typography automatically adapts to theme:

```tsx
<h1>Heading 1</h1>              {/* Uses --foreground */}
<p>Paragraph text</p>           {/* Uses --foreground */}
<p className="text-muted">      {/* Uses --muted-foreground */}
  Secondary text
</p>
```

## Tailwind Dark Mode

The system uses Tailwind's custom dark variant:

```css
@custom-variant dark (&:is(.dark *));
```

Use Tailwind dark mode utilities:

```tsx
<div className="bg-white dark:bg-gray-900">
  <p className="text-black dark:text-white">Text</p>
</div>
```

## Testing Themes

### View Example Component

```tsx
import ThemeExample from './components/examples/ThemeExample';

<ThemeExample />
```

### Manual Testing

```tsx
import { useTheme } from './utils/ThemeContext';

function ThemeTester() {
  const { setTheme } = useTheme();
  
  return (
    <div>
      <button onClick={() => setTheme('light')}>Light</button>
      <button onClick={() => setTheme('dark')}>Dark</button>
      <button onClick={() => setTheme('system')}>System</button>
    </div>
  );
}
```

## Migration Guide

### Update Existing Components

**Before (Hardcoded Colors):**
```tsx
<div style={{ backgroundColor: '#fdfcf8', color: '#1a237e' }}>
  <p style={{ color: '#d4af37' }}>$125,750</p>
</div>
```

**After (Theme Variables):**
```tsx
<div style={{ backgroundColor: 'var(--background)', color: 'var(--foreground)' }}>
  <p style={{ color: 'var(--gold-primary)' }}>$125,750</p>
</div>
```

### Add Theme Toggle to App

```tsx
// App.tsx
import { ThemeProvider } from './utils/ThemeContext';
import { HeaderThemeToggle } from './components/ThemeToggle';

function App() {
  return (
    <ThemeProvider>
      <div className="app">
        <header>
          {/* ... other header content ... */}
          <HeaderThemeToggle />
        </header>
        {/* ... rest of app ... */}
      </div>
    </ThemeProvider>
  );
}
```

## Available CSS Variables

### Core Colors
- `--background` - Main background
- `--foreground` - Main text color
- `--card` - Card background
- `--card-foreground` - Card text
- `--primary` - Primary color
- `--primary-foreground` - Primary text
- `--secondary` - Secondary color
- `--secondary-foreground` - Secondary text
- `--accent` - Accent color (gold)
- `--accent-foreground` - Accent text
- `--muted` - Muted background
- `--muted-foreground` - Muted text

### Surfaces
- `--surface-primary` - Base surface
- `--surface-secondary` - Elevated surface
- `--surface-tertiary` - Highest surface

### Status
- `--success`, `--success-foreground`, `--success-light`
- `--warning`, `--warning-foreground`, `--warning-light`
- `--error`, `--error-foreground`, `--error-light`
- `--info`, `--info-foreground`, `--info-light`

### Gold
- `--gold-primary` - Main gold
- `--gold-light` - Light gold
- `--gold-dark` - Dark gold
- `--gold-shine` - Shiny gold

### UI Elements
- `--border` - Border color
- `--input` - Input background
- `--input-border` - Input border
- `--input-border-focus` - Focused input border
- `--ring` - Focus ring color

### Shadows
- `--shadow-sm`, `--shadow-md`, `--shadow-lg`, `--shadow-xl`

### Radius
- `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-xl`

## Browser Support

- ✅ Chrome 49+
- ✅ Firefox 31+
- ✅ Safari 9.1+
- ✅ Edge 15+
- ✅ All modern mobile browsers

## Performance

- **No Runtime Cost:** CSS variables switch instantly
- **Smooth Transitions:** 150ms animated changes
- **localStorage:** Fast, persistent storage
- **System Sync:** Respects OS preference without polling

## Accessibility

- ✅ WCAG 2.1 AA compliant contrast ratios
- ✅ Focus indicators visible in both themes
- ✅ Screen reader announcements for theme changes
- ✅ Keyboard navigation supported

## Resources

- [Example Component](/components/examples/ThemeExample.tsx)
- [Theme Context](/utils/ThemeContext.tsx)
- [Toggle Components](/components/ThemeToggle.tsx)
- [CSS Variables](/styles/globals.css)
- [Quick Reference](./THEMING-QUICK-REFERENCE.md)

---

**Status:** ✅ Complete and Production-Ready  
**Last Updated:** October 23, 2025
