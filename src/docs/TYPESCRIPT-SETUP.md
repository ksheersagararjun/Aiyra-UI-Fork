# TypeScript Configuration & Type System Documentation

## Overview

The Aiyra PMS application is built with **strict TypeScript** to ensure type safety, better IDE support, and fewer runtime errors. This document provides a comprehensive guide to the TypeScript configuration and type system.

---

## Table of Contents

1. [TypeScript Configuration](#typescript-configuration)
2. [Type System Architecture](#type-system-architecture)
3. [Using Types in Your Code](#using-types-in-your-code)
4. [Type Categories](#type-categories)
5. [Best Practices](#best-practices)
6. [Common Patterns](#common-patterns)
7. [Troubleshooting](#troubleshooting)

---

## TypeScript Configuration

### tsconfig.json

The project uses **strict mode** with comprehensive type checking enabled:

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    // ... more strict checks
  }
}
```

### Key Features

- ✅ **Strict Null Checks**: No implicit `null` or `undefined`
- ✅ **No Implicit Any**: All variables must have explicit or inferred types
- ✅ **Strict Function Types**: Enhanced function parameter checking
- ✅ **Path Aliases**: Use `@/types/*`, `@/components/*`, etc.
- ✅ **Full ESM Support**: Modern module resolution

---

## Type System Architecture

The type system is organized into 4 main categories:

```
/types
├── index.ts          # Central export hub (import from here)
├── models.ts         # Core business entities (Room, Guest, etc.)
├── api.ts            # API request/response types
├── components.ts     # React component props
├── forms.ts          # Form data & validation
└── utils.ts          # Utility types & helpers
```

### Import Pattern

**Always import from the central index:**

```typescript
// ✅ Good - Import from central index
import { Guest, Room, DashboardProps } from '@/types';

// ❌ Bad - Don't import from individual files
import { Guest } from '@/types/models';
```

---

## Using Types in Your Code

### 1. Component Props

```typescript
import { DashboardProps, MetricsCardProps } from '@/types';

export default function Dashboard({ hotelData }: DashboardProps) {
  // Component implementation
}

function MetricsCard({ title, value, icon, trend }: MetricsCardProps) {
  // Component implementation
}
```

### 2. Redux Selectors

```typescript
import { RootState, Guest, Room } from '@/types';
import { useAppSelector } from '@/store/hooks';

function MyComponent() {
  // Type-safe selector
  const guests = useAppSelector((state: RootState) => state.guests.guests);
  const rooms = useAppSelector((state: RootState) => state.rooms.rooms);
  
  // TypeScript knows guests is Guest[] and rooms is Room[]
}
```

### 3. Form Handling

```typescript
import { CheckInFormData } from '@/types';
import { useForm } from 'react-hook-form';
import { checkInFormSchema } from '@/utils/validationSchemas';

function CheckInForm() {
  const form = useForm<CheckInFormData>({
    resolver: zodResolver(checkInFormSchema),
  });
  
  const onSubmit = (data: CheckInFormData) => {
    // data is fully typed
    console.log(data.fullName, data.email);
  };
}
```

### 4. API Calls

```typescript
import { ApiResponse, CreateReservationRequest, Reservation } from '@/types';

async function createReservation(
  request: CreateReservationRequest
): Promise<ApiResponse<Reservation>> {
  const response = await fetch('/api/reservations', {
    method: 'POST',
    body: JSON.stringify(request),
  });
  
  return response.json();
}
```

### 5. State Management

```typescript
import { AsyncState, Room } from '@/types';

function useRooms() {
  const [state, setState] = useState<AsyncState<Room[]>>({
    data: null,
    loading: true,
    error: null,
  });
  
  // Implementation
}
```

---

## Type Categories

### Core Models (`models.ts`)

Business entities representing the domain:

- **Room Types**: `Room`, `RoomType`, `RoomStatus`, `HousekeepingStatus`
- **Guest Types**: `Guest`, `GuestProfile`, `GuestStatus`, `VisitHistory`
- **Reservation Types**: `Reservation`, `DetailedReservation`, `ReservationStatus`
- **Rate Types**: `RateCard`, `RoomTypeRates`, `RateUpdate`, `SeasonalRate`
- **Housekeeping Types**: `HousekeepingTask`, `MaintenanceRequest`
- **Dashboard Types**: `DashboardMetrics`, `RevenueDataPoint`, `BookingSourceData`
- **Admin Types**: `User`, `HotelSettings`, `IntegrationConfig`, `AuditLog`

### API Types (`api.ts`)

Request and response structures for API calls:

```typescript
// Authentication
LoginRequest, LoginResponse, RefreshTokenRequest

// Guest API
CreateGuestRequest, UpdateGuestRequest, CheckInGuestRequest

// Reservation API
CreateReservationRequest, GetReservationsRequest, CancelReservationRequest

// And many more...
```

### Component Props (`components.ts`)

Props for React components:

```typescript
// Dashboard components
DashboardProps, MetricsCardProps, RevenueChartProps

// Front Desk components
FrontDeskProps, CheckInFlowProps, RoomGridProps, RoomCardProps

// And many more...
```

### Form Types (`forms.ts`)

Form data types (with Zod validation):

```typescript
// Basic forms
CheckInFormData, LoginFormData, GuestFormData

// Complex forms
CheckInStepFormData, ReservationStepFormData

// Form state
FormState<T>, FormFieldState, FormValidationResult
```

### Utility Types (`utils.ts`)

Helper types and utilities:

```typescript
// Common utilities
DeepPartial<T>, DeepRequired<T>, PartialBy<T, K>

// Async utilities
AsyncState<T>, AsyncResult<T, E>

// Pagination
PaginatedData<T>, CursorPaginatedData<T>

// And many more...
```

---

## Best Practices

### 1. Always Use Explicit Types for Props

```typescript
// ✅ Good
interface MyComponentProps {
  name: string;
  age: number;
  onSubmit: (data: FormData) => void;
}

function MyComponent({ name, age, onSubmit }: MyComponentProps) {
  // ...
}

// ❌ Bad
function MyComponent(props: any) {
  // ...
}
```

### 2. Use Type Inference When Obvious

```typescript
// ✅ Good - inference is clear
const count = 42; // number
const name = "John"; // string

// ✅ Good - explicit when needed
const data: AsyncState<Guest[]> = {
  data: null,
  loading: true,
  error: null,
};
```

### 3. Avoid `any` - Use `unknown` Instead

```typescript
// ❌ Bad
function processData(data: any) {
  return data.value; // No type safety
}

// ✅ Good
function processData(data: unknown) {
  if (isObject(data) && 'value' in data) {
    return data.value; // Type safe
  }
}
```

### 4. Use Type Guards

```typescript
import { isDefined, isString, isAppError } from '@/types';

// Type narrowing
if (isDefined(value)) {
  // TypeScript knows value is not null/undefined
}

if (isString(value)) {
  // TypeScript knows value is string
  console.log(value.toUpperCase());
}

if (isAppError(error)) {
  // TypeScript knows error has code and message
  console.log(error.code, error.message);
}
```

### 5. Leverage Union Types for Status

```typescript
// ✅ Good - exhaustive checking
type Status = 'pending' | 'success' | 'error';

function handleStatus(status: Status) {
  switch (status) {
    case 'pending':
      return 'Loading...';
    case 'success':
      return 'Done!';
    case 'error':
      return 'Error!';
    // TypeScript ensures all cases are handled
  }
}
```

### 6. Use Partial for Updates

```typescript
import { Guest, PartialBy } from '@/types';

// Update function accepts partial guest
function updateGuest(id: string, updates: Partial<Guest>) {
  // Only update provided fields
}

// Or make specific fields optional
type CreateGuestData = PartialBy<Guest, 'id' | 'createdAt'>;
```

---

## Common Patterns

### 1. Async Data Fetching

```typescript
import { AsyncState, Room } from '@/types';

function useRooms() {
  const [state, setState] = useState<AsyncState<Room[]>>({
    data: null,
    loading: true,
    error: null,
  });
  
  useEffect(() => {
    async function fetchRooms() {
      try {
        const response = await fetch('/api/rooms');
        const rooms = await response.json();
        setState({ data: rooms, loading: false, error: null });
      } catch (error) {
        setState({ data: null, loading: false, error: error as Error });
      }
    }
    
    fetchRooms();
  }, []);
  
  return state;
}
```

### 2. Paginated Lists

```typescript
import { PaginatedData, Guest } from '@/types';

function GuestList() {
  const [data, setData] = useState<PaginatedData<Guest> | null>(null);
  
  const loadPage = async (page: number) => {
    const response = await fetch(`/api/guests?page=${page}`);
    const result: PaginatedData<Guest> = await response.json();
    setData(result);
  };
  
  return (
    <div>
      {data?.items.map(guest => (
        <GuestCard key={guest.id} guest={guest} />
      ))}
      {/* Pagination controls */}
    </div>
  );
}
```

### 3. Form with Multi-Step

```typescript
import { StepFormState, CheckInStepFormData, FormStep } from '@/types';

function CheckInFlow() {
  const [formState, setFormState] = useState<StepFormState<CheckInStepFormData>>({
    currentStep: 0,
    steps: [
      { id: 'guest', title: 'Guest Info', isValid: false, isCompleted: false },
      { id: 'address', title: 'Address', isValid: false, isCompleted: false },
      { id: 'stay', title: 'Stay Details', isValid: false, isCompleted: false },
      { id: 'payment', title: 'Payment', isValid: false, isCompleted: false },
    ],
    data: {
      guestInfo: { fullName: '', email: '', phone: '' },
      address: { streetAddress: '', city: '', state: '', zipCode: '', country: '' },
      stayDetails: { checkInDate: '', checkOutDate: '', numberOfNights: 1, numberOfGuests: 1 },
      payment: { cardNumber: '', cardName: '', expiryDate: '', cvv: '' },
    },
    canGoNext: false,
    canGoPrevious: false,
  });
  
  // Implementation
}
```

### 4. Generic Data Table

```typescript
import { DataTableProps, DataTableColumn, Guest } from '@/types';

function DataTable<T>({ data, columns, onRowClick }: DataTableProps<T>) {
  return (
    <table>
      <thead>
        <tr>
          {columns.map(col => (
            <th key={String(col.key)}>{col.header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i} onClick={() => onRowClick?.(row)}>
            {columns.map(col => (
              <td key={String(col.key)}>
                {col.render ? col.render(row[col.key as keyof T], row) : String(row[col.key as keyof T])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// Usage
const columns: DataTableColumn<Guest>[] = [
  { key: 'name', header: 'Name' },
  { key: 'email', header: 'Email' },
  { key: 'roomNumber', header: 'Room' },
  { 
    key: 'status', 
    header: 'Status',
    render: (value) => <Badge>{value}</Badge>
  },
];

<DataTable data={guests} columns={columns} onRowClick={handleGuestClick} />
```

---

## Troubleshooting

### Type Error: Property does not exist

```typescript
// Error: Property 'xyz' does not exist on type 'Guest'
const value = guest.xyz;

// Solution: Check the Guest type definition
// Only use properties that exist in the type
```

### Type Error: Type 'X' is not assignable to type 'Y'

```typescript
// Error: Type 'string' is not assignable to type 'RoomStatus'
const status: RoomStatus = 'available-soon';

// Solution: Use only valid union values
const status: RoomStatus = 'available'; // Valid values: 'available' | 'occupied' | 'maintenance' | 'dirty'
```

### Type Error: Object is possibly 'null' or 'undefined'

```typescript
// Error: Object is possibly 'null'
const name = guest.name.toUpperCase();

// Solution: Use optional chaining or null check
const name = guest?.name?.toUpperCase();
// or
if (guest && guest.name) {
  const name = guest.name.toUpperCase();
}
```

### Type Error: Argument of type 'unknown' is not assignable

```typescript
// Error when using unknown type
function processError(error: unknown) {
  console.log(error.message); // Error!
}

// Solution: Use type guards
function processError(error: unknown) {
  if (isAppError(error)) {
    console.log(error.message); // OK!
  }
}
```

---

## IDE Support

### VS Code

Install the following extensions for best TypeScript experience:

1. **TypeScript Vue Plugin** (if using Vue)
2. **ESLint**
3. **Prettier**
4. **Error Lens** - Shows TypeScript errors inline

### IntelliSense

With proper types, you get:
- ✅ Auto-completion for all properties
- ✅ Inline documentation
- ✅ Type checking as you type
- ✅ Refactoring support

---

## Migration Guide

### Migrating Existing Components

```typescript
// Before (no types)
function MyComponent(props) {
  return <div>{props.name}</div>;
}

// After (with types)
import { MyComponentProps } from '@/types';

function MyComponent({ name }: MyComponentProps) {
  return <div>{name}</div>;
}
```

### Adding Types to Redux Slices

All Redux slices already have proper types. When creating new slices:

```typescript
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface MyEntity {
  id: string;
  name: string;
  // ... other fields
}

interface MyState {
  entities: MyEntity[];
}

const initialState: MyState = {
  entities: [],
};

const mySlice = createSlice({
  name: 'mySlice',
  initialState,
  reducers: {
    addEntity: (state, action: PayloadAction<MyEntity>) => {
      state.entities.push(action.payload);
    },
  },
});
```

---

## Summary

✅ **Strict TypeScript** enabled across the entire codebase  
✅ **Comprehensive type definitions** for all entities  
✅ **Type-safe Redux** with proper state types  
✅ **Form validation** with Zod + TypeScript  
✅ **API types** for request/response structures  
✅ **Component props** fully typed  
✅ **Utility types** for common patterns  

**Remember:** Always import types from `@/types` and leverage TypeScript's type system for maximum safety and developer experience!

---

## Related Documentation

- [Form Validation Setup](./FORM-VALIDATION-SETUP.md)
- [Redux Migration Guide](./REDUX-MIGRATION-COMPLETE.md)
- [Validation Quick Start](./VALIDATION-QUICK-START.md)
