# Number Formatting Guide

## Overview

Aiyra PMS includes comprehensive locale-aware number formatting that automatically adapts to the selected i18n language. All formatting uses the native **Intl API** for maximum compatibility and performance.

## Features

✅ **Currency Formatting** - Automatic currency symbols and decimal separators  
✅ **Percentage Formatting** - Locale-aware percentage display  
✅ **Number Formatting** - Thousands separators based on locale  
✅ **Phone Number Formatting** - Country-specific phone formats  
✅ **Compact Notation** - K, M, B for large numbers  
✅ **Credit Card Formatting** - Groups of 4 digits with masking  
✅ **Date Range Formatting** - Locale-aware date ranges  
✅ **File Size Formatting** - Bytes to KB/MB/GB conversion  
✅ **Duration Formatting** - Milliseconds to human-readable time  
✅ **Ordinal Numbers** - 1st, 2nd, 3rd based on locale  
✅ **Automatic Language Sync** - Updates when i18n language changes

## Quick Start

### Option 1: Using Hooks (Recommended)

```tsx
import { useFormatters } from '../utils/hooks/useFormatters';

function MyComponent() {
  const { formatCurrency, formatPercentage } = useFormatters();
  
  return (
    <div>
      <p>{formatCurrency(125750.50)}</p>
      <p>{formatPercentage(0.847)}</p>
    </div>
  );
}
```

### Option 2: Using Components

```tsx
import { FormattedCurrency, FormattedPercentage } from '../components/FormattedNumber';

function MyComponent() {
  return (
    <div>
      <FormattedCurrency value={125750.50} />
      <FormattedPercentage value={0.847} decimals={1} />
    </div>
  );
}
```

### Option 3: Direct Import (Static)

```tsx
import { formatCurrency, formatPercentage } from '../utils/formatters';

// Note: Won't auto-update when language changes
const formatted = formatCurrency(125750.50);
```

## Language-Specific Formatting

### English (en-US)
- **Currency:** $125,750.50
- **Number:** 1,234,567.89
- **Percentage:** 84.7%
- **Phone:** (123) 456-7890

### French (fr-FR)
- **Currency:** 125 750,50 €
- **Number:** 1 234 567,89
- **Percentage:** 84,7 %
- **Phone:** 01 23 45 67 89

### Spanish (es-ES)
- **Currency:** 125.750,50 €
- **Number:** 1.234.567,89
- **Percentage:** 84,7 %
- **Phone:** 912 34 56 78

## Complete API Reference

### Currency Formatting

```tsx
// Hook
const { formatCurrency } = useFormatters();

formatCurrency(125750.50)
// en: "$125,750.50"
// fr: "125 750,50 €"
// es: "125.750,50 €"

formatCurrency(125750.50, 'EUR')
// en: "€125,750.50"
// fr: "125 750,50 €"
// es: "125.750,50 €"

formatCurrency(125750.50, 'GBP')
// en: "£125,750.50"
// fr: "125 750,50 £GB"
// es: "125.750,50 GBP"

// Component
<FormattedCurrency value={125750.50} />
<FormattedCurrency value={125750.50} currency="EUR" />
<FormattedCurrency value={125750.50} currency="GBP" />
```

### Percentage Formatting

```tsx
// Hook
const { formatPercentage } = useFormatters();

formatPercentage(0.847)
// "84.7%" (all locales, 1 decimal default)

formatPercentage(0.847, 0)
// "85%" (no decimals)

formatPercentage(0.847, 2)
// "84.70%" (2 decimals)

// Component
<FormattedPercentage value={0.847} />
<FormattedPercentage value={0.847} decimals={0} />
<FormattedPercentage value={0.847} decimals={2} />
```

### Number Formatting

```tsx
// Hook
const { formatNumber } = useFormatters();

formatNumber(1234567.89)
// en: "1,234,567.89"
// fr: "1 234 567,89"
// es: "1.234.567,89"

formatNumber(1234567.89, { maximumFractionDigits: 0 })
// en: "1,234,568"
// fr: "1 234 568"
// es: "1.234.568"

// Component
<FormattedNumber value={1234567.89} />
<FormattedNumber value={1234567.89} options={{ maximumFractionDigits: 0 }} />
```

### Phone Number Formatting

```tsx
// Hook
const { formatPhoneNumber } = useFormatters();

formatPhoneNumber('1234567890', 'US')
// "(123) 456-7890"

formatPhoneNumber('0123456789', 'FR')
// "01 23 45 67 89"

formatPhoneNumber('912345678', 'ES')
// "912 34 56 78"

// Component
<FormattedPhone value="1234567890" countryCode="US" />
<FormattedPhone value="0123456789" countryCode="FR" />
```

### Compact Number Notation

```tsx
// Hook
const { formatCompactNumber } = useFormatters();

formatCompactNumber(1500)
// en: "1.5K"
// fr: "1,5 k"
// es: "1,5 mil"

formatCompactNumber(1250000)
// en: "1.3M"
// fr: "1,3 M"
// es: "1,3 M"

formatCompactNumber(2500000000)
// en: "2.5B"
// fr: "2,5 Md"
// es: "2500 M"

// Component
<FormattedCompact value={1250000} />
```

### Credit Card Formatting

```tsx
const { formatCreditCard, maskCreditCard } = useFormatters();

formatCreditCard('4532123456789012')
// "4532 1234 5678 9012"

maskCreditCard('4532123456789012')
// "•••• •••• •••• 9012"
```

### Date Range Formatting

```tsx
// Hook
const { formatDateRange } = useFormatters();

formatDateRange(new Date('2025-10-23'), new Date('2025-10-26'))
// en: "Oct 23, 2025 - Oct 26, 2025"
// fr: "23 oct. 2025 - 26 oct. 2025"
// es: "23 oct 2025 - 26 oct 2025"

// Component
<FormattedDateRange
  startDate={new Date('2025-10-23')}
  endDate={new Date('2025-10-26')}
/>
```

### File Size Formatting

```tsx
const { formatFileSize } = useFormatters();

formatFileSize(1024)          // "1 KB"
formatFileSize(1048576)       // "1 MB"
formatFileSize(1073741824)    // "1 GB"
formatFileSize(1073741824, 1) // "1.0 GB"
```

### Duration Formatting

```tsx
const { formatDuration } = useFormatters();

formatDuration(5000)      // "5s"
formatDuration(125000)    // "2m 5s"
formatDuration(7205000)   // "2h 0m"
formatDuration(90000000)  // "1d 1h"
```

### Ordinal Numbers

```tsx
const { formatOrdinal } = useFormatters();

formatOrdinal(1)  
// en: "1st"
// fr: "1er"
// es: "1º"

formatOrdinal(2)
// en: "2nd"
// fr: "2e"
// es: "2º"

formatOrdinal(3)
// en: "3rd"
// fr: "3e"
// es: "3º"

formatOrdinal(21)
// en: "21st"
// fr: "21e"
// es: "21º"
```

### Parse Localized Numbers

```tsx
const { parseLocalizedNumber } = useFormatters();

// User enters "1.234,56" in Spanish locale
parseLocalizedNumber("1.234,56")  // 1234.56

// User enters "1,234.56" in English locale
parseLocalizedNumber("1,234.56")  // 1234.56
```

## Real-World Examples

### Dashboard Statistics

```tsx
import { useFormatters } from '../utils/hooks/useFormatters';

function DashboardStats({ stats }) {
  const { formatCurrency, formatPercentage, formatNumber } = useFormatters();
  
  return (
    <div className="grid grid-cols-3 gap-4">
      <StatCard
        label="Today's Revenue"
        value={formatCurrency(stats.revenue)}
      />
      <StatCard
        label="Occupancy Rate"
        value={formatPercentage(stats.occupancy, 1)}
      />
      <StatCard
        label="Total Rooms"
        value={formatNumber(stats.totalRooms)}
      />
    </div>
  );
}
```

### Reservation Details

```tsx
import { FormattedCurrency, FormattedDateRange } from '../components/FormattedNumber';

function ReservationCard({ reservation }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Reservation #{reservation.id}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div>
            <span>Total Amount: </span>
            <FormattedCurrency value={reservation.totalAmount} />
          </div>
          <div>
            <span>Dates: </span>
            <FormattedDateRange
              startDate={reservation.checkIn}
              endDate={reservation.checkOut}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
```

### Contact Information

```tsx
import { FormattedPhone } from '../components/FormattedNumber';

function GuestProfile({ guest }) {
  return (
    <div>
      <p>Name: {guest.name}</p>
      <p>Phone: <FormattedPhone value={guest.phone} /></p>
      <p>Email: {guest.email}</p>
    </div>
  );
}
```

### Financial Reports

```tsx
function FinancialReport({ data }) {
  const { formatCurrency, formatCompactNumber } = useFormatters();
  
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Period</TableHead>
          <TableHead>Revenue</TableHead>
          <TableHead>Compact</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((row) => (
          <TableRow key={row.period}>
            <TableCell>{row.period}</TableCell>
            <TableCell>{formatCurrency(row.revenue)}</TableCell>
            <TableCell>{formatCompactNumber(row.revenue)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
```

## Custom Formatting Options

All formatters accept Intl.NumberFormat options:

```tsx
formatNumber(1234.5, {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  useGrouping: true,
})

formatCurrency(1234.5, 'USD', {
  currencyDisplay: 'narrowSymbol', // $ instead of USD
  signDisplay: 'always',           // Always show + or -
})

formatPercentage(0.125, 2, {
  signDisplay: 'exceptZero',       // Show + for positive
})
```

## Integration with Form Inputs

### Controlled Input with Formatting

```tsx
import { useState } from 'react';
import { useFormatters } from '../utils/hooks/useFormatters';

function PriceInput() {
  const [value, setValue] = useState('');
  const { formatCurrency, parseLocalizedNumber } = useFormatters();
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    setValue(rawValue);
  };
  
  const handleBlur = () => {
    const numValue = parseLocalizedNumber(value);
    if (!isNaN(numValue)) {
      setValue(formatCurrency(numValue));
    }
  };
  
  return (
    <Input
      value={value}
      onChange={handleChange}
      onBlur={handleBlur}
      placeholder="Enter amount"
    />
  );
}
```

## TypeScript Support

```tsx
import type { Intl } from '../utils/formatters';

interface FormattingOptions {
  value: number | string | null | undefined;
  options?: Intl.NumberFormatOptions;
}

const formatWithOptions = ({ value, options }: FormattingOptions) => {
  return formatNumber(value, options);
};
```

## Performance Considerations

### Memoization

```tsx
import { useMemo } from 'react';

function ExpensiveComponent({ data }) {
  const { formatCurrency } = useFormatters();
  
  // Memoize formatted values for large lists
  const formattedData = useMemo(
    () => data.map(item => ({
      ...item,
      formattedPrice: formatCurrency(item.price)
    })),
    [data, formatCurrency]
  );
  
  return (
    <div>
      {formattedData.map(item => (
        <div key={item.id}>{item.formattedPrice}</div>
      ))}
    </div>
  );
}
```

### Intl Caching

The Intl.NumberFormat instances are automatically cached by the browser, so repeated calls with the same options are very fast.

## Testing

### Test Different Locales

```tsx
import { formatCurrency } from '../utils/formatters';
import i18n from '../utils/i18n';

describe('Currency Formatting', () => {
  it('formats USD correctly in English', () => {
    i18n.changeLanguage('en');
    expect(formatCurrency(1234.56, 'USD')).toBe('$1,234.56');
  });
  
  it('formats EUR correctly in French', () => {
    i18n.changeLanguage('fr');
    expect(formatCurrency(1234.56, 'EUR')).toContain('1 234,56');
  });
});
```

## Common Patterns

### Dashboard Stat Card

```tsx
function StatCard({ label, value, type = 'number' }) {
  const { formatCurrency, formatPercentage, formatNumber } = useFormatters();
  
  const formatted = useMemo(() => {
    switch (type) {
      case 'currency':
        return formatCurrency(value);
      case 'percentage':
        return formatPercentage(value, 1);
      default:
        return formatNumber(value);
    }
  }, [value, type, formatCurrency, formatPercentage, formatNumber]);
  
  return (
    <div className="stat-card">
      <p className="label">{label}</p>
      <p className="value">{formatted}</p>
    </div>
  );
}

// Usage
<StatCard label="Revenue" value={125750.50} type="currency" />
<StatCard label="Occupancy" value={0.847} type="percentage" />
<StatCard label="Rooms" value={1234} type="number" />
```

### Table Column Formatter

```tsx
const columns = [
  {
    id: 'revenue',
    header: 'Revenue',
    cell: ({ row }) => <FormattedCurrency value={row.revenue} />,
  },
  {
    id: 'occupancy',
    header: 'Occupancy',
    cell: ({ row }) => <FormattedPercentage value={row.occupancy} />,
  },
];
```

## Migration Guide

### From Hardcoded Formatting

```tsx
// ❌ Before
<p>${revenue.toFixed(2)}</p>

// ✅ After
<p><FormattedCurrency value={revenue} /></p>
```

```tsx
// ❌ Before
<p>{(occupancy * 100).toFixed(1)}%</p>

// ✅ After
<p><FormattedPercentage value={occupancy} decimals={1} /></p>
```

```tsx
// ❌ Before
<p>{rooms.toLocaleString()}</p>

// ✅ After
<p><FormattedNumber value={rooms} /></p>
```

## Browser Support

Uses native **Intl API** which is supported in:
- ✅ Chrome 24+
- ✅ Firefox 29+
- ✅ Safari 10+
- ✅ Edge 12+
- ✅ All modern mobile browsers

## Resources

- [Intl.NumberFormat - MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)
- [Example Component](/components/examples/NumberFormattingExample.tsx)
- [Formatter Utilities](/utils/formatters.ts)
- [React Hooks](/utils/hooks/useFormatters.ts)

## Next Steps

1. ✅ Use `useFormatters` hook in components
2. ✅ Replace hardcoded number formatting
3. ✅ Test with different languages
4. ⏳ Add custom currency configuration per property
5. ⏳ Implement input masking for forms

---

**Status:** ✅ Complete and Production-Ready  
**Last Updated:** October 23, 2025
