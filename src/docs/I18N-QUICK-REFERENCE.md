# i18n Quick Reference Guide

## Quick Start

### 1. Import useTranslation Hook
```tsx
import { useTranslation } from 'react-i18next';
```

### 2. Use in Component
```tsx
function MyComponent() {
  const { t } = useTranslation();
  
  return <h1>{t('dashboard.title')}</h1>;
}
```

## Common Patterns

### Basic Translation
```tsx
const { t } = useTranslation();
<button>{t('common.save')}</button>
```

### With Variables
```tsx
<p>{t('form.validation.minLength', { min: 5 })}</p>
```

### Change Language
```tsx
const { i18n } = useTranslation();
i18n.changeLanguage('fr');
```

### Get Current Language
```tsx
const { i18n } = useTranslation();
const currentLang = i18n.language; // 'en', 'fr', 'es'
```

### Check if Language is Loaded
```tsx
const { ready } = useTranslation();
if (!ready) return <LoadingSpinner />;
```

## Translation Key Structure

```
app.*                    # App name, tagline
common.*                 # Buttons, actions, status
auth.*                   # Login, logout
navigation.*             # Menu items
dashboard.*              # Dashboard module
frontDesk.*             # Front Desk module
rates.*                 # Rates module
reservations.*          # Reservations module
housekeeping.*          # Housekeeping module
reports.*               # Reports module
inventory.*             # Inventory module
administration.*        # Administration module
assistant.*             # AI Assistant
form.*                  # Form fields, validation
roomTypes.*             # Room type labels
paymentMethods.*        # Payment method labels
notFound.*              # 404 page
language.*              # Language selection
```

## Most Used Keys

### Buttons & Actions
```tsx
t('common.save')
t('common.cancel')
t('common.delete')
t('common.edit')
t('common.add')
t('common.search')
t('common.submit')
t('common.confirm')
```

### Status Messages
```tsx
t('common.loading')
t('common.success')
t('common.error')
t('common.warning')
```

### Navigation
```tsx
t('navigation.dashboard')
t('navigation.frontDesk')
t('navigation.rates')
t('navigation.reservations')
t('navigation.housekeeping')
t('navigation.reports')
t('navigation.inventory')
t('navigation.administration')
```

### Form Fields
```tsx
t('form.firstName')
t('form.lastName')
t('form.email')
t('form.phone')
t('form.address')
```

### Validation Messages
```tsx
t('form.validation.required')
t('form.validation.email')
t('form.validation.minLength', { min: 5 })
t('form.validation.maxLength', { max: 100 })
```

## Component Examples

### Button Component
```tsx
import { useTranslation } from 'react-i18next';
import { Button } from './ui/button';

export function SaveButton() {
  const { t } = useTranslation();
  
  return (
    <Button type="submit">
      {t('common.save')}
    </Button>
  );
}
```

### Form with Validation
```tsx
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';

export function MyForm() {
  const { t } = useTranslation();
  const { register, formState: { errors } } = useForm();
  
  return (
    <form>
      <label>{t('form.email')}</label>
      <input {...register('email', { required: true })} />
      {errors.email && <span>{t('form.validation.required')}</span>}
    </form>
  );
}
```

### Dashboard Stats
```tsx
import { useTranslation } from 'react-i18next';

export function DashboardStats({ stats }) {
  const { t } = useTranslation();
  
  return (
    <div>
      <h2>{t('dashboard.todayStats')}</h2>
      <div>
        <span>{t('dashboard.occupancyRate')}</span>
        <span>{stats.occupancyRate}%</span>
      </div>
      <div>
        <span>{t('dashboard.totalRevenue')}</span>
        <span>${stats.revenue}</span>
      </div>
    </div>
  );
}
```

### Language-Aware Date Formatting
```tsx
import { useTranslation } from 'react-i18next';

export function FormattedDate({ date }) {
  const { i18n } = useTranslation();
  
  const formatted = new Date(date).toLocaleDateString(i18n.language, {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  return <span>{formatted}</span>;
}
```

## Tips & Tricks

### 1. Use Constants for Repeated Keys
```tsx
const KEYS = {
  SAVE: 'common.save',
  CANCEL: 'common.cancel',
  DELETE: 'common.delete',
};

<button>{t(KEYS.SAVE)}</button>
```

### 2. Create Reusable Translation Components
```tsx
export function T({ k, values = {} }) {
  const { t } = useTranslation();
  return <>{t(k, values)}</>;
}

// Usage
<T k="dashboard.title" />
```

### 3. Handle Arrays of Options
```tsx
const roomTypes = [
  { value: 'standard', label: t('roomTypes.standard') },
  { value: 'deluxe', label: t('roomTypes.deluxe') },
  { value: 'suite', label: t('roomTypes.suite') },
];
```

### 4. Conditional Translations
```tsx
const statusText = isActive 
  ? t('administration.active') 
  : t('administration.inactive');
```

### 5. Default Values
```tsx
// If key doesn't exist, show default
{t('nonexistent.key', 'Default Text')}
```

## Common Mistakes

### ❌ Don't Hardcode Text
```tsx
<button>Save</button>
```

### ✅ Use Translation Keys
```tsx
<button>{t('common.save')}</button>
```

### ❌ Don't Use Strings in Conditionals
```tsx
status === 'Active' ? 'Active' : 'Inactive'
```

### ✅ Translate All Text
```tsx
status === 'active' 
  ? t('administration.active') 
  : t('administration.inactive')
```

### ❌ Don't Forget Variables
```tsx
// Translation: "Minimum {{min}} characters"
{t('form.validation.minLength')} // Missing variable!
```

### ✅ Pass All Variables
```tsx
{t('form.validation.minLength', { min: 5 })}
```

## Debugging

### Enable Debug Mode
Edit `/utils/i18n.ts`:
```tsx
i18n.init({
  debug: true, // Shows translation loading in console
  // ...
});
```

### Check Missing Translations
```tsx
const { t, ready } = useTranslation();

console.log('i18n ready:', ready);
console.log('Current language:', i18n.language);
console.log('Translation:', t('dashboard.title'));
```

### Test All Languages
```tsx
const languages = ['en', 'fr', 'es'];

languages.forEach(lang => {
  i18n.changeLanguage(lang);
  console.log(`${lang}: ${t('dashboard.title')}`);
});
```

## Performance

### Lazy Loading (Future Enhancement)
```tsx
// Load translations on demand
i18n.loadLanguages(['de', 'it']).then(() => {
  i18n.changeLanguage('de');
});
```

### Memoize Translations
```tsx
const translatedTitle = useMemo(() => t('dashboard.title'), [t]);
```

## Integration with Redux

```tsx
// In Redux slice
import i18n from '../utils/i18n';

const successMessage = i18n.t('reservations.reservationCreated');
toast.success(successMessage);
```

## TypeScript Support

```tsx
// Autocomplete for translation keys (future enhancement)
type TranslationKey = 
  | 'common.save'
  | 'common.cancel'
  | 'dashboard.title';

const key: TranslationKey = 'common.save';
{t(key)}
```

## Cheatsheet

| Task | Code |
|------|------|
| Use translations | `const { t } = useTranslation()` |
| Translate text | `{t('key')}` |
| With variables | `{t('key', { var: value })}` |
| Change language | `i18n.changeLanguage('fr')` |
| Get current lang | `i18n.language` |
| Check if ready | `const { ready } = useTranslation()` |

## Next Steps

1. ✅ Basic setup complete
2. ⏳ Update existing components
3. ⏳ Add more languages
4. ⏳ Add RTL support
5. ⏳ Integrate with form validation

---

**Quick Links:**
- [Full Setup Guide](./I18N-SETUP.md)
- [Translation Files](/locales/)
- [i18n Config](/utils/i18n.ts)
- [Language Switcher](/components/LanguageSwitcher.tsx)
