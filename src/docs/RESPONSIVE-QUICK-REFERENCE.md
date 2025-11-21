# Responsive Design Quick Reference

## Quick Start

```typescript
// Import the hook
import { useResponsive } from '../utils/hooks/useResponsive';

// Use in component
const { isMobile, isTablet, isDesktop } = useResponsive();
```

## Common Patterns Cheat Sheet

### Grids

```tsx
// Mobile → Tablet → Desktop
grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3

// Common layouts
grid-cols-1 sm:grid-cols-2              // 1 → 2
grid-cols-1 md:grid-cols-2 lg:grid-cols-3    // 1 → 2 → 3
grid-cols-1 md:grid-cols-2 lg:grid-cols-4    // 1 → 2 → 4
grid-cols-2 lg:grid-cols-4              // 2 → 4
```

### Spacing

```tsx
// Padding
p-4 sm:p-6 lg:p-8

// Margin
m-2 sm:m-4 lg:m-6

// Gap
gap-4 sm:gap-6 lg:gap-8

// Space between
space-y-4 sm:space-y-6 lg:space-y-8
```

### Typography

```tsx
// Headings
text-2xl sm:text-3xl lg:text-4xl

// Body
text-sm sm:text-base lg:text-lg

// Small
text-xs sm:text-sm
```

### Display

```tsx
// Hide on mobile
hidden md:block

// Show on mobile only
block md:hidden

// Show on tablet and up
hidden md:block

// Flex direction
flex-col sm:flex-row
```

### Sizing

```tsx
// Width
w-full sm:w-auto
w-full sm:w-1/2 lg:w-1/3

// Height  
h-48 sm:h-64 lg:h-80

// Max width
max-w-sm sm:max-w-md lg:max-w-lg
```

## Component Patterns

### Header

```tsx
<header className="px-4 sm:px-6 lg:px-8">
  <div className="flex items-center space-x-2 sm:space-x-4">
    <MobileMenu />  {/* Mobile only */}
    <Logo size={isMobile ? "sm" : "md"} />
    <div className="hidden sm:block">
      <HotelName />
    </div>
  </div>
</header>
```

### Cards

```tsx
<Card className="p-4 sm:p-6">
  <div className="flex items-center space-x-2 sm:space-x-3">
    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
    <Title className="text-sm sm:text-base" />
  </div>
  <Value className="text-2xl sm:text-3xl" />
</Card>
```

### Buttons

```tsx
// Full width on mobile
<Button className="w-full sm:w-auto">

// Stack on mobile
<div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
  <Button />
  <Button />
</div>
```

### Forms

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  <FormField />
  <FormField />
</div>
```

## Conditional Rendering

```tsx
// Using hook
const { isMobile } = useResponsive();

{isMobile ? <MobileView /> : <DesktopView />}

// Using Tailwind
<div className="block lg:hidden"><MobileView /></div>
<div className="hidden lg:block"><DesktopView /></div>
```

## Breakpoint Reference

| Name | Min Width | Target Devices |
|------|-----------|----------------|
| `sm` | 640px | Mobile landscape |
| `md` | 768px | Tablets |
| `lg` | 1024px | Desktops |
| `xl` | 1280px | Large desktops |
| `2xl` | 1536px | Extra large |

## Touch Targets

Minimum: **44x44px** for mobile

```tsx
// ✅ Good
<Button className="h-11 min-w-[44px]">

// ❌ Too small
<Button className="h-6 w-6">
```

## Scrolling

```tsx
// Horizontal scroll on mobile
<div className="overflow-x-auto">
  <div className="min-w-[600px]">
    {/* Content wider than mobile screen */}
  </div>
</div>

// Vertical scroll with max height
<div className="max-h-96 overflow-y-auto">
```

## Text Handling

```tsx
// Truncate
<p className="truncate">

// Line clamp (2 lines)
<p className="line-clamp-2">

// Responsive line clamp
<p className="line-clamp-3 sm:line-clamp-2">
```

## Common Utilities

```tsx
// Container with responsive padding
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

// Responsive flex gaps
<div className="flex gap-2 sm:gap-4 lg:gap-6">

// Responsive border radius
<div className="rounded-lg lg:rounded-xl">

// Responsive shadows
<div className="shadow-md lg:shadow-lg">
```

## Debug Helper

Add this to see current breakpoint:

```tsx
<div className="fixed bottom-4 right-4 z-50 bg-black text-white p-2 text-xs">
  <span className="sm:hidden">XS</span>
  <span className="hidden sm:inline md:hidden">SM</span>
  <span className="hidden md:inline lg:hidden">MD</span>
  <span className="hidden lg:inline xl:hidden">LG</span>
  <span className="hidden xl:inline 2xl:hidden">XL</span>
  <span className="hidden 2xl:inline">2XL</span>
</div>
```

## Performance Tips

```tsx
// Lazy load heavy components on mobile
const HeavyComponent = lazy(() => import('./Heavy'));

{!isMobile && (
  <Suspense fallback={<Skeleton />}>
    <HeavyComponent />
  </Suspense>
)}

// Reduce image sizes on mobile
<img 
  src={isMobile ? smallImg : largeImg}
  loading="lazy"
/>
```

## Testing Commands

```bash
# Test specific breakpoints in browser DevTools:
# - iPhone SE: 375px
# - iPhone 12/13: 390px  
# - iPad: 768px
# - iPad Pro: 1024px
# - Desktop: 1280px+
```

## Common Mistakes to Avoid

```tsx
// ❌ Desktop-first (wrong)
grid-cols-3 md:grid-cols-1

// ✅ Mobile-first (correct)
grid-cols-1 md:grid-cols-3

// ❌ Fixed heights on mobile
h-64 

// ✅ Responsive or auto heights
h-auto sm:h-64

// ❌ Too small text on mobile
text-xs

// ✅ Readable sizes
text-sm sm:text-base
```
