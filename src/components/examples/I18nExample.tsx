import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Label } from '../ui/label';
import { Input } from '../ui/input';

/**
 * Example component demonstrating i18n usage patterns
 * This component shows various translation scenarios including:
 * - Basic translations
 * - Interpolation with variables
 * - Dynamic content translation
 * - Language-aware formatting
 */
export default function I18nExample() {
  const { t, i18n } = useTranslation();
  const [minLength] = useState(5);
  const [userName] = useState('John Doe');

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl" style={{ color: 'var(--foreground)' }}>
          {t('app.name')} - i18n Demo
        </h1>
        <p style={{ color: 'var(--muted-foreground)' }}>
          {t('app.tagline')}
        </p>
        <Badge style={{ backgroundColor: 'var(--gold-primary)' }}>
          Current Language: {i18n.language.toUpperCase()}
        </Badge>
      </div>

      {/* Example 1: Basic Translations */}
      <Card>
        <CardHeader>
          <CardTitle>Example 1: Basic Translations</CardTitle>
          <CardDescription>Simple key-value translations</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Common Buttons</Label>
              <div className="flex gap-2 mt-2">
                <Button size="sm">{t('common.save')}</Button>
                <Button size="sm" variant="outline">{t('common.cancel')}</Button>
                <Button size="sm" variant="destructive">{t('common.delete')}</Button>
              </div>
            </div>
            <div>
              <Label>Status Messages</Label>
              <div className="space-y-1 mt-2">
                <p className="text-sm">{t('common.loading')}</p>
                <p className="text-sm text-green-600">{t('common.success')}</p>
                <p className="text-sm text-red-600">{t('common.error')}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Example 2: Interpolation */}
      <Card>
        <CardHeader>
          <CardTitle>Example 2: Translation with Variables</CardTitle>
          <CardDescription>Using interpolation for dynamic content</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Form Validation Messages</Label>
            <div className="space-y-2 mt-2">
              <p className="text-sm" style={{ color: 'var(--foreground)' }}>
                {t('form.validation.required')}
              </p>
              <p className="text-sm" style={{ color: 'var(--foreground)' }}>
                {t('form.validation.minLength', { min: minLength })}
              </p>
              <p className="text-sm" style={{ color: 'var(--foreground)' }}>
                {t('form.validation.maxLength', { max: 100 })}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Example 3: Navigation */}
      <Card>
        <CardHeader>
          <CardTitle>Example 3: Navigation Items</CardTitle>
          <CardDescription>Module names translation</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-2">
            <Badge variant="outline">{t('navigation.dashboard')}</Badge>
            <Badge variant="outline">{t('navigation.frontDesk')}</Badge>
            <Badge variant="outline">{t('navigation.rates')}</Badge>
            <Badge variant="outline">{t('navigation.reservations')}</Badge>
            <Badge variant="outline">{t('navigation.housekeeping')}</Badge>
            <Badge variant="outline">{t('navigation.reports')}</Badge>
            <Badge variant="outline">{t('navigation.inventory')}</Badge>
            <Badge variant="outline">{t('navigation.administration')}</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Example 4: Dashboard Stats */}
      <Card>
        <CardHeader>
          <CardTitle>Example 4: Dashboard Statistics</CardTitle>
          <CardDescription>Real-world usage in dashboard</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--surface-secondary)' }}>
              <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                {t('dashboard.occupancyRate')}
              </p>
              <p className="text-2xl mt-1" style={{ color: 'var(--gold-primary)' }}>85%</p>
            </div>
            <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--surface-secondary)' }}>
              <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                {t('dashboard.totalRooms')}
              </p>
              <p className="text-2xl mt-1" style={{ color: 'var(--gold-primary)' }}>120</p>
            </div>
            <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--surface-secondary)' }}>
              <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                {t('dashboard.checkIns')}
              </p>
              <p className="text-2xl mt-1" style={{ color: 'var(--gold-primary)' }}>12</p>
            </div>
            <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--surface-secondary)' }}>
              <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                {t('dashboard.checkOuts')}
              </p>
              <p className="text-2xl mt-1" style={{ color: 'var(--gold-primary)' }}>8</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Example 5: Form Fields */}
      <Card>
        <CardHeader>
          <CardTitle>Example 5: Form Example</CardTitle>
          <CardDescription>Guest information form with translations</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>{t('form.firstName')}</Label>
                <Input placeholder={t('form.firstName')} />
              </div>
              <div>
                <Label>{t('form.lastName')}</Label>
                <Input placeholder={t('form.lastName')} />
              </div>
            </div>
            <div>
              <Label>{t('form.email')}</Label>
              <Input type="email" placeholder={t('form.email')} />
            </div>
            <div>
              <Label>{t('form.phone')}</Label>
              <Input type="tel" placeholder={t('form.phone')} />
            </div>
            <div className="flex gap-2">
              <Button type="submit">{t('common.submit')}</Button>
              <Button type="button" variant="outline">{t('common.reset')}</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Example 6: Room Types */}
      <Card>
        <CardHeader>
          <CardTitle>Example 6: Enum Translations</CardTitle>
          <CardDescription>Room types and payment methods</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <Label>{t('frontDesk.roomType')}</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                <Badge>{t('roomTypes.standard')}</Badge>
                <Badge>{t('roomTypes.deluxe')}</Badge>
                <Badge>{t('roomTypes.suite')}</Badge>
                <Badge>{t('roomTypes.presidentialSuite')}</Badge>
              </div>
            </div>
            <div>
              <Label>{t('frontDesk.paymentMethod')}</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                <Badge variant="outline">{t('paymentMethods.cash')}</Badge>
                <Badge variant="outline">{t('paymentMethods.creditCard')}</Badge>
                <Badge variant="outline">{t('paymentMethods.debitCard')}</Badge>
                <Badge variant="outline">{t('paymentMethods.bankTransfer')}</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Example 7: Date Formatting */}
      <Card>
        <CardHeader>
          <CardTitle>Example 7: Language-Aware Date Formatting</CardTitle>
          <CardDescription>Dates formatted based on current language</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <p style={{ color: 'var(--foreground)' }}>
              <strong>Short Format:</strong>{' '}
              {new Date().toLocaleDateString(i18n.language)}
            </p>
            <p style={{ color: 'var(--foreground)' }}>
              <strong>Long Format:</strong>{' '}
              {new Date().toLocaleDateString(i18n.language, {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
            <p style={{ color: 'var(--foreground)' }}>
              <strong>Time:</strong>{' '}
              {new Date().toLocaleTimeString(i18n.language)}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Example 8: Success Messages */}
      <Card>
        <CardHeader>
          <CardTitle>Example 8: Success Messages</CardTitle>
          <CardDescription>Confirmation messages for various actions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="p-3 rounded-lg bg-green-50 border border-green-200">
              <p className="text-sm text-green-800">
                ✓ {t('frontDesk.checkInSuccess')}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-green-50 border border-green-200">
              <p className="text-sm text-green-800">
                ✓ {t('reservations.reservationCreated')}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-green-50 border border-green-200">
              <p className="text-sm text-green-800">
                ✓ {t('rates.rateCreated')}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Language Switching Demo */}
      <Card>
        <CardHeader>
          <CardTitle>Try Switching Languages</CardTitle>
          <CardDescription>
            Use the language switcher in the header to see all content update automatically
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Button 
              onClick={() => i18n.changeLanguage('en')}
              variant={i18n.language === 'en' ? 'default' : 'outline'}
            >
              🇺🇸 English
            </Button>
            <Button 
              onClick={() => i18n.changeLanguage('fr')}
              variant={i18n.language === 'fr' ? 'default' : 'outline'}
            >
              🇫🇷 Français
            </Button>
            <Button 
              onClick={() => i18n.changeLanguage('es')}
              variant={i18n.language === 'es' ? 'default' : 'outline'}
            >
              🇪🇸 Español
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
