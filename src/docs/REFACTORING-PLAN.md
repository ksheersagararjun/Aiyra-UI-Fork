# Aiyra PMS - Comprehensive Refactoring Plan

**Date**: January 24, 2025  
**Status**: Planning Phase

---

## Current State Analysis

### Strengths ✅
- Clean separation of concerns with /components, /store, /types, /utils
- Comprehensive Redux implementation with proper slices
- Strong TypeScript type coverage (200+ type definitions)
- Well-organized UI components (ShadCN)
- Good documentation coverage

### Areas for Improvement 🔧

#### 1. **Documentation Organization**
- **Issue**: Multiple .md files at root level clutter the project
- **Files to Move**:
  - Attributions.md
  - FORM-VALIDATION-SUMMARY.md
  - I18N-IMPLEMENTATION-SUMMARY.md
  - INTEGRATION-PROGRESS.md
  - INTEGRATION-TEST.md
  - NUMBER-FORMATTING-SUMMARY.md
  - PMS-Integration-Verification-Report.md
  - RBAC-SUMMARY.md
  - THEMING-SUMMARY.md
  - TYPESCRIPT-IMPLEMENTATION-SUMMARY.md

#### 2. **Component Architecture**
- **Large Components** (>1000 lines):
  - `FrontDesk.tsx` - ~2000+ lines
  - `Housekeeping.tsx` - ~1500+ lines
  - `Rates.tsx` - ~600+ lines
- **Issue**: Single-file components with too many responsibilities
- **Solution**: Break into smaller, focused components

#### 3. **Missing Service Layer**
- **Issue**: No dedicated API service layer
- **Impact**: Direct API calls in components, no centralization
- **Solution**: Create `/services` folder with proper abstractions

#### 4. **Hooks Organization**
- **Current**: Hooks scattered in `/utils/hooks` and inline
- **Solution**: Consolidate all custom hooks in `/hooks`

#### 5. **Constants & Configuration**
- **Issue**: Hardcoded values throughout components
- **Solution**: Extract to `/constants` folder

#### 6. **Utilities Organization**
- **Issue**: Mixed utilities in `/utils` folder
- **Solution**: Create `/lib` for pure utility functions

#### 7. **Context Cleanup**
- **Issue**: PMSContext.tsx still present after Redux migration
- **Solution**: Remove after final component migrations

---

## Proposed New Structure

```
aiyra-pms/
├── App.tsx
├── README.md
├── tsconfig.json
├── package.json
│
├── components/           # React components
│   ├── layout/          # Layout components (Header, Footer, Sidebar)
│   ├── modules/         # Feature modules (Dashboard, FrontDesk, etc.)
│   ├── shared/          # Shared components (FormField, LoadingFallback)
│   ├── auth/            # Authentication components (LoginScreen)
│   ├── ui/              # ShadCN UI components
│   └── figma/           # Figma-generated components
│
├── hooks/               # Custom React hooks
│   ├── useAuth.ts       # Authentication hook
│   ├── useTheme.ts      # Theme hook
│   ├── useFormatters.ts # Formatting hooks
│   └── useResponsive.ts # Responsive hooks
│
├── services/            # API service layer
│   ├── api/             # API client configuration
│   │   └── client.ts
│   ├── auth.service.ts  # Authentication services
│   ├── rooms.service.ts # Room management services
│   ├── guests.service.ts# Guest services
│   ├── rates.service.ts # Rate management services
│   └── index.ts         # Service exports
│
├── store/               # Redux store
│   ├── slices/
│   ├── middleware/
│   ├── hooks.ts
│   └── index.ts
│
├── types/               # TypeScript types
│   ├── models/          # Data models
│   ├── api/             # API types
│   ├── components/      # Component prop types
│   └── index.ts
│
├── lib/                 # Utility functions
│   ├── formatters.ts    # Number/date formatting
│   ├── validators.ts    # Validation utilities
│   ├── helpers.ts       # General helpers
│   └── index.ts
│
├── constants/           # Application constants
│   ├── config.ts        # App configuration
│   ├── routes.ts        # Route definitions
│   ├── permissions.ts   # RBAC permissions
│   ├── themes.ts        # Theme constants
│   └── index.ts
│
├── contexts/            # React contexts
│   ├── AuthContext.tsx
│   └── ThemeContext.tsx
│
├── routes/              # Route configuration
│   └── index.tsx
│
├── locales/             # i18n translations
│   ├── en/
│   ├── es/
│   └── fr/
│
├── styles/              # Global styles
│   └── globals.css
│
└── docs/                # Documentation
    ├── architecture/
    ├── guides/
    ├── api/
    └── summaries/
```

---

## Refactoring Phases

### Phase 1: File Organization ✅ (Immediate)

**1.1 Move Documentation Files**
```bash
# Move root-level .md files to /docs/summaries/
- Attributions.md → docs/summaries/
- *-SUMMARY.md → docs/summaries/
- *-REPORT.md → docs/summaries/
```

**1.2 Create New Directories**
```bash
mkdir -p services/api
mkdir -p hooks
mkdir -p constants
mkdir -p lib
mkdir -p contexts
mkdir -p components/{layout,modules,shared,auth}
```

**1.3 Reorganize Existing Files**
- Move `/utils/hooks/*` → `/hooks/`
- Move formatters → `/lib/`
- Move validationSchemas → `/lib/`
- Rename `/utils/` → `/contexts/` for Context files

---

### Phase 2: Extract Constants (High Priority)

**2.1 Create Constants Files**

**`/constants/config.ts`**
```typescript
export const APP_CONFIG = {
  name: 'Aiyra PMS',
  version: '2.0',
  description: 'Luxury Hotel Management System',
  defaultLanguage: 'en',
  supportedLanguages: ['en', 'es', 'fr'],
  timezone: 'America/New_York',
};

export const HOTEL_CONFIG = {
  defaultRooms: 50,
  defaultCheckInTime: '15:00',
  defaultCheckOutTime: '11:00',
  maxGuestsPerRoom: 4,
};

export const STORAGE_KEYS = {
  authUser: 'aiyra-auth-user',
  theme: 'aiyra-theme',
  language: 'aiyra-language',
};
```

**`/constants/routes.ts`**
```typescript
export const ROUTES = {
  root: '/',
  dashboard: '/dashboard',
  frontDesk: '/front-desk',
  rates: '/rates',
  housekeeping: '/housekeeping',
  reports: '/reports',
  administration: '/administration',
  login: '/login',
} as const;
```

**`/constants/permissions.ts`**
```typescript
// Extract from rbac.ts
export const PERMISSIONS = {
  // Dashboard
  VIEW_DASHBOARD: 'view_dashboard',
  VIEW_ANALYTICS: 'view_analytics',
  // ... rest of permissions
} as const;

export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  MANAGER: 'manager',
  // ... rest of roles
} as const;
```

---

### Phase 3: Create Service Layer (High Priority)

**3.1 API Client Setup**

**`/services/api/client.ts`**
```typescript
/**
 * API Client Configuration
 * Centralized HTTP client for all API calls
 */

import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';

const API_BASE_URL = process.env.VITE_API_URL || 'http://localhost:3000/api';

class ApiClient {
  private client: AxiosInstance;

  constructor(baseURL: string) {
    this.client = axios.create({
      baseURL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    // Request interceptor - add auth token
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('auth-token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor - handle errors
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Handle unauthorized
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.get<T>(url, config);
    return response.data;
  }

  async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.post<T>(url, data, config);
    return response.data;
  }

  async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.put<T>(url, data, config);
    return response.data;
  }

  async patch<T>(url: string, data?: any, config?: AxaxiosRequestConfig): Promise<T> {
    const response = await this.client.patch<T>(url, data, config);
    return response.data;
  }

  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.delete<T>(url, config);
    return response.data;
  }
}

export const apiClient = new ApiClient(API_BASE_URL);
```

**3.2 Service Files**

**`/services/rooms.service.ts`**
```typescript
import { apiClient } from './api/client';
import type { Room } from '../types/models';

export const roomsService = {
  // Get all rooms
  getAllRooms: async (): Promise<Room[]> => {
    return apiClient.get<Room[]>('/rooms');
  },

  // Get room by number
  getRoomByNumber: async (roomNumber: string): Promise<Room> => {
    return apiClient.get<Room>(`/rooms/${roomNumber}`);
  },

  // Update room status
  updateRoomStatus: async (
    roomNumber: string,
    status: Room['status']
  ): Promise<Room> => {
    return apiClient.patch<Room>(`/rooms/${roomNumber}/status`, { status });
  },

  // Update housekeeping status
  updateHousekeepingStatus: async (
    roomNumber: string,
    housekeepingStatus: Room['housekeepingStatus']
  ): Promise<Room> => {
    return apiClient.patch<Room>(`/rooms/${roomNumber}/housekeeping`, {
      housekeepingStatus,
    });
  },
};
```

---

### Phase 4: Break Down Large Components (Medium Priority)

**4.1 FrontDesk.tsx Breakdown**

Create sub-components:
- `FrontDeskHeader.tsx` - Header with stats
- `RoomStatusGrid.tsx` - Room grid display
- `CheckInSection.tsx` - Check-in operations
- `CheckOutSection.tsx` - Check-out operations
- `ReservationsList.tsx` - Reservations display
- `InventorySection.tsx` - Inventory management
- `RoomHistory.tsx` - Room history modal

**4.2 Housekeeping.tsx Breakdown**

Create sub-components:
- `HousekeepingHeader.tsx` - Header with date selector
- `StaffManagement.tsx` - Staff list and management
- `RoomAssignments.tsx` - Room assignment grid
- `TimeTracking.tsx` - Staff time tracking
- `PayrollReports.tsx` - Payroll calculations
- `TasksList.tsx` - Housekeeping tasks

**4.3 Rates.tsx Breakdown**

Create sub-components:
- `RatesHeader.tsx` - Header with actions
- `RateCard.tsx` - Individual rate card
- `RateEditDialog.tsx` - Rate editing modal
- `RecentActions.tsx` - Recent rate changes
- `PricingNotifications.tsx` - Pricing alerts

---

### Phase 5: Consolidate Hooks (Medium Priority)

**5.1 Move Hooks to /hooks**
```
/utils/hooks/useFormatters.ts → /hooks/useFormatters.ts
/utils/hooks/useResponsive.ts → /hooks/useResponsive.ts
```

**5.2 Extract Component Hooks**

Create dedicated hooks:
- `useCheckIn.ts` - Check-in logic
- `useCheckOut.ts` - Check-out logic
- `useRoomStatus.ts` - Room status management
- `useRateManagement.ts` - Rate operations

---

### Phase 6: Create Lib Utilities (Medium Priority)

**6.1 Reorganize Utils**
```
/utils/formatters.ts → /lib/formatters.ts
/utils/validationSchemas.ts → /lib/validators.ts
/utils/dataGenerator.ts → /lib/mock-data.ts (dev only)
```

**6.2 Create Helper Functions**
```typescript
// /lib/helpers.ts
export const generateId = (prefix: string): string => {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const calculateNights = (checkIn: string, checkOut: string): number => {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
};

export const formatCurrency = (amount: number, currency = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
};
```

---

### Phase 7: Context Organization (Low Priority)

**7.1 Create /contexts Folder**
```
/utils/AuthContext.tsx → /contexts/AuthContext.tsx
/utils/ThemeContext.tsx → /contexts/ThemeContext.tsx
```

**7.2 Remove PMSContext**
```
Delete: /utils/PMSContext.tsx (after Redux migration complete)
```

---

### Phase 8: Component Organization (Low Priority)

**8.1 Reorganize Components**
```
/components/LoginScreen.tsx → /components/auth/LoginScreen.tsx
/components/Dashboard.tsx → /components/modules/Dashboard.tsx
/components/FrontDesk.tsx → /components/modules/FrontDesk/index.tsx
/components/LoadingFallback.tsx → /components/shared/LoadingFallback.tsx
/components/FormField.tsx → /components/shared/FormField.tsx
```

**8.2 Create Layout Components**
```
/components/layout/AppHeader.tsx - Main header
/components/layout/AppFooter.tsx - Main footer
/components/layout/Navigation.tsx - Navigation tabs
/components/layout/AppLayout.tsx - Overall layout wrapper
```

---

## Implementation Priority

### 🔴 High Priority (Week 1)
1. ✅ Complete Redux migration (FrontDesk, Rates, Housekeeping)
2. Move documentation files to /docs
3. Create service layer foundation
4. Extract constants

### 🟡 Medium Priority (Week 2)
1. Break down large components
2. Consolidate hooks
3. Reorganize utilities

### 🟢 Low Priority (Week 3)
1. Context reorganization
2. Component folder restructuring
3. Clean up example files

---

## Benefits After Refactoring

### 1. **Maintainability**
- Smaller, focused components easier to test and maintain
- Clear separation of concerns
- Easy to locate and modify code

### 2. **Scalability**
- Service layer ready for real API integration
- Reusable hooks and utilities
- Modular component architecture

### 3. **Developer Experience**
- Cleaner imports with barrel exports
- Consistent file organization
- Easy onboarding for new developers

### 4. **Performance**
- Code splitting opportunities
- Lazy loading potential
- Tree-shaking optimization

### 5. **Testing**
- Isolated units easier to test
- Mock services simple to implement
- Component testing straightforward

---

## Migration Checklist

### Documentation
- [ ] Move all .md files to /docs/summaries/
- [ ] Update README.md with new structure
- [ ] Create ARCHITECTURE.md documenting structure

### Services
- [ ] Create /services folder structure
- [ ] Implement API client
- [ ] Create service files for each domain
- [ ] Update components to use services

### Constants
- [ ] Create /constants folder
- [ ] Extract app configuration
- [ ] Extract route definitions
- [ ] Extract permissions and roles
- [ ] Update imports across codebase

### Hooks
- [ ] Create /hooks folder
- [ ] Move existing hooks
- [ ] Extract component-specific hooks
- [ ] Create custom hooks for common patterns

### Lib
- [ ] Create /lib folder
- [ ] Move formatters
- [ ] Move validators
- [ ] Create helper utilities
- [ ] Update imports

### Components
- [ ] Break down FrontDesk.tsx
- [ ] Break down Housekeeping.tsx
- [ ] Break down Rates.tsx
- [ ] Create layout components
- [ ] Reorganize component folders

### Contexts
- [ ] Create /contexts folder
- [ ] Move context files
- [ ] Remove PMSContext.tsx
- [ ] Update imports

### Cleanup
- [ ] Remove example files from production
- [ ] Remove unused components
- [ ] Remove duplicate code
- [ ] Optimize imports

---

## Risk Mitigation

### Breaking Changes
- **Risk**: Import path changes break existing code
- **Mitigation**: Use barrel exports, update incrementally

### Testing Coverage
- **Risk**: Refactoring introduces bugs
- **Mitigation**: Maintain test coverage, manual testing after each phase

### Team Coordination
- **Risk**: Multiple developers working on same files
- **Mitigation**: Clear communication, feature branches

---

**Next Steps**: Begin with Phase 1 - File Organization

**Last Updated**: January 24, 2025
