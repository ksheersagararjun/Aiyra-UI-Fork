# TypeScript Implementation Checklist

Use this checklist when creating or updating components to ensure proper TypeScript usage.

---

## ✅ Component Creation Checklist

### 1. Import Types Correctly

```typescript
// ✅ CORRECT - Import from central index
import { DashboardProps, Guest, Room } from '@/types';

// ❌ WRONG - Don't import from individual files
import { Guest } from '@/types/models';
```

- [ ] Import types from `@/types` only
- [ ] Import necessary Redux types (`RootState`, `AppDispatch`)
- [ ] Import specific form data types if using forms

### 2. Define Component Props

```typescript
// ✅ CORRECT - Use existing prop type or create new one
import { DashboardProps } from '@/types';

export default function Dashboard({ hotelData }: DashboardProps) {
  // Implementation
}

// ✅ CORRECT - Create inline props if not in types/components.ts
interface MyComponentProps {
  title: string;
  onSave: (data: FormData) => void;
  optional?: number;
}

function MyComponent({ title, onSave, optional }: MyComponentProps) {
  // Implementation
}

// ❌ WRONG - No types
function MyComponent(props: any) {
  // Implementation
}
```

- [ ] Component has typed props
- [ ] Props use existing types from `@/types` when available
- [ ] Optional props marked with `?`
- [ ] Callback functions have typed parameters

### 3. Redux Integration

```typescript
// ✅ CORRECT - Typed selectors
import { RootState, Guest } from '@/types';
import { useAppSelector, useAppDispatch } from '@/store/hooks';

const guests: Guest[] = useAppSelector((state: RootState) => state.guests.guests);
const dispatch = useAppDispatch();

// ❌ WRONG - No types
const guests = useAppSelector(state => state.guests.guests);
```

- [ ] Use `useAppSelector` with `RootState` type
- [ ] Use `useAppDispatch` instead of plain `useDispatch`
- [ ] Selector results have explicit types when not obvious

### 4. State Management

```typescript
// ✅ CORRECT - Typed state
import { AsyncState, Room } from '@/types';

const [state, setState] = useState<AsyncState<Room[]>>({
  data: null,
  loading: true,
  error: null,
});

// ✅ CORRECT - Simple types can use inference
const [count, setCount] = useState(0); // Inferred as number
const [name, setName] = useState(''); // Inferred as string

// ❌ WRONG - Complex types without explicit typing
const [state, setState] = useState({
  data: null,
  loading: true,
  error: null,
});
```

- [ ] Complex state has explicit types
- [ ] Use utility types (`AsyncState`, `PaginatedData`, etc.) when applicable
- [ ] Simple state can rely on inference

### 5. Form Handling

```typescript
// ✅ CORRECT - Typed forms with validation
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

// ❌ WRONG - No form types
const form = useForm();
const onSubmit = (data: any) => {
  // data is not typed
};
```

- [ ] Form uses typed data from `@/types`
- [ ] Form validation schema matches type
- [ ] Submit handler has typed parameter

### 6. API Calls

```typescript
// ✅ CORRECT - Typed API calls
import { ApiResponse, CreateGuestRequest, Guest } from '@/types';

async function createGuest(
  request: CreateGuestRequest
): Promise<ApiResponse<Guest>> {
  const response = await fetch('/api/guests', {
    method: 'POST',
    body: JSON.stringify(request),
  });
  return response.json();
}

// ❌ WRONG - No types
async function createGuest(request) {
  const response = await fetch('/api/guests', {
    method: 'POST',
    body: JSON.stringify(request),
  });
  return response.json();
}
```

- [ ] API request parameters are typed
- [ ] API response has explicit return type
- [ ] Use `ApiResponse<T>` wrapper type
- [ ] Error handling considers `ApiError` type

### 7. Event Handlers

```typescript
// ✅ CORRECT - Typed event handlers
import { Room } from '@/types';

const handleRoomClick = (room: Room) => {
  console.log(room.number, room.status);
};

const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  // Handle submit
};

// ❌ WRONG - No types
const handleRoomClick = (room) => {
  console.log(room.number, room.status);
};
```

- [ ] Event handlers have typed parameters
- [ ] DOM events use React event types
- [ ] Custom event handlers use domain types

### 8. Type Guards Usage

```typescript
// ✅ CORRECT - Use type guards for safety
import { isDefined, isAppError } from '@/types';

if (isDefined(value)) {
  // TypeScript knows value is not null/undefined
  console.log(value.toString());
}

try {
  // ...
} catch (error) {
  if (isAppError(error)) {
    console.log(error.code, error.message);
  }
}

// ❌ WRONG - No type guards
if (value) {
  console.log(value.toString()); // Might fail
}

catch (error: any) {
  console.log(error.message); // Not type safe
}
```

- [ ] Use `isDefined()` before accessing possibly null values
- [ ] Use `isAppError()` in catch blocks
- [ ] Avoid `any` type in error handling

---

## 🔍 Code Review Checklist

### Before Submitting PR

- [ ] No `any` types (use `unknown` if needed)
- [ ] All components have typed props
- [ ] Redux selectors use `RootState`
- [ ] Forms have validation types
- [ ] API calls have return types
- [ ] Event handlers have typed parameters
- [ ] No TypeScript errors in terminal/IDE
- [ ] Used type guards where appropriate
- [ ] Imports come from `@/types` not individual files

### TypeScript Compiler Checks

Run these commands to verify:

```bash
# Check for TypeScript errors
npx tsc --noEmit

# Check for unused variables/parameters
# (already enabled in tsconfig.json)
```

Expected result: **0 errors**

---

## 🚫 Common Mistakes to Avoid

### 1. Using `any`

```typescript
// ❌ WRONG
function processData(data: any) {
  return data.value;
}

// ✅ CORRECT
function processData(data: unknown) {
  if (isObject(data) && 'value' in data) {
    return data.value;
  }
}
```

### 2. Not Typing Props

```typescript
// ❌ WRONG
function MyComponent(props) {
  return <div>{props.title}</div>;
}

// ✅ CORRECT
interface MyComponentProps {
  title: string;
}

function MyComponent({ title }: MyComponentProps) {
  return <div>{title}</div>;
}
```

### 3. Ignoring Null Checks

```typescript
// ❌ WRONG
const name = guest.name.toUpperCase();

// ✅ CORRECT
const name = guest?.name?.toUpperCase() ?? '';
// or
if (isDefined(guest?.name)) {
  const name = guest.name.toUpperCase();
}
```

### 4. Wrong Import Path

```typescript
// ❌ WRONG
import { Guest } from '../types/models';
import { DashboardProps } from '../../types/components';

// ✅ CORRECT
import { Guest, DashboardProps } from '@/types';
```

### 5. Not Using Utility Types

```typescript
// ❌ WRONG
const [data, setData] = useState({
  items: null,
  loading: true,
  error: null,
});

// ✅ CORRECT
import { AsyncState, Guest } from '@/types';

const [data, setData] = useState<AsyncState<Guest[]>>({
  data: null,
  loading: true,
  error: null,
});
```

---

## 📋 Component Template

Use this template when creating new components:

```typescript
import React, { useState, useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import {
  // Import types you need
  RootState,
  MyEntity,
  MyComponentProps,
  AsyncState,
} from '@/types';
import { Button } from './ui/button';
import { Card } from './ui/card';

// Define props if not in types/components.ts
interface MyComponentProps {
  title: string;
  onSave: (data: MyEntity) => void;
  optional?: number;
}

export default function MyComponent({ 
  title, 
  onSave, 
  optional 
}: MyComponentProps) {
  // Redux
  const dispatch = useAppDispatch();
  const entities = useAppSelector((state: RootState) => state.mySlice.entities);
  
  // Local state
  const [state, setState] = useState<AsyncState<MyEntity[]>>({
    data: null,
    loading: true,
    error: null,
  });
  
  // Effects
  useEffect(() => {
    // Implementation
  }, []);
  
  // Event handlers
  const handleClick = (entity: MyEntity) => {
    onSave(entity);
  };
  
  // Render
  return (
    <div>
      <h1>{title}</h1>
      {/* Component JSX */}
    </div>
  );
}
```

---

## 🎯 Quick Verification

Before committing, verify:

1. ✅ Run `npx tsc --noEmit` → 0 errors
2. ✅ All imports from `@/types`
3. ✅ All components have typed props
4. ✅ All forms have validation types
5. ✅ All API calls have return types
6. ✅ No `any` types used
7. ✅ Type guards used for null checks

---

## 📚 Reference Links

- [TypeScript Quick Reference](./TYPESCRIPT-QUICK-REFERENCE.md)
- [TypeScript Setup Guide](./TYPESCRIPT-SETUP.md)
- [TypeScript Examples](./TYPESCRIPT-EXAMPLES.md)
- [Form Validation](./FORM-VALIDATION-SETUP.md)

---

## ✨ Pro Tips

1. **Use VS Code IntelliSense** - Let auto-completion guide you
2. **Hover over variables** - See inferred types
3. **Use Go to Definition** - Navigate to type definitions
4. **Enable Error Lens** - See errors inline
5. **Trust the compiler** - If TypeScript complains, there's probably an issue

---

**Remember:** Strong typing = fewer bugs = better code quality! 🚀
