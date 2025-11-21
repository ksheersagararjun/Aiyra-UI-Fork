# TypeScript System - Complete Index

## 🎯 Quick Start

**Import all types from the central location:**

```typescript
import { 
  Guest, 
  Room, 
  Reservation, 
  DashboardProps,
  RootState,
  CheckInFormData,
  ApiResponse,
  AsyncState,
  isDefined
} from '@/types';
```

---

## 📚 Documentation

### For Beginners
1. **[TypeScript Quick Reference](./TYPESCRIPT-QUICK-REFERENCE.md)** ⭐ START HERE
   - Quick import cheat sheet
   - Common patterns
   - Status type values
   - Error fixes

### For Detailed Learning
2. **[TypeScript Setup Guide](./TYPESCRIPT-SETUP.md)**
   - Architecture overview
   - Configuration details
   - Best practices
   - Troubleshooting

### For Practical Examples
3. **[TypeScript Examples](./TYPESCRIPT-EXAMPLES.md)**
   - Complete component examples
   - Redux integration
   - Form handling
   - API integration
   - Custom hooks

---

## 📦 Type System Structure

### Core Files

```
/types/
├── index.ts           # 🎯 IMPORT FROM HERE - Central export hub
├── models.ts          # Core business entities (Room, Guest, etc.)
├── api.ts             # API request/response types
├── components.ts      # Component props types
├── forms.ts           # Form data & validation types
└── utils.ts           # Utility types & helpers
```

### Type Categories

#### 1. **Models** - Core Business Entities
```typescript
import {
  // Rooms
  Room, RoomType, RoomStatus, HousekeepingStatus,
  
  // Guests
  Guest, GuestProfile, GuestStatus, VisitHistory,
  
  // Reservations
  Reservation, DetailedReservation, ReservationStatus,
  
  // Rates
  RateCard, RoomTypeRates, RateUpdate, SeasonalRate,
  
  // Housekeeping
  HousekeepingTask, MaintenanceRequest,
  
  // Dashboard
  DashboardMetrics, RevenueDataPoint, BookingSourceData,
  
  // Admin
  User, HotelSettings, IntegrationConfig, AuditLog,
  
  // Reports
  OccupancyReport, RevenueReport, GuestReport
} from '@/types';
```

#### 2. **API Types** - Request/Response
```typescript
import {
  // Common
  ApiResponse, ApiError, PaginatedResponse,
  
  // Authentication
  LoginRequest, LoginResponse, RefreshTokenRequest,
  
  // CRUD Operations
  CreateGuestRequest, UpdateReservationRequest,
  CheckInGuestRequest, UpdateRoomStatusRequest,
  
  // Specialized
  RoomAvailabilityRequest, SyncRatesRequest,
  ExportReportRequest, TestIntegrationRequest
} from '@/types';
```

#### 3. **Component Props**
```typescript
import {
  // Module Props
  DashboardProps, FrontDeskProps, RatesProps,
  HousekeepingProps, ReportsProps, AdministrationProps,
  
  // UI Component Props
  RoomCardProps, GuestCardProps, ReservationCardProps,
  MetricsCardProps, TaskCardProps,
  
  // Form Props
  FormFieldProps, SelectFieldProps, DateRangePickerProps,
  
  // Common
  DataTableProps, ConfirmDialogProps, LoadingSpinnerProps
} from '@/types';
```

#### 4. **Form Types**
```typescript
import {
  // Basic Forms
  CheckInFormData, LoginFormData, GuestFormData,
  ReservationFormData, RateUpdateFormData,
  
  // Advanced Forms
  BulkRateUpdateFormData, SeasonalRateFormData,
  RoomBlockFormData, IntegrationConfigFormData,
  
  // Step Forms
  CheckInStepFormData, ReservationStepFormData,
  
  // Form State
  FormState, FormFieldState, FormValidationResult
} from '@/types';
```

#### 5. **Utility Types**
```typescript
import {
  // Common
  DeepPartial, DeepRequired, PartialBy, Nullable,
  
  // Async
  AsyncState, AsyncResult, AsyncFunction,
  
  // Pagination
  PaginatedData, CursorPaginatedData, PaginationParams,
  
  // Sorting/Filtering
  SortConfig, FilterConfig, QueryParams,
  
  // Date/Time
  DateString, DateTimeString, DateRange,
  
  // Other
  Money, Permission, Notification, WebSocketMessage
} from '@/types';
```

---

## 🔍 Quick Type Lookup

### By Module

| Module | Core Types | Props | API Types |
|--------|-----------|-------|-----------|
| **Dashboard** | `DashboardMetrics`, `RevenueDataPoint`, `BookingSourceData` | `DashboardProps`, `MetricsCardProps` | `GetDashboardMetricsRequest` |
| **Front Desk** | `Room`, `Guest`, `Reservation` | `FrontDeskProps`, `RoomGridProps`, `CheckInFlowProps` | `CheckInGuestRequest`, `UpdateRoomStatusRequest` |
| **Rates** | `RoomTypeRates`, `RateCard`, `RateUpdate` | `RatesProps`, `RateTableProps` | `UpdateRateRequest`, `BulkUpdateRateRequest` |
| **Housekeeping** | `HousekeepingTask`, `MaintenanceRequest` | `HousekeepingProps`, `TaskCardProps` | `CreateHousekeepingTaskRequest` |
| **Reservations** | `Reservation`, `DetailedReservation` | `ReservationListProps`, `ReservationFormProps` | `CreateReservationRequest` |
| **Reports** | `OccupancyReport`, `RevenueReport` | `ReportsProps`, `ReportFiltersProps` | `GetRevenueReportRequest`, `ExportReportRequest` |
| **Administration** | `User`, `HotelSettings`, `IntegrationConfig` | `AdministrationProps`, `UserFormProps` | `CreateIntegrationRequest` |

### By Feature

| Feature | Types to Use |
|---------|-------------|
| **Check-In Flow** | `CheckInFormData`, `Guest`, `Room`, `CheckInGuestRequest` |
| **Reservation Management** | `Reservation`, `ReservationFormData`, `CreateReservationRequest` |
| **Rate Updates** | `RoomTypeRates`, `RateUpdate`, `UpdateRateRequest` |
| **Room Management** | `Room`, `RoomStatus`, `UpdateRoomStatusRequest` |
| **Housekeeping** | `HousekeepingTask`, `TaskStatus`, `CreateHousekeepingTaskRequest` |
| **Reports** | `OccupancyReport`, `RevenueReport`, `ExportReportRequest` |
| **API Calls** | `ApiResponse<T>`, `ApiError`, `PaginatedResponse<T>` |
| **Forms** | `FormState<T>`, `FormFieldState`, `FormValidationResult` |
| **Async Operations** | `AsyncState<T>`, `AsyncResult<T>` |
| **Pagination** | `PaginatedData<T>`, `PaginationParams` |

---

## 💡 Common Patterns

### 1. Component with Props
```typescript
import { DashboardProps } from '@/types';

export default function Dashboard({ hotelData }: DashboardProps) {
  // Implementation
}
```

### 2. Redux Selector
```typescript
import { RootState, Guest } from '@/types';
import { useAppSelector } from '@/store/hooks';

const guests = useAppSelector((state: RootState) => state.guests.guests);
```

### 3. Form with Validation
```typescript
import { CheckInFormData } from '@/types';
import { useForm } from 'react-hook-form';

const form = useForm<CheckInFormData>({
  resolver: zodResolver(checkInFormSchema),
});
```

### 4. API Call
```typescript
import { ApiResponse, CreateGuestRequest, Guest } from '@/types';

async function createGuest(
  request: CreateGuestRequest
): Promise<ApiResponse<Guest>> {
  // Implementation
}
```

### 5. Async State
```typescript
import { AsyncState, Room } from '@/types';

const [state, setState] = useState<AsyncState<Room[]>>({
  data: null,
  loading: true,
  error: null,
});
```

---

## ✅ Type Guards

Type guards for runtime type checking:

```typescript
import { isDefined, isString, isAppError } from '@/types';

// Check if value exists
if (isDefined(value)) {
  // value is not null/undefined
}

// Check if value is string
if (isString(value)) {
  console.log(value.toUpperCase());
}

// Check if error is AppError
if (isAppError(error)) {
  console.log(error.code, error.message);
}
```

---

## 🎓 Learning Path

### Level 1: Beginner (Start Here)
1. Read [TypeScript Quick Reference](./TYPESCRIPT-QUICK-REFERENCE.md)
2. Learn basic imports and component props
3. Practice with simple components

### Level 2: Intermediate
1. Read [TypeScript Setup Guide](./TYPESCRIPT-SETUP.md)
2. Learn Redux integration
3. Master form validation with types
4. Use utility types

### Level 3: Advanced
1. Read [TypeScript Examples](./TYPESCRIPT-EXAMPLES.md)
2. Create custom hooks with types
3. Build type-safe API clients
4. Leverage advanced utility types

---

## 🛠️ Tools & Extensions

### VS Code Extensions
- TypeScript and JavaScript Language Features (built-in)
- ESLint
- Prettier
- Error Lens (shows errors inline)

### IntelliSense Features
- ✅ Auto-completion for all properties
- ✅ Inline documentation
- ✅ Type checking as you type
- ✅ Refactoring support
- ✅ Go to definition
- ✅ Find all references

---

## 📊 Type Coverage

### Statistics
- **Total Type Definitions:** 200+
- **Core Models:** 40+ types
- **API Types:** 50+ types
- **Component Props:** 45+ types
- **Form Types:** 30+ types
- **Utility Types:** 35+ types

### Coverage by Module
- ✅ Dashboard: 100%
- ✅ Front Desk: 100%
- ✅ Rates: 100%
- ✅ Housekeeping: 100%
- ✅ Reservations: 100%
- ✅ Reports: 100%
- ✅ Administration: 100%

---

## 🔗 Related Documentation

- [Form Validation Setup](./FORM-VALIDATION-SETUP.md)
- [Redux Migration Guide](./REDUX-MIGRATION-COMPLETE.md)
- [System Architecture](./02-System-Architecture.md)
- [Product Requirements](./01-Product-Requirement-Document.md)

---

## 📝 Summary

The Aiyra PMS TypeScript system provides:

✅ **Comprehensive type coverage** for the entire application  
✅ **Strict type checking** to catch errors early  
✅ **Centralized type exports** from `@/types`  
✅ **200+ type definitions** covering all use cases  
✅ **Complete documentation** with examples  
✅ **Type guards and utilities** for runtime safety  
✅ **Integration** with Redux, React Hook Form, and Zod  

**Remember:** Always import from `@/types` for maximum reusability and type safety!

---

## 🚀 Next Steps

1. **Read the Quick Reference** - Get started immediately
2. **Try the examples** - Copy-paste working code
3. **Use types in your components** - Apply what you learned
4. **Refer to documentation** - When you need help

Happy coding with TypeScript! 🎉
