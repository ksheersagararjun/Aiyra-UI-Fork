/**
 * Theme Example Component
 * Demonstrates dark/light mode theming capabilities
 */

import React from 'react';
import { useTheme } from '../../utils/ThemeContext';
import { ThemeToggle, SimpleThemeToggle, HeaderThemeToggle } from '../ThemeToggle';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Sun, Moon, Monitor, CheckCircle, AlertCircle, Info } from 'lucide-react';

export default function ThemeExample() {
  const { theme, resolvedTheme, setTheme } = useTheme();

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl" style={{ color: 'var(--foreground)' }}>
          Dark / Light Mode Theme System
        </h1>
        <p style={{ color: 'var(--muted-foreground)' }}>
          Current Mode: <Badge>{theme}</Badge> | Resolved: <Badge>{resolvedTheme}</Badge>
        </p>
        
        {/* Quick Theme Switch Buttons */}
        <div className="flex justify-center gap-4">
          <Button
            onClick={() => setTheme('light')}
            variant={theme === 'light' ? 'default' : 'outline'}
          >
            <Sun className="mr-2 h-4 w-4" />
            Light
          </Button>
          <Button
            onClick={() => setTheme('dark')}
            variant={theme === 'dark' ? 'default' : 'outline'}
          >
            <Moon className="mr-2 h-4 w-4" />
            Dark
          </Button>
          <Button
            onClick={() => setTheme('system')}
            variant={theme === 'system' ? 'default' : 'outline'}
          >
            <Monitor className="mr-2 h-4 w-4" />
            System
          </Button>
        </div>
      </div>

      {/* Theme Toggle Components */}
      <Card>
        <CardHeader>
          <CardTitle>🎨 Theme Toggle Components</CardTitle>
          <CardDescription>Different toggle button variants</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Dropdown Toggle */}
            <div className="text-center space-y-2">
              <Label>Dropdown Toggle</Label>
              <div className="flex justify-center">
                <ThemeToggle size="lg" />
              </div>
              <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                Full control with system option
              </p>
            </div>

            {/* Simple Toggle */}
            <div className="text-center space-y-2">
              <Label>Simple Toggle</Label>
              <div className="flex justify-center">
                <SimpleThemeToggle size="lg" />
              </div>
              <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                Quick light/dark switch
              </p>
            </div>

            {/* Header Toggle */}
            <div className="text-center space-y-2">
              <Label>Header Toggle</Label>
              <div className="flex justify-center">
                <HeaderThemeToggle />
              </div>
              <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                Styled for navigation bar
              </p>
            </div>
          </div>

          {/* With Labels */}
          <div className="border-t pt-6" style={{ borderColor: 'var(--border)' }}>
            <Label className="mb-2">With Labels</Label>
            <div className="flex gap-4 justify-center">
              <ThemeToggle size="md" showLabel />
              <SimpleThemeToggle size="md" showLabel />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Color System Demo */}
      <Card>
        <CardHeader>
          <CardTitle>🎨 Luxury Color System</CardTitle>
          <CardDescription>Navy, Cream & Royal Gold in both themes</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Primary Colors */}
          <div>
            <Label className="mb-3">Primary Colors</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div
                className="p-4 rounded-lg text-center"
                style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
              >
                <p className="text-sm">Primary</p>
              </div>
              <div
                className="p-4 rounded-lg text-center"
                style={{ backgroundColor: 'var(--secondary)', color: 'var(--secondary-foreground)' }}
              >
                <p className="text-sm">Secondary</p>
              </div>
              <div
                className="p-4 rounded-lg text-center"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}
              >
                <p className="text-sm">Accent</p>
              </div>
              <div
                className="p-4 rounded-lg text-center"
                style={{ backgroundColor: 'var(--aiyra-blue)', color: '#ffffff' }}
              >
                <p className="text-sm">Aiyra Blue</p>
              </div>
            </div>
          </div>

          {/* Surface Levels */}
          <div>
            <Label className="mb-3">Surface Levels (Depth)</Label>
            <div className="grid grid-cols-3 gap-3">
              <div
                className="p-4 rounded-lg text-center border"
                style={{
                  backgroundColor: 'var(--surface-primary)',
                  borderColor: 'var(--border)',
                  color: 'var(--foreground)',
                }}
              >
                <p className="text-sm">Primary</p>
              </div>
              <div
                className="p-4 rounded-lg text-center border"
                style={{
                  backgroundColor: 'var(--surface-secondary)',
                  borderColor: 'var(--border)',
                  color: 'var(--foreground)',
                }}
              >
                <p className="text-sm">Secondary</p>
              </div>
              <div
                className="p-4 rounded-lg text-center border"
                style={{
                  backgroundColor: 'var(--surface-tertiary)',
                  borderColor: 'var(--border)',
                  color: 'var(--foreground)',
                }}
              >
                <p className="text-sm">Tertiary</p>
              </div>
            </div>
          </div>

          {/* Royal Gold Variations */}
          <div>
            <Label className="mb-3">Royal Gold Variations</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div
                className="p-4 rounded-lg text-center"
                style={{ backgroundColor: 'var(--gold-dark)', color: 'var(--foreground)' }}
              >
                <p className="text-sm">Dark Gold</p>
              </div>
              <div
                className="p-4 rounded-lg text-center"
                style={{ backgroundColor: 'var(--gold-primary)', color: 'var(--foreground)' }}
              >
                <p className="text-sm">Gold</p>
              </div>
              <div
                className="p-4 rounded-lg text-center"
                style={{ backgroundColor: 'var(--gold-light)', color: 'var(--foreground)' }}
              >
                <p className="text-sm">Light Gold</p>
              </div>
              <div
                className="p-4 rounded-lg text-center"
                style={{ backgroundColor: 'var(--gold-shine)', color: 'var(--foreground)' }}
              >
                <p className="text-sm">Gold Shine</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Status Colors */}
      <Card>
        <CardHeader>
          <CardTitle>✅ Status Colors</CardTitle>
          <CardDescription>Success, warning, error, and info states</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <Alert style={{ backgroundColor: 'var(--success-light)', borderColor: 'var(--success)' }}>
              <CheckCircle className="h-4 w-4" style={{ color: 'var(--success)' }} />
              <AlertTitle style={{ color: 'var(--success-foreground)' }}>Success</AlertTitle>
              <AlertDescription style={{ color: 'var(--success-foreground)' }}>
                Your reservation has been confirmed successfully.
              </AlertDescription>
            </Alert>

            <Alert style={{ backgroundColor: 'var(--warning-light)', borderColor: 'var(--warning)' }}>
              <AlertCircle className="h-4 w-4" style={{ color: 'var(--warning)' }} />
              <AlertTitle style={{ color: 'var(--warning-foreground)' }}>Warning</AlertTitle>
              <AlertDescription style={{ color: 'var(--warning-foreground)' }}>
                Please verify guest identification before check-in.
              </AlertDescription>
            </Alert>

            <Alert style={{ backgroundColor: 'var(--error-light)', borderColor: 'var(--error)' }}>
              <AlertCircle className="h-4 w-4" style={{ color: 'var(--error)' }} />
              <AlertTitle style={{ color: 'var(--error-foreground)' }}>Error</AlertTitle>
              <AlertDescription style={{ color: 'var(--error-foreground)' }}>
                Unable to process payment. Please try again.
              </AlertDescription>
            </Alert>

            <Alert style={{ backgroundColor: 'var(--info-light)', borderColor: 'var(--info)' }}>
              <Info className="h-4 w-4" style={{ color: 'var(--info)' }} />
              <AlertTitle style={{ color: 'var(--info-foreground)' }}>Information</AlertTitle>
              <AlertDescription style={{ color: 'var(--info-foreground)' }}>
                Check-out time is 11:00 AM. Late checkout available on request.
              </AlertDescription>
            </Alert>
          </div>
        </CardContent>
      </Card>

      {/* UI Components */}
      <Card>
        <CardHeader>
          <CardTitle>🧩 UI Components</CardTitle>
          <CardDescription>Common components in current theme</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Buttons */}
          <div>
            <Label className="mb-3">Buttons</Label>
            <div className="flex flex-wrap gap-2">
              <Button variant="default">Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
            </div>
          </div>

          {/* Form Inputs */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Guest Name</Label>
              <Input id="name" placeholder="Enter guest name" className="mt-1" />
            </div>
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" placeholder="guest@example.com" className="mt-1" />
            </div>
          </div>

          {/* Tabs */}
          <div>
            <Label className="mb-3">Tabs</Label>
            <Tabs defaultValue="overview">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="reservations">Reservations</TabsTrigger>
                <TabsTrigger value="guests">Guests</TabsTrigger>
              </TabsList>
              <TabsContent value="overview" className="mt-4">
                <p style={{ color: 'var(--foreground)' }}>
                  Overview content with theme-aware colors
                </p>
              </TabsContent>
            </Tabs>
          </div>

          {/* Badges */}
          <div>
            <Label className="mb-3">Badges</Label>
            <div className="flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Destructive</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Dashboard Example */}
      <Card>
        <CardHeader>
          <CardTitle>📊 Dashboard Example</CardTitle>
          <CardDescription>How theme looks in a real dashboard</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div
              className="p-4 rounded-lg border"
              style={{
                backgroundColor: 'var(--surface-secondary)',
                borderColor: 'var(--border)',
              }}
            >
              <p className="text-sm mb-1" style={{ color: 'var(--muted-foreground)' }}>
                Total Revenue
              </p>
              <p className="text-2xl mb-1" style={{ color: 'var(--gold-primary)' }}>
                $125,750
              </p>
              <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                +12.5% from last month
              </p>
            </div>

            <div
              className="p-4 rounded-lg border"
              style={{
                backgroundColor: 'var(--surface-secondary)',
                borderColor: 'var(--border)',
              }}
            >
              <p className="text-sm mb-1" style={{ color: 'var(--muted-foreground)' }}>
                Occupancy Rate
              </p>
              <p className="text-2xl mb-1" style={{ color: 'var(--gold-primary)' }}>
                84.7%
              </p>
              <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                102 rooms occupied
              </p>
            </div>

            <div
              className="p-4 rounded-lg border"
              style={{
                backgroundColor: 'var(--surface-secondary)',
                borderColor: 'var(--border)',
              }}
            >
              <p className="text-sm mb-1" style={{ color: 'var(--muted-foreground)' }}>
                Active Reservations
              </p>
              <p className="text-2xl mb-1" style={{ color: 'var(--gold-primary)' }}>
                247
              </p>
              <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                18 checking in today
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Typography */}
      <Card>
        <CardHeader>
          <CardTitle>📝 Typography</CardTitle>
          <CardDescription>Text styles in current theme</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h1>Heading 1 - Premium Luxury</h1>
            <h2>Heading 2 - Hotel Management</h2>
            <h3>Heading 3 - Property Details</h3>
            <h4>Heading 4 - Section Title</h4>
            <p>Regular paragraph text with proper contrast and readability in both light and dark modes.</p>
            <p style={{ color: 'var(--muted-foreground)' }}>
              Muted text for secondary information and descriptions.
            </p>
            <small>Small text for footnotes and fine print</small>
          </div>
        </CardContent>
      </Card>

      {/* Implementation Info */}
      <Card>
        <CardHeader>
          <CardTitle>🔧 Implementation Details</CardTitle>
          <CardDescription>How theming works</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <p style={{ color: 'var(--foreground)' }}>
              <strong>Storage:</strong> Theme preference saved to localStorage as <code className="px-1 py-0.5 rounded" style={{ backgroundColor: 'var(--muted)' }}>aiyra-theme</code>
            </p>
            <p style={{ color: 'var(--foreground)' }}>
              <strong>CSS Variables:</strong> All colors use CSS custom properties that update automatically
            </p>
            <p style={{ color: 'var(--foreground)' }}>
              <strong>System Sync:</strong> "System" mode respects OS dark/light preference
            </p>
            <p style={{ color: 'var(--foreground)' }}>
              <strong>Transition:</strong> Smooth 150ms transitions on all color changes
            </p>
            <p style={{ color: 'var(--foreground)' }}>
              <strong>Tailwind:</strong> Uses Tailwind v4.0 dark mode with custom variant
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
