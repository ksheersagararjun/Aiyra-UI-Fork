# i18n Migration Checklist

## Overview

This document tracks the migration of all components from hardcoded text to i18n translation keys.

## Priority Components

### ✅ Core Setup (Completed)

- [x] Create i18n configuration (`/utils/i18n.ts`)
- [x] Create translation files (EN, FR, ES)
- [x] Create LanguageSwitcher component
- [x] Update App.tsx with i18n initialization
- [x] Add LanguageSwitcher to header
- [x] Create documentation

### 🔄 Phase 1: Authentication & Navigation (High Priority)

- [ ] **LoginScreen.tsx**
  - [ ] Login form labels
  - [ ] Error messages
  - [ ] Button text
  - [ ] Welcome messages

- [ ] **LoginScreenValidated.tsx**
  - [ ] Form validation messages
  - [ ] Field labels

- [ ] **App.tsx Navigation**
  - [ ] Module names in tabs
  - [ ] User profile section
  - [ ] Search placeholder
  - [ ] Footer text

### 🔄 Phase 2: Main Modules (High Priority)

- [ ] **Dashboard.tsx**
  - [ ] Page title
  - [ ] Stat labels (Occupancy Rate, Revenue, etc.)
  - [ ] Quick action buttons
  - [ ] Chart labels
  - [ ] Activity feed labels

- [ ] **FrontDesk.tsx**
  - [ ] Tab labels (Check-in, Reservations, etc.)
  - [ ] Form field labels
  - [ ] Button text
  - [ ] Table headers
  - [ ] Status messages

- [ ] **Rates.tsx**
  - [ ] Page title
  - [ ] Rate plan labels
  - [ ] Form fields
  - [ ] Button text
  - [ ] Table headers

- [ ] **Housekeeping.tsx**
  - [ ] Task status labels
  - [ ] Priority levels
  - [ ] Form fields
  - [ ] Button text

### 🔄 Phase 3: Secondary Modules (Medium Priority)

- [ ] **Reports.tsx**
  - [ ] Report type labels
  - [ ] Date range labels
  - [ ] Export options
  - [ ] Button text

- [ ] **Administration.tsx**
  - [ ] Settings section labels
  - [ ] User management labels
  - [ ] Integration settings
  - [ ] Form fields

### 🔄 Phase 4: Specialized Components (Medium Priority)

- [ ] **CheckInFlow.tsx**
  - [ ] Step labels
  - [ ] Form fields
  - [ ] Validation messages
  - [ ] Button text

- [ ] **CheckInFlowValidated.tsx**
  - [ ] Form validation integration
  - [ ] Success messages

- [ ] **AiyraAssistant.tsx**
  - [ ] Welcome message
  - [ ] Input placeholder
  - [ ] Suggestion buttons
  - [ ] Error messages

- [ ] **RoomGrid.tsx**
  - [ ] Room status labels
  - [ ] Tooltip text
  - [ ] Legend labels

### 🔄 Phase 5: Form Components (Low Priority)

- [ ] **FormField.tsx**
  - [ ] Error message display
  - [ ] Helper text

- [ ] **QuickAddGuestForm.tsx**
  - [ ] Form labels
  - [ ] Validation messages
  - [ ] Button text

### 🔄 Phase 6: Utility Components (Low Priority)

- [ ] **LoadingFallback.tsx**
  - [ ] Loading messages

- [ ] **AiyraLogo.tsx**
  - [ ] Alt text for accessibility

## Translation Key Structure

### Naming Convention

```
module.section.element
```

### Examples

```tsx
// ❌ Before
<button>Save</button>

// ✅ After
<button>{t('common.save')}</button>
```

```tsx
// ❌ Before
<h1>Dashboard</h1>

// ✅ After
<h1>{t('dashboard.title')}</h1>
```

```tsx
// ❌ Before
<label>First Name</label>

// ✅ After
<label>{t('form.firstName')}</label>
```

## Component Migration Steps

For each component:

### Step 1: Identify Hardcoded Text
- [ ] Search for hardcoded strings in JSX
- [ ] List all text that needs translation
- [ ] Note any dynamic content that needs interpolation

### Step 2: Create Translation Keys
- [ ] Add keys to all three language files (EN, FR, ES)
- [ ] Use consistent naming convention
- [ ] Add interpolation placeholders where needed

### Step 3: Update Component
- [ ] Import useTranslation hook
- [ ] Replace hardcoded text with t() calls
- [ ] Test all text displays correctly
- [ ] Test language switching

### Step 4: Test
- [ ] Test in English
- [ ] Test in French
- [ ] Test in Spanish
- [ ] Verify dynamic content works
- [ ] Check for missing translations

## Example Migration

### Before:
```tsx
function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <div>
        <span>Occupancy Rate</span>
        <span>85%</span>
      </div>
      <button>New Reservation</button>
    </div>
  );
}
```

### After:
```tsx
import { useTranslation } from 'react-i18next';

function Dashboard() {
  const { t } = useTranslation();
  
  return (
    <div>
      <h1>{t('dashboard.title')}</h1>
      <div>
        <span>{t('dashboard.occupancyRate')}</span>
        <span>85%</span>
      </div>
      <button>{t('dashboard.newReservation')}</button>
    </div>
  );
}
```

## Testing Checklist

For each migrated component:

- [ ] Component renders without errors
- [ ] All text displays in English
- [ ] All text displays in French
- [ ] All text displays in Spanish
- [ ] No console errors about missing keys
- [ ] Language switcher works correctly
- [ ] Language preference persists on refresh

## Special Cases

### Dynamic Content
```tsx
// Use interpolation for dynamic values
{t('form.validation.minLength', { min: 5 })}
```

### Conditional Text
```tsx
// Translate both conditions
const statusText = isActive 
  ? t('administration.active')
  : t('administration.inactive');
```

### Arrays/Lists
```tsx
// Map over translated values
const options = [
  { value: 'standard', label: t('roomTypes.standard') },
  { value: 'deluxe', label: t('roomTypes.deluxe') },
];
```

### Toast Messages
```tsx
import { toast } from 'sonner';
import i18n from '../utils/i18n';

// In Redux thunks or handlers
toast.success(i18n.t('reservations.reservationCreated'));
```

## Progress Tracking

### Overall Progress

- **Total Components:** ~20
- **Completed:** 0
- **In Progress:** 0
- **Remaining:** 20
- **Progress:** 0%

### By Module

| Module | Components | Completed | Progress |
|--------|-----------|-----------|----------|
| Core Setup | 5 | 5 | 100% ✅ |
| Auth & Nav | 3 | 0 | 0% |
| Main Modules | 4 | 0 | 0% |
| Secondary | 2 | 0 | 0% |
| Specialized | 3 | 0 | 0% |
| Forms | 2 | 0 | 0% |
| Utility | 2 | 0 | 0% |

## Common Issues & Solutions

### Issue: Missing Translation Key
**Error:** Key "dashboard.title" not found

**Solution:**
1. Add key to all language files
2. Rebuild/restart dev server
3. Clear browser cache if needed

### Issue: Interpolation Not Working
**Error:** "Minimum {{min}} characters" displays literally

**Solution:**
```tsx
// ❌ Wrong
{t('form.validation.minLength')}

// ✅ Correct
{t('form.validation.minLength', { min: 5 })}
```

### Issue: Component Not Re-rendering on Language Change

**Solution:**
```tsx
// Make sure to use the t function, not direct i18n.t
const { t } = useTranslation();  // ✅ Triggers re-render
// NOT: i18n.t()  // ❌ Won't trigger re-render
```

## Resources

- [I18N Setup Guide](./I18N-SETUP.md)
- [I18N Quick Reference](./I18N-QUICK-REFERENCE.md)
- [Example Component](../components/examples/I18nExample.tsx)
- [Translation Files](/locales/)

## Next Sprint Tasks

1. **Week 1:** Migrate LoginScreen and App navigation
2. **Week 2:** Migrate Dashboard and FrontDesk
3. **Week 3:** Migrate Rates and Housekeeping
4. **Week 4:** Migrate remaining components and test

## Sign-off

- [ ] All components migrated
- [ ] All tests passing
- [ ] Documentation updated
- [ ] Team review completed
- [ ] Approved for production

---

**Last Updated:** October 23, 2025  
**Status:** Setup Complete, Migration Pending  
**Next Action:** Begin Phase 1 - Authentication & Navigation
