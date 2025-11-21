import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useFormatters } from '../../utils/hooks/useFormatters';
import {
  FormattedNumber,
  FormattedCurrency,
  FormattedPercentage,
  FormattedPhone,
  FormattedCompact,
  FormattedDateRange,
} from '../FormattedNumber';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';

/**
 * Example component demonstrating number formatting features
 * Shows how formatting automatically adapts to the selected i18n language
 */
export default function NumberFormattingExample() {
  const { t, i18n } = useTranslation();
  const {
    locale,
    currency,
    formatNumber,
    formatCurrency,
    formatPercentage,
    formatPhoneNumber,
    formatCompactNumber,
    formatFileSize,
    formatCreditCard,
    maskCreditCard,
    formatDuration,
    formatOrdinal,
    parseLocalizedNumber,
  } = useFormatters();

  const [customNumber, setCustomNumber] = useState('1234567.89');
  const [customPhone, setCustomPhone] = useState('1234567890');
  const [customCard, setCustomCard] = useState('4532123456789012');

  // Sample data
  const sampleRevenue = 125_750.50;
  const sampleOccupancy = 0.847;
  const sampleRooms = 1234;
  const sampleLargeNumber = 1_234_567_890;
  
  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl" style={{ color: 'var(--foreground)' }}>
          Number Formatting Demo
        </h1>
        <p style={{ color: 'var(--muted-foreground)' }}>
          All formatting automatically adapts to: <Badge>{locale}</Badge> | Currency: <Badge>{currency}</Badge>
        </p>
        <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
          Use the language switcher in the header to see formats change
        </p>
      </div>

      {/* Currency Formatting */}
      <Card>
        <CardHeader>
          <CardTitle>💰 Currency Formatting</CardTitle>
          <CardDescription>Locale-aware currency display</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label>Revenue (Component)</Label>
              <div className="p-4 rounded-lg mt-2" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                <p className="text-2xl" style={{ color: 'var(--gold-primary)' }}>
                  <FormattedCurrency value={sampleRevenue} />
                </p>
              </div>
            </div>
            <div>
              <Label>Revenue (Hook)</Label>
              <div className="p-4 rounded-lg mt-2" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                <p className="text-2xl" style={{ color: 'var(--gold-primary)' }}>
                  {formatCurrency(sampleRevenue)}
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <Label>USD</Label>
              <div className="p-3 rounded-lg mt-2" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                <FormattedCurrency value={sampleRevenue} currency="USD" />
              </div>
            </div>
            <div>
              <Label>EUR</Label>
              <div className="p-3 rounded-lg mt-2" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                <FormattedCurrency value={sampleRevenue} currency="EUR" />
              </div>
            </div>
            <div>
              <Label>GBP</Label>
              <div className="p-3 rounded-lg mt-2" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                <FormattedCurrency value={sampleRevenue} currency="GBP" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Percentage Formatting */}
      <Card>
        <CardHeader>
          <CardTitle>📊 Percentage Formatting</CardTitle>
          <CardDescription>Occupancy rates and percentages</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <Label>Occupancy Rate (0 decimals)</Label>
              <div className="p-4 rounded-lg mt-2" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                <p className="text-xl" style={{ color: 'var(--foreground)' }}>
                  <FormattedPercentage value={sampleOccupancy} decimals={0} />
                </p>
              </div>
            </div>
            <div>
              <Label>Occupancy Rate (1 decimal)</Label>
              <div className="p-4 rounded-lg mt-2" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                <p className="text-xl" style={{ color: 'var(--foreground)' }}>
                  <FormattedPercentage value={sampleOccupancy} decimals={1} />
                </p>
              </div>
            </div>
            <div>
              <Label>Occupancy Rate (2 decimals)</Label>
              <div className="p-4 rounded-lg mt-2" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                <p className="text-xl" style={{ color: 'var(--foreground)' }}>
                  <FormattedPercentage value={sampleOccupancy} decimals={2} />
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Number Formatting */}
      <Card>
        <CardHeader>
          <CardTitle>🔢 Number Formatting</CardTitle>
          <CardDescription>Thousands separators based on locale</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label>Total Rooms</Label>
              <div className="p-4 rounded-lg mt-2" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                <p className="text-xl" style={{ color: 'var(--foreground)' }}>
                  <FormattedNumber value={sampleRooms} />
                </p>
              </div>
            </div>
            <div>
              <Label>Large Number</Label>
              <div className="p-4 rounded-lg mt-2" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                <p className="text-xl" style={{ color: 'var(--foreground)' }}>
                  <FormattedNumber value={sampleLargeNumber} />
                </p>
              </div>
            </div>
          </div>

          <div>
            <Label>Custom Number Input</Label>
            <div className="flex gap-2 mt-2">
              <Input
                type="text"
                value={customNumber}
                onChange={(e) => setCustomNumber(e.target.value)}
                placeholder="Enter a number"
              />
              <div className="flex items-center px-4 rounded-lg min-w-[200px]" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                {formatNumber(customNumber)}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Compact Number Formatting */}
      <Card>
        <CardHeader>
          <CardTitle>📉 Compact Number Notation</CardTitle>
          <CardDescription>K, M, B notation for large numbers</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <Label>1,500</Label>
              <div className="p-3 rounded-lg mt-2" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                <FormattedCompact value={1500} />
              </div>
            </div>
            <div>
              <Label>1,250,000</Label>
              <div className="p-3 rounded-lg mt-2" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                <FormattedCompact value={1250000} />
              </div>
            </div>
            <div>
              <Label>2,500,000,000</Label>
              <div className="p-3 rounded-lg mt-2" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                <FormattedCompact value={2500000000} />
              </div>
            </div>
            <div>
              <Label>75,000,000,000</Label>
              <div className="p-3 rounded-lg mt-2" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                <FormattedCompact value={75000000000} />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Phone Number Formatting */}
      <Card>
        <CardHeader>
          <CardTitle>📱 Phone Number Formatting</CardTitle>
          <CardDescription>Country-specific phone formats</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <Label>US Format</Label>
              <div className="p-3 rounded-lg mt-2" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                <FormattedPhone value="1234567890" countryCode="US" />
              </div>
            </div>
            <div>
              <Label>France Format</Label>
              <div className="p-3 rounded-lg mt-2" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                {formatPhoneNumber('0123456789', 'FR')}
              </div>
            </div>
            <div>
              <Label>Spain Format</Label>
              <div className="p-3 rounded-lg mt-2" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                {formatPhoneNumber('912345678', 'ES')}
              </div>
            </div>
          </div>

          <div>
            <Label>Custom Phone Input</Label>
            <div className="flex gap-2 mt-2">
              <Input
                type="text"
                value={customPhone}
                onChange={(e) => setCustomPhone(e.target.value)}
                placeholder="Enter phone number"
              />
              <div className="flex items-center px-4 rounded-lg min-w-[200px]" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                {formatPhoneNumber(customPhone)}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Credit Card Formatting */}
      <Card>
        <CardHeader>
          <CardTitle>💳 Credit Card Formatting</CardTitle>
          <CardDescription>Credit card display and masking</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label>Full Card Number</Label>
              <div className="p-3 rounded-lg mt-2 font-mono" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                {formatCreditCard('4532123456789012')}
              </div>
            </div>
            <div>
              <Label>Masked Card Number</Label>
              <div className="p-3 rounded-lg mt-2 font-mono" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                {maskCreditCard('4532123456789012')}
              </div>
            </div>
          </div>

          <div>
            <Label>Custom Card Input</Label>
            <div className="flex gap-2 mt-2">
              <Input
                type="text"
                value={customCard}
                onChange={(e) => setCustomCard(e.target.value)}
                placeholder="Enter card number"
                maxLength={16}
              />
              <div className="flex items-center px-4 rounded-lg min-w-[200px] font-mono" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                {formatCreditCard(customCard)}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Date Range Formatting */}
      <Card>
        <CardHeader>
          <CardTitle>📅 Date Range Formatting</CardTitle>
          <CardDescription>Locale-aware date ranges</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label>Check-in to Check-out</Label>
              <div className="p-4 rounded-lg mt-2" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                <FormattedDateRange
                  startDate={new Date('2025-10-23')}
                  endDate={new Date('2025-10-26')}
                />
              </div>
            </div>
            <div>
              <Label>Month Range</Label>
              <div className="p-4 rounded-lg mt-2" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                <FormattedDateRange
                  startDate={new Date('2025-10-01')}
                  endDate={new Date('2025-10-31')}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Utility Formats */}
      <Card>
        <CardHeader>
          <CardTitle>🛠️ Utility Formatters</CardTitle>
          <CardDescription>File sizes, durations, and ordinals</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <Label>File Size</Label>
              <div className="p-3 rounded-lg mt-2" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                <div>{formatFileSize(1024)}</div>
                <div>{formatFileSize(1_048_576)}</div>
                <div>{formatFileSize(1_073_741_824)}</div>
              </div>
            </div>
            <div>
              <Label>Duration</Label>
              <div className="p-3 rounded-lg mt-2" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                <div>{formatDuration(5000)}</div>
                <div>{formatDuration(125000)}</div>
                <div>{formatDuration(7205000)}</div>
              </div>
            </div>
            <div>
              <Label>Ordinals</Label>
              <div className="p-3 rounded-lg mt-2" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                <div>{formatOrdinal(1)} Floor</div>
                <div>{formatOrdinal(2)} Floor</div>
                <div>{formatOrdinal(3)} Floor</div>
                <div>{formatOrdinal(21)} Floor</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Real-world Dashboard Example */}
      <Card>
        <CardHeader>
          <CardTitle>🏨 Real-world Dashboard Example</CardTitle>
          <CardDescription>How formatting is used in the actual PMS</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--surface-secondary)' }}>
              <p className="text-sm mb-1" style={{ color: 'var(--muted-foreground)' }}>
                {t('dashboard.todayRevenue')}
              </p>
              <p className="text-2xl" style={{ color: 'var(--gold-primary)' }}>
                <FormattedCurrency value={sampleRevenue} />
              </p>
              <p className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>
                +12.5% from yesterday
              </p>
            </div>
            
            <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--surface-secondary)' }}>
              <p className="text-sm mb-1" style={{ color: 'var(--muted-foreground)' }}>
                {t('dashboard.occupancyRate')}
              </p>
              <p className="text-2xl" style={{ color: 'var(--gold-primary)' }}>
                <FormattedPercentage value={sampleOccupancy} decimals={1} />
              </p>
              <p className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>
                <FormattedNumber value={102} /> rooms occupied
              </p>
            </div>
            
            <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--surface-secondary)' }}>
              <p className="text-sm mb-1" style={{ color: 'var(--muted-foreground)' }}>
                {t('dashboard.totalRooms')}
              </p>
              <p className="text-2xl" style={{ color: 'var(--gold-primary)' }}>
                <FormattedNumber value={sampleRooms} />
              </p>
              <p className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>
                Across 12 floors
              </p>
            </div>
            
            <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--surface-secondary)' }}>
              <p className="text-sm mb-1" style={{ color: 'var(--muted-foreground)' }}>
                Total Bookings
              </p>
              <p className="text-2xl" style={{ color: 'var(--gold-primary)' }}>
                <FormattedCompact value={sampleLargeNumber} />
              </p>
              <p className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>
                All time
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Test Language Switching */}
      <Card>
        <CardHeader>
          <CardTitle>🌍 Test Language Switching</CardTitle>
          <CardDescription>
            Click buttons below or use the header language switcher to see all formats update
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 flex-wrap">
            <Button
              onClick={() => i18n.changeLanguage('en')}
              variant={i18n.language === 'en' ? 'default' : 'outline'}
            >
              🇺🇸 English (USD, commas)
            </Button>
            <Button
              onClick={() => i18n.changeLanguage('fr')}
              variant={i18n.language === 'fr' ? 'default' : 'outline'}
            >
              🇫🇷 Français (EUR, spaces)
            </Button>
            <Button
              onClick={() => i18n.changeLanguage('es')}
              variant={i18n.language === 'es' ? 'default' : 'outline'}
            >
              🇪🇸 Español (EUR, dots)
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
