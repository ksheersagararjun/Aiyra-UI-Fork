# Internationalization (i18n) Setup Guide

## Overview

Aiyra PMS now includes comprehensive internationalization support using **i18next** and **react-i18next**. The system supports multiple languages with automatic language detection, persistent language preferences, and organized translation structures.

## Supported Languages

Currently, the system supports:
- **English (en)** - Default language 🇺🇸
- **French (fr)** - Français 🇫🇷
- **Spanish (es)** - Español 🇪🇸

## Project Structure

```
/locales/
├── en/
│   └── translation.json    # English translations
├── fr/
│   └── translation.json    # French translations
└── es/
    └── translation.json    # Spanish translations

/utils/
└── i18n.ts                 # i18next configuration

/components/
└── LanguageSwitcher.tsx    # Language selection dropdown
```

## Translation Organization

Translations are organized by module and feature area:

### 1. **Common** - Shared UI elements
- Buttons: save, cancel, delete, edit, etc.
- Status messages: loading, error, success, etc.
- Actions: search, filter, export, etc.

### 2. **Authentication** - Login/logout
- Login form fields
- Welcome messages
- Error messages

### 3. **Navigation** - Menu items
- Dashboard, Front Desk, Rates, etc.

### 4. **Module-Specific**
- **dashboard**: Stats, revenue, occupancy
- **frontDesk**: Check-in/out, guest management
- **rates**: Rate plans, pricing
- **reservations**: Booking management
- **housekeeping**: Task management, room status
- **reports**: Report types, export options
- **inventory**: Stock management
- **administration**: User management, settings

### 5. **Forms** - Form fields and validation
- Field labels: firstName, lastName, email, etc.
- Validation messages with interpolation support

### 6. **Assistant** - AI chatbot
- Greeting messages
- Suggestions
- Error handling

## Usage Examples

### Basic Translation

```tsx
import { useTranslation } from 'react-i18next';

function MyComponent() {
  const { t } = useTranslation();

  return (
    <div>
      <h1>{t('dashboard.title')}</h1>
      <p>{t('dashboard.welcome')}</p>
    </div>
  );
}
```

### Translation with Interpolation

```tsx
// Translation key with variable
// "minLength": "Minimum length is {{min}} characters"

const { t } = useTranslation();

<p>{t('form.validation.minLength', { min: 5 })}</p>
// Output: "Minimum length is 5 characters"
```

### Changing Language Programmatically

```tsx
import { useTranslation } from 'react-i18next';

function MyComponent() {
  const { i18n } = useTranslation();

  const switchToFrench = () => {
    i18n.changeLanguage('fr');
  };

  return (
    <button onClick={switchToFrench}>
      Switch to French
    </button>
  );
}
```

### Getting Current Language

```tsx
const { i18n } = useTranslation();
const currentLang = i18n.language; // 'en', 'fr', or 'es'
```

## Language Switcher Component

The `LanguageSwitcher` component is already integrated into the App header. It provides:
- Visual language selection with flag emojis
- Current language indicator
- Dropdown menu with all available languages
- Automatic persistence of language preference

```tsx
import { LanguageSwitcher } from './components/LanguageSwitcher';

// Already added to App.tsx header
<LanguageSwitcher />
```

## Adding New Translations

### Step 1: Add to English (en)

Edit `/locales/en/translation.json`:

```json
{
  "myModule": {
    "title": "My Module",
    "description": "This is my new module",
    "action": "Do Something"
  }
}
```

### Step 2: Add to French (fr)

Edit `/locales/fr/translation.json`:

```json
{
  "myModule": {
    "title": "Mon Module",
    "description": "Ceci est mon nouveau module",
    "action": "Faire Quelque Chose"
  }
}
```

### Step 3: Add to Spanish (es)

Edit `/locales/es/translation.json`:

```json
{
  "myModule": {
    "title": "Mi Módulo",
    "description": "Este es mi nuevo módulo",
    "action": "Hacer Algo"
  }
}
```

### Step 4: Use in Component

```tsx
function MyModule() {
  const { t } = useTranslation();

  return (
    <div>
      <h1>{t('myModule.title')}</h1>
      <p>{t('myModule.description')}</p>
      <button>{t('myModule.action')}</button>
    </div>
  );
}
```

## Adding a New Language

### Step 1: Create Translation File

Create a new file: `/locales/{language-code}/translation.json`

Example for German (de):
```
/locales/de/translation.json
```

### Step 2: Add Language to i18n Config

Edit `/utils/i18n.ts`:

```tsx
import deTranslation from '../locales/de/translation.json';

const resources = {
  en: { translation: enTranslation },
  fr: { translation: frTranslation },
  es: { translation: esTranslation },
  de: { translation: deTranslation }, // Add new language
};
```

### Step 3: Add to Language Switcher

Edit `/components/LanguageSwitcher.tsx`:

```tsx
const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' }, // Add new language
];
```

## Best Practices

### 1. **Consistent Key Structure**
Use hierarchical naming:
```
module.submodule.feature.element
```

Example:
```
dashboard.stats.occupancyRate
frontDesk.checkIn.guestName
```

### 2. **Avoid Hardcoded Text**
❌ Bad:
```tsx
<button>Save</button>
```

✅ Good:
```tsx
<button>{t('common.save')}</button>
```

### 3. **Use Interpolation for Dynamic Content**
```tsx
// Translation
"welcome": "Welcome back, {{name}}!"

// Usage
{t('auth.welcome', { name: user.name })}
```

### 4. **Keep Translations Synchronized**
When adding a new key, add it to ALL language files immediately.

### 5. **Use Namespaces for Large Applications**
For very large apps, consider splitting translations into multiple files:
```tsx
// i18n.ts
ns: ['common', 'dashboard', 'frontDesk'],
defaultNS: 'common'

// Usage
{t('dashboard:stats.revenue')}
```

## Language Detection

The system automatically detects the user's preferred language using:
1. **localStorage** - Previously selected language
2. **Browser settings** - navigator.language

The preference is stored in localStorage as `i18nextLng`.

## Configuration Options

Edit `/utils/i18n.ts` to customize:

```tsx
i18n.init({
  fallbackLng: 'en',        // Default language
  debug: false,              // Enable debug mode
  
  interpolation: {
    escapeValue: false,      // React already escapes
  },
  
  detection: {
    order: ['localStorage', 'navigator'],
    caches: ['localStorage'],
  },
});
```

## TypeScript Support

For type-safe translations, create a type definition:

```tsx
// types/i18n.ts
import en from '../locales/en/translation.json';

export type TranslationKeys = typeof en;

declare module 'react-i18next' {
  interface CustomTypeOptions {
    resources: {
      translation: TranslationKeys;
    };
  }
}
```

## Testing

### Test Language Switching

1. Open the application
2. Click the Language Switcher in the header
3. Select a different language
4. Verify all text updates
5. Refresh the page - language preference should persist

### Test Missing Translations

If a translation key is missing, i18next will:
1. Display the translation key itself
2. Log a warning in the console (if debug mode is enabled)

## Performance Considerations

- **Lazy Loading**: Consider splitting large translation files
- **Caching**: Translations are cached in memory
- **Bundle Size**: Each language file adds to the bundle size

## Common Issues

### Issue: Translations Not Loading

**Solution**: Ensure i18n is initialized before React renders
```tsx
import './utils/i18n'; // Import in App.tsx
```

### Issue: Language Not Persisting

**Solution**: Check localStorage support and detection configuration

### Issue: Missing Translations

**Solution**: Add the key to all language files and rebuild

## Migration Guide

To convert existing hardcoded text to translations:

### Step 1: Identify Text
```tsx
<h1>Dashboard</h1>
```

### Step 2: Find or Create Translation Key
```json
{
  "dashboard": {
    "title": "Dashboard"
  }
}
```

### Step 3: Replace with Translation
```tsx
const { t } = useTranslation();
<h1>{t('dashboard.title')}</h1>
```

## Resources

- [i18next Documentation](https://www.i18next.com/)
- [react-i18next Documentation](https://react.i18next.com/)
- [i18next Browser Language Detector](https://github.com/i18next/i18next-browser-languageDetector)

## Next Steps

1. **Update Existing Components**: Replace hardcoded text with translation keys
2. **Add More Languages**: Expand support to other languages (German, Italian, etc.)
3. **Add RTL Support**: Support right-to-left languages (Arabic, Hebrew)
4. **Translation Management**: Consider using a translation management platform
5. **Pluralization**: Add support for plural forms
6. **Date/Time Formatting**: Use i18n for date and currency formatting

## Status

✅ i18n Configuration Complete  
✅ Translation Files Created (EN, FR, ES)  
✅ Language Switcher Component Added  
✅ App.tsx Updated with i18n Support  
⏳ Component Migration (In Progress)  
⏳ Form Validation Messages Translation (Pending)  
⏳ Additional Languages (Pending)
