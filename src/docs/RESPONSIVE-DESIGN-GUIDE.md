# Responsive Design Guide - Aiyra PMS

## Overview
This document outlines the responsive design implementation for the Aiyra Property Management System, ensuring optimal user experience across all device sizes.

## Breakpoints

We use Tailwind CSS's default breakpoints:

```typescript
{
  sm: 640px,   // Small devices (mobile landscape)
  md: 768px,   // Medium devices (tablets)
  lg: 1024px,  // Large devices (desktops)
  xl: 1280px,  // Extra large devices
  2xl: 1536px, // 2X large devices
}
```

### Device Categories

- **Mobile (Small)**: < 640px
- **Mobile**: < 768px
- **Tablet**: 768px - 1023px
- **Desktop**: >= 1024px

## Custom Hooks

### `useResponsive()`

Located in `/utils/hooks/useResponsive.ts`, this hook provides real-time responsive state:

```typescript
import { useResponsive } from '../utils/hooks/useResponsive';

const { isMobile, isTablet, isDesktop, isSmallMobile, width, height } = useResponsive();
```

**Returns:**
- `isMobile`: boolean - true if width < 768px
- `isTablet`: boolean - true if 768px <= width < 1024px
- `isDesktop`: boolean - true if width >= 1024px
- `isSmallMobile`: boolean - true if width < 640px
- `width`: number - current viewport width
- `height`: number - current viewport height

### `useBreakpoint(breakpoint)`

Check if screen is at or above a specific breakpoint:

```typescript
import { useBreakpoint } from '../utils/hooks/useResponsive';

const isLargeScreen = useBreakpoint('lg'); // true if >= 1024px
```

### `useOrientation()`

Detect device orientation:

```typescript
import { useOrientation } from '../utils/hooks/useResponsive';

const orientation = useOrientation(); // 'portrait' | 'landscape'
```

## Responsive Patterns

### 1. Mobile-First Grid Layouts

Always start with mobile (single column) and scale up:

```tsx
// ✅ Good: Mobile-first
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
  {/* Cards */}
</div>

// ❌ Bad: Desktop-first
<div className="grid grid-cols-3 md:grid-cols-2 sm:grid-cols-1">
  {/* Cards */}
</div>
```

### 2. Responsive Spacing

Use responsive spacing classes:

```tsx
// Padding
className="p-4 sm:p-6 lg:p-8"

// Margin
className="m-2 sm:m-4 lg:m-6"

// Gaps
className="gap-2 sm:gap-4 lg:gap-6"

// Space between
className="space-y-4 sm:space-y-6 lg:space-y-8"
```

### 3. Responsive Typography

```tsx
// Headings
<h1 className="text-2xl sm:text-3xl lg:text-4xl">Title</h1>

// Body text
<p className="text-sm sm:text-base lg:text-lg">Content</p>

// Small text
<span className="text-xs sm:text-sm">Details</span>
```

### 4. Conditional Rendering

Use Tailwind's display utilities:

```tsx
// Hide on mobile, show on desktop
<div className="hidden lg:block">Desktop Only</div>

// Show on mobile, hide on desktop
<div className="block lg:hidden">Mobile Only</div>

// Show on tablet and up
<div className="hidden md:block">Tablet & Desktop</div>
```

### 5. Responsive Components

```tsx
// Using useResponsive hook
const { isMobile, isTablet } = useResponsive();

return (
  <>
    {isMobile && <MobileMenu />}
    {!isMobile && <DesktopNav />}
    
    <AiyraLogo size={isMobile ? "sm" : "md"} />
  </>
);
```

## Navigation Patterns

### Mobile Navigation

- Use **hamburger menu** (Sheet/Drawer) for mobile devices
- Hide desktop navigation tabs on mobile
- Implement `MobileMenu` component with:
  - User profile section
  - Full navigation list
  - Logout button
  - System status indicator

### Desktop Navigation

- Show horizontal navigation tabs
- Include search bar
- Display user profile inline
- Show all header controls

### Implementation Example

```tsx
// App.tsx pattern
<header>
  <div className="flex items-center">
    {/* Mobile Menu - visible < md */}
    <MobileMenu currentUser={user} onLogout={handleLogout} />
    
    {/* Logo - responsive sizing */}
    <AiyraLogo size={isMobile ? "sm" : "md"} />
    
    {/* Hotel name - hidden on small screens */}
    <div className="hidden sm:block">
      <h2 className="text-sm sm:text-base lg:text-lg">
        {hotel.name}
      </h2>
    </div>
  </div>
  
  <div className="flex items-center">
    {/* Search - desktop only */}
    <div className="hidden lg:flex">
      <input type="search" />
    </div>
    
    {/* Language switcher - tablet & desktop */}
    <div className="hidden sm:block">
      <LanguageSwitcher />
    </div>
    
    {/* User avatar - always visible */}
    <Avatar />
    
    {/* Logout - desktop only */}
    <Button className="hidden lg:flex">Logout</Button>
  </div>
</header>

{/* Navigation tabs - hidden on mobile */}
<nav className="hidden md:block">
  {/* Tabs */}
</nav>
```

## Component-Specific Patterns

### Dashboard

1. **Stats Grid**: 1 col mobile → 2 cols tablet → 3 cols desktop
2. **Charts**: Responsive heights and horizontal scrolling on mobile
3. **Revenue Cards**: Stack vertically on mobile
4. **Activity Feed**: Truncate text on mobile

### Forms

```tsx
// Form layout
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  <FormField />
  <FormField />
</div>

// Form actions
<div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
  <Button className="w-full sm:w-auto">Submit</Button>
  <Button className="w-full sm:w-auto">Cancel</Button>
</div>
```

### Tables

```tsx
// Make tables scrollable on mobile
<div className="overflow-x-auto">
  <table className="min-w-full">
    {/* Table content */}
  </table>
</div>

// Or use responsive card layout for mobile
{isMobile ? (
  <div className="space-y-4">
    {data.map(item => (
      <Card key={item.id}>
        {/* Card view of table row */}
      </Card>
    ))}
  </div>
) : (
  <table>{/* Table */}</table>
)}
```

### Modals/Dialogs

```tsx
// Full screen on mobile, modal on desktop
<Dialog>
  <DialogContent className="w-full sm:max-w-md lg:max-w-lg">
    {/* Content */}
  </DialogContent>
</Dialog>
```

## Best Practices

### 1. Touch Targets

Ensure minimum touch target size of 44x44px on mobile:

```tsx
// ✅ Good
<Button className="h-11 px-4">Click</Button>

// ❌ Bad  
<Button className="h-6 px-2">Click</Button>
```

### 2. Spacing & Readability

```tsx
// Increase spacing on mobile for better touch interaction
<div className="space-y-4 sm:space-y-3 lg:space-y-2">
```

### 3. Content Priority

- Show most important content first on mobile
- Use collapsible sections for secondary content
- Progressive disclosure for complex features

### 4. Performance

```tsx
// Lazy load heavy components on mobile
const HeavyChart = lazy(() => import('./HeavyChart'));

{!isMobile && (
  <Suspense fallback={<Skeleton />}>
    <HeavyChart />
  </Suspense>
)}
```

### 5. Images & Media

```tsx
// Responsive images
<img 
  src={imageSrc}
  className="w-full h-auto max-w-xs sm:max-w-sm lg:max-w-md"
  alt="Description"
/>

// Responsive aspect ratios
<AspectRatio ratio={isMobile ? 16/9 : 4/3}>
  <img src={src} />
</AspectRatio>
```

## Testing Checklist

### Mobile (< 768px)
- [ ] Navigation accessible via hamburger menu
- [ ] All interactive elements easily tappable
- [ ] No horizontal scrolling (except intentional)
- [ ] Forms stack vertically
- [ ] Cards display in single column
- [ ] Footer information stacks properly

### Tablet (768px - 1023px)
- [ ] Navigation tabs visible
- [ ] Grid layouts use 2 columns
- [ ] Language switcher visible
- [ ] Adequate spacing between elements

### Desktop (>= 1024px)
- [ ] Full navigation visible
- [ ] Search bar visible
- [ ] Grid layouts use 3+ columns
- [ ] All features accessible
- [ ] Optimal use of screen space

### All Breakpoints
- [ ] Text remains readable
- [ ] No content cutoff
- [ ] Consistent theme colors
- [ ] Smooth transitions between breakpoints
- [ ] Proper loading states
- [ ] Error messages visible

## Common Issues & Solutions

### Issue: Horizontal Scroll on Mobile

**Solution:**
```tsx
// Add overflow-x-hidden to container
<div className="overflow-x-hidden">

// Or use max-width with padding
<div className="max-w-full px-4">
```

### Issue: Text Overflow

**Solution:**
```tsx
// Truncate text
<p className="truncate">Long text...</p>

// Multi-line ellipsis
<p className="line-clamp-2">Long text...</p>
```

### Issue: Fixed Width Elements Breaking Layout

**Solution:**
```tsx
// Use max-width instead of fixed width
<div className="w-full max-w-md">

// Use min-width for ensuring minimum size
<div className="min-w-0 flex-1">
```

## Resources

- [Tailwind CSS Responsive Design](https://tailwindcss.com/docs/responsive-design)
- [MDN - Responsive Design](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design)
- [Web.dev - Responsive Web Design Basics](https://web.dev/responsive-web-design-basics/)

## Component Examples

See implemented examples in:
- `/App.tsx` - Responsive header and navigation
- `/components/Dashboard.tsx` - Responsive dashboard layout
- `/components/MobileMenu.tsx` - Mobile navigation pattern
- `/utils/hooks/useResponsive.ts` - Responsive hooks
