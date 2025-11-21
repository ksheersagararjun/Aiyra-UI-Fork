# TypeScript Quick Reference Guide

## Quick Import Cheat Sheet

```typescript
// Always import from the central index
import {
  // Models
  Guest, Room, Reservation, RateCard, HousekeepingTask,
  
  // Component Props
  DashboardProps, FrontDeskProps, RoomCardProps,
  
  // API Types
  ApiResponse, CreateGuestRequest, LoginResponse,
  
  // Form Types
  CheckInFormData, LoginFormData, GuestFormData,
  
  // Utils
  AsyncState, PaginatedData, DeepPartial,
  
  // Redux
  RootState, AppDispatch,
  
  // Type Guards
  isDefined, isString, isAppError,
} from '@/types';
```

---

## Common Type Patterns

### Component with Props

```typescript
import { DashboardProps } from '@/types';

export default function Dashboard({ hotelData }: DashboardProps) {
  // Implementation
}
```

### Redux Selector

```typescript
import { RootState, Guest } from '@/types';
import { useAppSelector } from '@/store/hooks';

const guests = useAppSelector((state: RootState) => state.guests.guests);
// guests is typed as Guest[]
```

### Form with Validation

```typescript
import { CheckInFormData } from '@/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { checkInFormSchema } from '@/utils/validationSchemas';

const form = useForm<CheckInFormData>({
  resolver: zodResolver(checkInFormSchema),
});

const onSubmit = (data: CheckInFormData) => {
  // data is fully typed
};
```

### API Call

```typescript
import { ApiResponse, CreateGuestRequest, Guest } from '@/types';

async function createGuest(
  request: CreateGuestRequest
): Promise<ApiResponse<Guest>> {
  // Implementation
}
```

### Async State

```typescript
import { AsyncState, Room } from '@/types';

const [roomsState, setRoomsState] = useState<AsyncState<Room[]>>({
  data: null,
  loading: true,
  error: null,
});
```

### Event Handler

```typescript
import { Room } from '@/types';

const handleRoomClick = (room: Room) => {
  console.log(room.number, room.status);
};
```

---

## Type Reference by Module

### Dashboard Module

```typescript
import {
  DashboardProps,
  DashboardMetrics,
  RevenueDataPoint,
  BookingSourceData,
  MetricsCardProps,
  RevenueChartProps,
} from '@/types';
```

### Front Desk Module

```typescript
import {
  FrontDeskProps,
  CheckInFlowProps,
  RoomGridProps,
  RoomCardProps,
  GuestListProps,
  Room,
  Guest,
} from '@/types';
```

### Reservations Module

```typescript
import {
  Reservation,
  ReservationStatus,
  ReservationListProps,
  ReservationFormProps,
  CreateReservationRequest,
} from '@/types';
```

### Rates Module

```typescript
import {
  RatesProps,
  RoomTypeRates,
  RateCard,
  RateUpdate,
  UpdateRateRequest,
  BulkUpdateRateRequest,
} from '@/types';
```

### Housekeeping Module

```typescript
import {
  HousekeepingProps,
  HousekeepingTask,
  MaintenanceRequest,
  TaskStatus,
  MaintenancePriority,
  CreateHousekeepingTaskRequest,
} from '@/types';
```

### Reports Module

```typescript
import {
  ReportsProps,
  OccupancyReport,
  RevenueReport,
  GuestReport,
  GetRevenueReportRequest,
  ExportReportRequest,
} from '@/types';
```

### Administration Module

```typescript
import {
  AdministrationProps,
  User,
  UserRole,
  HotelSettings,
  IntegrationConfig,
  UserFormProps,
  IntegrationConfigDialogProps,
} from '@/types';
```

---

## Status Type Values

### RoomStatus
```typescript
'available' | 'occupied' | 'maintenance' | 'dirty'
```

### HousekeepingStatus
```typescript
'clean' | 'dirty' | 'in-progress' | 'inspected'
```

### GuestStatus
```typescript
'checked-in' | 'checked-out' | 'reserved'
```

### ReservationStatus
```typescript
'pending' | 'confirmed' | 'checked-in' | 'checked-out' | 'cancelled'
```

### TaskPriority
```typescript
'high' | 'medium' | 'low'
```

### MaintenancePriority
```typescript
'urgent' | 'high' | 'medium' | 'low'
```

### UserRole
```typescript
'admin' | 'manager' | 'receptionist' | 'housekeeping' | 'maintenance'
```

---

## Utility Types Examples

### DeepPartial - Make all properties optional recursively

```typescript
import { Guest, DeepPartial } from '@/types';

const partialGuest: DeepPartial<Guest> = {
  name: 'John',
  // All other fields are optional
};
```

### PartialBy - Make specific keys optional

```typescript
import { Guest, PartialBy } from '@/types';

type CreateGuestData = PartialBy<Guest, 'id' | 'status'>;
// id and status are optional, all others are required
```

### AsyncState - Async data fetching

```typescript
import { AsyncState, Room } from '@/types';

const [state, setState] = useState<AsyncState<Room[]>>({
  data: null,
  loading: true,
  error: null,
});
```

### PaginatedData - Paginated lists

```typescript
import { PaginatedData, Guest } from '@/types';

const [guests, setGuests] = useState<PaginatedData<Guest> | null>(null);
```

---

## Type Guards

### isDefined - Check if value is not null/undefined

```typescript
import { isDefined } from '@/types';

if (isDefined(value)) {
  // TypeScript knows value is not null or undefined
}
```

### isString - Check if value is string

```typescript
import { isString } from '@/types';

if (isString(value)) {
  // TypeScript knows value is string
  console.log(value.toUpperCase());
}
```

### isAppError - Check if error is AppError

```typescript
import { isAppError } from '@/types';

try {
  // ...
} catch (error) {
  if (isAppError(error)) {
    console.log(error.code, error.message);
  }
}
```

---

## Form Validation Types

### Basic Forms

```typescript
import {
  CheckInFormData,
  LoginFormData,
  GuestFormData,
  ReservationFormData,
} from '@/types';
```

### Step Forms

```typescript
import {
  CheckInStepFormData,
  ReservationStepFormData,
  StepFormState,
} from '@/types';
```

### Form State

```typescript
import { FormState, FormFieldState } from '@/types';

const [formState, setFormState] = useState<FormState<CheckInFormData>>({
  data: initialData,
  errors: {},
  touched: {},
  isValid: false,
  isSubmitting: false,
  isDirty: false,
});
```

---

## API Request/Response Examples

### Login

```typescript
import { LoginRequest, LoginResponse, ApiResponse } from '@/types';

const request: LoginRequest = {
  email: 'user@example.com',
  password: 'password',
  rememberMe: true,
};

const response: ApiResponse<LoginResponse> = await login(request);
if (response.success && response.data) {
  const { token, user } = response.data;
}
```

### Create Reservation

```typescript
import { CreateReservationRequest, Reservation, ApiResponse } from '@/types';

const request: CreateReservationRequest = {
  guestName: 'John Doe',
  guestEmail: 'john@example.com',
  guestPhone: '+1234567890',
  roomType: 'Deluxe Suite',
  checkIn: '2025-11-01',
  checkOut: '2025-11-05',
  numberOfGuests: 2,
  source: 'Direct',
};

const response: ApiResponse<Reservation> = await createReservation(request);
```

### Update Room Status

```typescript
import { UpdateRoomStatusRequest } from '@/types';

const request: UpdateRoomStatusRequest = {
  roomNumber: '101',
  status: 'maintenance',
  reason: 'AC repair',
};
```

---

## Redux Types

### Store Types

```typescript
import { RootState, AppDispatch } from '@/types';
import { useAppSelector, useAppDispatch } from '@/store/hooks';

// In component
const dispatch = useAppDispatch();
const guests = useAppSelector((state: RootState) => state.guests.guests);
```

### Slice State Types

```typescript
import { Room, Guest, Reservation } from '@/types';

// These are already defined in Redux slices
interface RoomsState {
  rooms: Room[];
}

interface GuestsState {
  guests: Guest[];
  checkedInGuests: Guest[];
}

interface ReservationsState {
  reservations: Reservation[];
}
```

---

## Common Error Fixes

### Error: Property does not exist

```typescript
// ❌ Error
const value = guest.xyz;

// ✅ Fix: Check type definition
console.log(guest.name); // Use existing property
```

### Error: Type 'X' is not assignable to type 'Y'

```typescript
// ❌ Error
const status: RoomStatus = 'available-soon';

// ✅ Fix: Use valid enum value
const status: RoomStatus = 'available';
```

### Error: Object is possibly 'null'

```typescript
// ❌ Error
const name = guest.name.toUpperCase();

// ✅ Fix: Use optional chaining
const name = guest?.name?.toUpperCase();

// ✅ Or null check
if (guest && guest.name) {
  const name = guest.name.toUpperCase();
}
```

### Error: Argument of type 'unknown'

```typescript
// ❌ Error
function handle(error: unknown) {
  console.log(error.message);
}

// ✅ Fix: Use type guard
function handle(error: unknown) {
  if (isAppError(error)) {
    console.log(error.message);
  }
}
```

---

## Best Practices

✅ **Always import from `@/types`**
✅ **Use explicit types for component props**
✅ **Leverage type inference when obvious**
✅ **Use type guards for narrowing**
✅ **Avoid `any`, use `unknown` instead**
✅ **Use union types for status fields**
✅ **Use `Partial<T>` for update functions**

---

## Additional Resources

- [Full TypeScript Setup Documentation](./TYPESCRIPT-SETUP.md)
- [Form Validation Setup](./FORM-VALIDATION-SETUP.md)
- [Redux Migration Guide](./REDUX-MIGRATION-COMPLETE.md)
