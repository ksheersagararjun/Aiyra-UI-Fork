# Number Formatting Quick Reference

## Import Statements

```tsx
// Hooks (Recommended - auto-updates with language)
import { useFormatters } from '../utils/hooks/useFormatters';

// Components
import {
  FormattedNumber,
  FormattedCurrency,
  FormattedPercentage,
  FormattedPhone,
  FormattedCompact,
  FormattedDateRange,
} from '../components/FormattedNumber';

// Direct (Static - doesn't auto-update)
import { formatCurrency, formatPercentage } from '../utils/formatters';
```

## Common Use Cases

### Currency

```tsx
// Hook
const { formatCurrency } = useFormatters();
{formatCurrency(125750.50)}          // Auto currency based on locale
{formatCurrency(125750.50, 'EUR')}   // Specific currency

// Component
<FormattedCurrency value={125750.50} />
<FormattedCurrency value={125750.50} currency="EUR" />
```

**Output:**
- EN: `$125,750.50`
- FR: `125 750,50 €`
- ES: `125.750,50 €`

### Percentage

```tsx
// Hook
const { formatPercentage } = useFormatters();
{formatPercentage(0.847, 1)}  // 1 decimal

// Component
<FormattedPercentage value={0.847} decimals={1} />
```

**Output:** `84.7%` (all locales)

### Numbers

```tsx
// Hook
const { formatNumber } = useFormatters();
{formatNumber(1234567.89)}

// Component
<FormattedNumber value={1234567.89} />
```

**Output:**
- EN: `1,234,567.89`
- FR: `1 234 567,89`
- ES: `1.234.567,89`

### Phone Numbers

```tsx
// Hook
const { formatPhoneNumber } = useFormatters();
{formatPhoneNumber('1234567890', 'US')}

// Component
<FormattedPhone value="1234567890" countryCode="US" />
```

**Output:**
- US: `(123) 456-7890`
- FR: `01 23 45 67 89`
- ES: `912 34 56 78`

### Compact Numbers (K, M, B)

```tsx
// Hook
const { formatCompactNumber } = useFormatters();
{formatCompactNumber(1250000)}

// Component
<FormattedCompact value={1250000} />
```

**Output:**
- EN: `1.3M`
- FR: `1,3 M`

## All Available Formatters

| Formatter | Purpose | Example Input | Example Output (EN) |
|-----------|---------|---------------|---------------------|
| `formatCurrency` | Money amounts | `125750.50` | `$125,750.50` |
| `formatPercentage` | Percentages | `0.847` | `84.7%` |
| `formatNumber` | General numbers | `1234567.89` | `1,234,567.89` |
| `formatPhoneNumber` | Phone numbers | `'1234567890'` | `(123) 456-7890` |
| `formatCompactNumber` | Large numbers | `1250000` | `1.3M` |
| `formatCreditCard` | Credit cards | `'4532123456789012'` | `4532 1234 5678 9012` |
| `maskCreditCard` | Masked cards | `'4532123456789012'` | `•••• •••• •••• 9012` |
| `formatFileSize` | File sizes | `1048576` | `1 MB` |
| `formatDuration` | Time duration | `125000` | `2m 5s` |
| `formatOrdinal` | Ordinal numbers | `21` | `21st` |
| `formatDateRange` | Date ranges | Two dates | `Oct 23 - Oct 26, 2025` |
| `parseLocalizedNumber` | Parse input | `'1.234,56'` | `1234.56` |

## Hook Usage Pattern

```tsx
function MyComponent() {
  const {
    formatCurrency,
    formatPercentage,
    formatNumber,
    formatPhoneNumber,
    formatCompactNumber,
    // ... all formatters available
  } = useFormatters();
  
  return (
    <div>
      {formatCurrency(revenue)}
      {formatPercentage(occupancy)}
      {formatNumber(rooms)}
    </div>
  );
}
```

## Component Usage Pattern

```tsx
function MyComponent({ data }) {
  return (
    <div>
      <FormattedCurrency value={data.revenue} />
      <FormattedPercentage value={data.occupancy} />
      <FormattedNumber value={data.rooms} />
    </div>
  );
}
```

## Dashboard Example

```tsx
import { useFormatters } from '../utils/hooks/useFormatters';

function Dashboard({ stats }) {
  const { formatCurrency, formatPercentage, formatNumber } = useFormatters();
  
  return (
    <div className="grid grid-cols-3 gap-4">
      {/* Revenue */}
      <div>
        <p>Today's Revenue</p>
        <p className="text-2xl">{formatCurrency(stats.revenue)}</p>
      </div>
      
      {/* Occupancy */}
      <div>
        <p>Occupancy Rate</p>
        <p className="text-2xl">{formatPercentage(stats.occupancy, 1)}</p>
      </div>
      
      {/* Rooms */}
      <div>
        <p>Total Rooms</p>
        <p className="text-2xl">{formatNumber(stats.totalRooms)}</p>
      </div>
    </div>
  );
}
```

## Locale-Specific Examples

### Revenue: $125,750.50

| Locale | Output |
|--------|--------|
| EN (USD) | `$125,750.50` |
| FR (EUR) | `125 750,50 €` |
| ES (EUR) | `125.750,50 €` |

### Number: 1234567.89

| Locale | Output |
|--------|--------|
| EN | `1,234,567.89` |
| FR | `1 234 567,89` |
| ES | `1.234.567,89` |

### Phone: 1234567890

| Country | Output |
|---------|--------|
| US | `(123) 456-7890` |
| FR | `01 23 45 67 89` |
| ES | `912 34 56 78` |

## Advanced Options

### Currency with Options

```tsx
formatCurrency(1234.56, 'USD', {
  minimumFractionDigits: 0,  // No decimals
  maximumFractionDigits: 0,
})
// Output: "$1,235"
```

### Number with Options

```tsx
formatNumber(1234.56789, {
  minimumFractionDigits: 4,
  maximumFractionDigits: 4,
})
// Output: "1,234.5679"
```

### Percentage with Options

```tsx
formatPercentage(0.125, 2, {
  signDisplay: 'always',  // Show + for positive
})
// Output: "+12.50%"
```

## Input Parsing

```tsx
const { parseLocalizedNumber } = useFormatters();

// User in Spanish locale enters: "1.234,56"
const value = parseLocalizedNumber("1.234,56");
// Returns: 1234.56

// User in English locale enters: "1,234.56"
const value = parseLocalizedNumber("1,234.56");
// Returns: 1234.56
```

## Common Mistakes

### ❌ Don't Do This

```tsx
// Hardcoded formatting
<p>${revenue.toFixed(2)}</p>
<p>{(occupancy * 100).toFixed(1)}%</p>
<p>{rooms.toLocaleString()}</p>
```

### ✅ Do This Instead

```tsx
<p><FormattedCurrency value={revenue} /></p>
<p><FormattedPercentage value={occupancy} decimals={1} /></p>
<p><FormattedNumber value={rooms} /></p>
```

### ❌ Using Direct Import in Components

```tsx
// Won't update when language changes
import { formatCurrency } from '../utils/formatters';

function MyComponent() {
  return <p>{formatCurrency(123)}</p>;  // ❌ Static
}
```

### ✅ Use Hooks Instead

```tsx
// Updates when language changes
import { useFormatters } from '../utils/hooks/useFormatters';

function MyComponent() {
  const { formatCurrency } = useFormatters();
  return <p>{formatCurrency(123)}</p>;  // ✅ Reactive
}
```

## Quick Lookup

Need to format...

- **Money?** → `formatCurrency(value)` or `<FormattedCurrency value={value} />`
- **Percentage?** → `formatPercentage(value, decimals)` or `<FormattedPercentage value={value} />`
- **Number?** → `formatNumber(value)` or `<FormattedNumber value={value} />`
- **Phone?** → `formatPhoneNumber(value, country)` or `<FormattedPhone value={value} />`
- **Large number?** → `formatCompactNumber(value)` or `<FormattedCompact value={value} />`
- **Credit card?** → `formatCreditCard(value)` or `maskCreditCard(value)`
- **File size?** → `formatFileSize(bytes)`
- **Duration?** → `formatDuration(milliseconds)`
- **Date range?** → `formatDateRange(start, end)` or `<FormattedDateRange ... />`
- **Ordinal?** → `formatOrdinal(number)` (1st, 2nd, 3rd)

## Testing

```tsx
// Test component
<NumberFormattingExample />

// Or create your own test
import { useFormatters } from '../utils/hooks/useFormatters';

function Test() {
  const { formatCurrency, locale, currency } = useFormatters();
  
  return (
    <div>
      <p>Locale: {locale}</p>
      <p>Currency: {currency}</p>
      <p>Example: {formatCurrency(1234.56)}</p>
    </div>
  );
}
```

## Cheatsheet

```tsx
// Setup
const {
  formatCurrency,      // Money → $1,234.56
  formatPercentage,    // Decimal → 84.7%
  formatNumber,        // Number → 1,234.56
  formatPhoneNumber,   // Phone → (123) 456-7890
  formatCompactNumber, // Large → 1.2M
  formatCreditCard,    // Card → 4532 1234 5678 9012
  maskCreditCard,      // Card → •••• •••• •••• 9012
  formatFileSize,      // Bytes → 1.2 MB
  formatDuration,      // Ms → 2h 5m
  formatOrdinal,       // Number → 1st, 2nd, 3rd
  formatDateRange,     // Dates → Oct 23 - Oct 26
  parseLocalizedNumber,// Parse → 1234.56
  locale,              // Current locale
  currency,            // Current currency
} = useFormatters();
```

---

**See Also:**
- [Full Guide](./NUMBER-FORMATTING-GUIDE.md)
- [Example Component](/components/examples/NumberFormattingExample.tsx)
- [Utilities](/utils/formatters.ts)
