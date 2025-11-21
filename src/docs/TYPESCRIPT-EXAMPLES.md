# TypeScript Usage Examples

Complete examples showing how to use TypeScript across the Aiyra PMS application.

---

## Table of Contents

1. [Component Examples](#component-examples)
2. [Redux Integration](#redux-integration)
3. [Form Handling](#form-handling)
4. [API Integration](#api-integration)
5. [Custom Hooks](#custom-hooks)
6. [Utility Functions](#utility-functions)

---

## Component Examples

### Example 1: Dashboard Component with Full Types

```typescript
import React, { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { 
  DashboardProps, 
  DashboardMetrics, 
  RevenueDataPoint, 
  BookingSourceData,
  RootState 
} from '@/types';

export default function Dashboard({ hotelData }: DashboardProps) {
  // Type-safe Redux selectors
  const metrics: DashboardMetrics = useAppSelector(
    (state: RootState) => state.dashboard.metrics
  );
  
  const revenueData: RevenueDataPoint[] = useAppSelector(
    (state: RootState) => state.dashboard.revenueData
  );
  
  const bookingSources: BookingSourceData[] = useAppSelector(
    (state: RootState) => state.dashboard.bookingSources
  );

  return (
    <div className="p-6">
      <h1>Dashboard</h1>
      
      {/* Metrics cards */}
      <div className="grid grid-cols-4 gap-4">
        <MetricsCard
          title="Occupied Rooms"
          value={metrics.occupiedRooms}
          icon={<BedIcon />}
        />
        {/* More cards */}
      </div>
      
      {/* Revenue chart */}
      <RevenueChart data={revenueData} />
      
      {/* Booking sources */}
      <BookingSourcesChart data={bookingSources} />
    </div>
  );
}

// Child component with typed props
import { MetricsCardProps } from '@/types';

function MetricsCard({ title, value, icon, trend }: MetricsCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-3xl">{value}</div>
        {trend && (
          <div className={trend.direction === 'up' ? 'text-green-600' : 'text-red-600'}>
            {trend.direction === 'up' ? '↑' : '↓'} {trend.value}%
          </div>
        )}
      </CardContent>
    </Card>
  );
}
```

### Example 2: Room Grid Component

```typescript
import React, { useState } from 'react';
import { RoomGridProps, Room, RoomStatus, RootState } from '@/types';
import { useAppSelector } from '../store/hooks';

export function RoomGrid({ 
  rooms, 
  onRoomClick, 
  selectedRoom, 
  viewMode = 'grid',
  filterStatus,
  filterFloor 
}: RoomGridProps) {
  // Filter rooms based on status and floor
  const filteredRooms = rooms.filter((room: Room) => {
    if (filterStatus && room.status !== filterStatus) return false;
    if (filterFloor !== undefined && room.floor !== filterFloor) return false;
    return true;
  });

  // Group by floor
  const roomsByFloor = filteredRooms.reduce((acc: Record<number, Room[]>, room: Room) => {
    if (!acc[room.floor]) {
      acc[room.floor] = [];
    }
    acc[room.floor].push(room);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      {Object.entries(roomsByFloor).map(([floor, floorRooms]) => (
        <div key={floor}>
          <h3>Floor {floor}</h3>
          <div className="grid grid-cols-10 gap-2">
            {floorRooms.map((room: Room) => (
              <RoomCard
                key={room.id}
                room={room}
                onClick={() => onRoomClick(room)}
                selected={selectedRoom?.id === room.id}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// Room card with typed props
import { RoomCardProps } from '@/types';

function RoomCard({ room, onClick, selected }: RoomCardProps) {
  // Get status color based on room status
  const getStatusColor = (status: RoomStatus): string => {
    switch (status) {
      case 'available': return 'bg-green-500';
      case 'occupied': return 'bg-red-500';
      case 'maintenance': return 'bg-orange-500';
      case 'dirty': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <button
      onClick={onClick}
      className={`p-4 rounded ${getStatusColor(room.status)} ${
        selected ? 'ring-2 ring-blue-500' : ''
      }`}
    >
      <div className="text-white">
        <div>{room.number}</div>
        <div className="text-xs">{room.type}</div>
      </div>
    </button>
  );
}
```

### Example 3: Reservation List with Filtering

```typescript
import React, { useState, useMemo } from 'react';
import { 
  ReservationListProps, 
  Reservation, 
  ReservationStatus,
  SortConfig 
} from '@/types';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

export function ReservationList({
  reservations,
  onReservationClick,
  onConfirm,
  onCancel,
  filterStatus,
  searchQuery,
}: ReservationListProps) {
  const [sortConfig, setSortConfig] = useState<SortConfig<Reservation>>({
    field: 'checkIn',
    direction: 'asc',
  });

  // Filter and sort reservations
  const filteredReservations = useMemo(() => {
    let filtered = reservations;

    // Apply status filter
    if (filterStatus) {
      filtered = filtered.filter((r: Reservation) => r.status === filterStatus);
    }

    // Apply search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter((r: Reservation) =>
        r.guestName.toLowerCase().includes(query) ||
        r.roomNumber.toLowerCase().includes(query) ||
        r.id.toLowerCase().includes(query)
      );
    }

    // Sort
    filtered.sort((a: Reservation, b: Reservation) => {
      const aValue = a[sortConfig.field];
      const bValue = b[sortConfig.field];
      
      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [reservations, filterStatus, searchQuery, sortConfig]);

  const getStatusBadgeVariant = (status: ReservationStatus) => {
    const variants: Record<ReservationStatus, string> = {
      'pending': 'secondary',
      'confirmed': 'default',
      'checked-in': 'success',
      'checked-out': 'outline',
      'cancelled': 'destructive',
    };
    return variants[status];
  };

  return (
    <div className="space-y-2">
      {filteredReservations.map((reservation: Reservation) => (
        <ReservationCard
          key={reservation.id}
          reservation={reservation}
          onClick={() => onReservationClick?.(reservation)}
          onConfirm={onConfirm ? () => onConfirm(reservation.id) : undefined}
          onCancel={onCancel ? () => onCancel(reservation.id) : undefined}
          showActions
        />
      ))}
    </div>
  );
}

import { ReservationCardProps } from '@/types';

function ReservationCard({
  reservation,
  onClick,
  onConfirm,
  onCancel,
  showActions,
}: ReservationCardProps) {
  return (
    <div className="p-4 border rounded" onClick={onClick}>
      <div className="flex justify-between items-start">
        <div>
          <h3>{reservation.guestName}</h3>
          <p className="text-sm text-gray-600">
            Room {reservation.roomNumber} • {reservation.roomType}
          </p>
          <p className="text-sm">
            {reservation.checkIn} - {reservation.checkOut}
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Badge variant={getStatusBadgeVariant(reservation.status)}>
            {reservation.status}
          </Badge>
          
          {showActions && reservation.status === 'pending' && (
            <>
              <Button size="sm" onClick={(e) => { e.stopPropagation(); onConfirm?.(); }}>
                Confirm
              </Button>
              <Button 
                size="sm" 
                variant="destructive"
                onClick={(e) => { e.stopPropagation(); onCancel?.(); }}
              >
                Cancel
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
```

---

## Redux Integration

### Example 4: Type-Safe Redux Hooks

```typescript
// store/hooks.ts (already created, showing usage)
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { 
  RootState, 
  AppDispatch, 
  Guest, 
  Room, 
  Reservation 
} from '@/types';
import { 
  checkInGuest, 
  checkOutGuest 
} from '../store/slices/guestsSlice';

function MyComponent() {
  const dispatch: AppDispatch = useAppDispatch();
  
  // Type-safe selectors
  const guests: Guest[] = useAppSelector(
    (state: RootState) => state.guests.checkedInGuests
  );
  
  const rooms: Room[] = useAppSelector(
    (state: RootState) => state.rooms.rooms
  );
  
  const reservations: Reservation[] = useAppSelector(
    (state: RootState) => state.reservations.reservations
  );

  // Type-safe actions
  const handleCheckIn = (guest: Guest) => {
    dispatch(checkInGuest(guest));
  };

  const handleCheckOut = (guestId: string) => {
    dispatch(checkOutGuest(guestId));
  };

  return (
    <div>
      {/* Component JSX */}
    </div>
  );
}
```

### Example 5: Creating a New Redux Slice with Full Types

```typescript
// store/slices/inventorySlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { InventoryItem, InventoryTransaction } from '@/types';

interface InventoryState {
  items: InventoryItem[];
  transactions: InventoryTransaction[];
  lowStockItems: InventoryItem[];
}

const initialState: InventoryState = {
  items: [],
  transactions: [],
  lowStockItems: [],
};

const inventorySlice = createSlice({
  name: 'inventory',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<InventoryItem>) => {
      state.items.push(action.payload);
      
      // Check if low stock
      if (action.payload.quantity <= action.payload.reorderLevel) {
        state.lowStockItems.push(action.payload);
      }
    },
    
    updateItemQuantity: (
      state, 
      action: PayloadAction<{ itemId: string; quantity: number }>
    ) => {
      const item = state.items.find(i => i.id === action.payload.itemId);
      if (item) {
        item.quantity = action.payload.quantity;
        
        // Update low stock list
        const isLowStock = item.quantity <= item.reorderLevel;
        const inLowStockList = state.lowStockItems.some(i => i.id === item.id);
        
        if (isLowStock && !inLowStockList) {
          state.lowStockItems.push(item);
        } else if (!isLowStock && inLowStockList) {
          state.lowStockItems = state.lowStockItems.filter(i => i.id !== item.id);
        }
      }
    },
    
    addTransaction: (state, action: PayloadAction<InventoryTransaction>) => {
      state.transactions.push(action.payload);
      
      // Update item quantity based on transaction
      const item = state.items.find(i => i.id === action.payload.itemId);
      if (item) {
        switch (action.payload.type) {
          case 'purchase':
            item.quantity += action.payload.quantity;
            break;
          case 'usage':
            item.quantity -= action.payload.quantity;
            break;
          case 'adjustment':
            item.quantity = action.payload.quantity;
            break;
        }
        
        // Check low stock
        const isLowStock = item.quantity <= item.reorderLevel;
        const inLowStockList = state.lowStockItems.some(i => i.id === item.id);
        
        if (isLowStock && !inLowStockList) {
          state.lowStockItems.push(item);
        } else if (!isLowStock && inLowStockList) {
          state.lowStockItems = state.lowStockItems.filter(i => i.id !== item.id);
        }
      }
    },
  },
});

export const { addItem, updateItemQuantity, addTransaction } = inventorySlice.actions;
export default inventorySlice.reducer;
```

---

## Form Handling

### Example 6: Check-In Form with Validation

```typescript
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckInFormData, Guest } from '@/types';
import { checkInFormSchema } from '@/utils/validationSchemas';
import { useAppDispatch } from '@/store/hooks';
import { checkInGuest } from '@/store/slices/guestsSlice';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface CheckInFormProps {
  onSuccess: (guest: Guest) => void;
  onCancel: () => void;
}

export function CheckInForm({ onSuccess, onCancel }: CheckInFormProps) {
  const dispatch = useAppDispatch();
  
  const form = useForm<CheckInFormData>({
    resolver: zodResolver(checkInFormSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      streetAddress: '',
      city: '',
      state: '',
      zipCode: '',
      country: '',
      checkInDate: new Date().toISOString().split('T')[0],
      checkOutDate: '',
      numberOfNights: 1,
      numberOfGuests: 1,
      cardNumber: '',
      cardName: '',
      expiryDate: '',
      cvv: '',
    },
  });

  const onSubmit = (data: CheckInFormData) => {
    // Create guest object
    const guest: Guest = {
      id: `guest-${Date.now()}`,
      name: data.fullName,
      email: data.email,
      phone: data.phone,
      roomNumber: '101', // This would come from room selection
      checkIn: data.checkInDate,
      checkOut: data.checkOutDate,
      address: `${data.streetAddress}, ${data.city}, ${data.state} ${data.zipCode}`,
      specialRequests: data.specialRequests,
      status: 'checked-in',
      totalAmount: 0, // Calculate based on room rate
      paymentMethod: 'card',
    };

    // Dispatch to Redux
    dispatch(checkInGuest(guest));
    
    // Call success callback
    onSuccess(guest);
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      {/* Guest Information */}
      <div>
        <Label htmlFor="fullName">Full Name *</Label>
        <Input
          id="fullName"
          {...form.register('fullName')}
          error={form.formState.errors.fullName?.message}
        />
      </div>

      <div>
        <Label htmlFor="email">Email *</Label>
        <Input
          id="email"
          type="email"
          {...form.register('email')}
          error={form.formState.errors.email?.message}
        />
      </div>

      <div>
        <Label htmlFor="phone">Phone *</Label>
        <Input
          id="phone"
          type="tel"
          {...form.register('phone')}
          error={form.formState.errors.phone?.message}
        />
      </div>

      {/* More form fields... */}

      <div className="flex gap-2">
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? 'Checking in...' : 'Check In'}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
```

---

## API Integration

### Example 7: Type-Safe API Client

```typescript
// utils/apiClient.ts
import {
  ApiResponse,
  ApiError,
  ApiRequestConfig,
  CreateReservationRequest,
  Reservation,
  Guest,
  Room,
} from '@/types';

class ApiClient {
  private baseUrl: string;
  private headers: Record<string, string>;

  constructor(baseUrl: string = '/api') {
    this.baseUrl = baseUrl;
    this.headers = {
      'Content-Type': 'application/json',
    };
  }

  private async request<T>(config: ApiRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${this.baseUrl}${config.endpoint}`, {
        method: config.method,
        headers: { ...this.headers, ...config.headers },
        body: config.body ? JSON.stringify(config.body) : undefined,
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: data as ApiError,
          timestamp: new Date().toISOString(),
        };
      }

      return {
        success: true,
        data,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'NETWORK_ERROR',
          message: 'Network error occurred',
          details: error,
        },
        timestamp: new Date().toISOString(),
      };
    }
  }

  // Reservations
  async createReservation(
    data: CreateReservationRequest
  ): Promise<ApiResponse<Reservation>> {
    return this.request<Reservation>({
      method: 'POST',
      endpoint: '/reservations',
      body: data,
    });
  }

  async getReservations(): Promise<ApiResponse<Reservation[]>> {
    return this.request<Reservation[]>({
      method: 'GET',
      endpoint: '/reservations',
    });
  }

  async cancelReservation(id: string): Promise<ApiResponse<void>> {
    return this.request<void>({
      method: 'DELETE',
      endpoint: `/reservations/${id}`,
    });
  }

  // Guests
  async checkInGuest(data: CheckInGuestRequest): Promise<ApiResponse<Guest>> {
    return this.request<Guest>({
      method: 'POST',
      endpoint: '/guests/check-in',
      body: data,
    });
  }

  async checkOutGuest(guestId: string): Promise<ApiResponse<void>> {
    return this.request<void>({
      method: 'POST',
      endpoint: `/guests/${guestId}/check-out`,
    });
  }

  // Rooms
  async getRooms(): Promise<ApiResponse<Room[]>> {
    return this.request<Room[]>({
      method: 'GET',
      endpoint: '/rooms',
    });
  }

  async updateRoomStatus(
    roomNumber: string,
    status: Room['status']
  ): Promise<ApiResponse<Room>> {
    return this.request<Room>({
      method: 'PATCH',
      endpoint: `/rooms/${roomNumber}/status`,
      body: { status },
    });
  }
}

export const apiClient = new ApiClient();
```

### Example 8: Using API Client in Component

```typescript
import React, { useEffect } from 'react';
import { apiClient } from '../utils/apiClient';
import { AsyncState, Reservation } from '@/types';

export function ReservationsList() {
  const [state, setState] = useState<AsyncState<Reservation[]>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    async function loadReservations() {
      setState(prev => ({ ...prev, loading: true }));
      
      const response = await apiClient.getReservations();
      
      if (response.success && response.data) {
        setState({
          data: response.data,
          loading: false,
          error: null,
        });
      } else {
        setState({
          data: null,
          loading: false,
          error: new Error(response.error?.message || 'Failed to load'),
        });
      }
    }

    loadReservations();
  }, []);

  if (state.loading) return <div>Loading...</div>;
  if (state.error) return <div>Error: {state.error.message}</div>;
  if (!state.data) return null;

  return (
    <div>
      {state.data.map(reservation => (
        <ReservationCard key={reservation.id} reservation={reservation} />
      ))}
    </div>
  );
}
```

---

## Custom Hooks

### Example 9: useRooms Hook with Types

```typescript
// hooks/useRooms.ts
import { useState, useEffect } from 'react';
import { AsyncState, Room, RoomStatus } from '@/types';
import { useAppSelector } from '@/store/hooks';

interface UseRoomsOptions {
  status?: RoomStatus;
  floor?: number;
  autoRefresh?: boolean;
  refreshInterval?: number;
}

interface UseRoomsReturn extends AsyncState<Room[]> {
  availableRooms: Room[];
  occupiedRooms: Room[];
  maintenanceRooms: Room[];
  dirtyRooms: Room[];
  refresh: () => void;
}

export function useRooms(options: UseRoomsOptions = {}): UseRoomsReturn {
  const rooms = useAppSelector(state => state.rooms.rooms);
  
  const [state, setState] = useState<AsyncState<Room[]>>({
    data: rooms,
    loading: false,
    error: null,
  });

  // Filter rooms
  const filteredRooms = state.data?.filter((room: Room) => {
    if (options.status && room.status !== options.status) return false;
    if (options.floor !== undefined && room.floor !== options.floor) return false;
    return true;
  }) || [];

  // Categorize rooms
  const availableRooms = filteredRooms.filter(r => r.status === 'available');
  const occupiedRooms = filteredRooms.filter(r => r.status === 'occupied');
  const maintenanceRooms = filteredRooms.filter(r => r.status === 'maintenance');
  const dirtyRooms = filteredRooms.filter(r => r.status === 'dirty');

  const refresh = () => {
    setState(prev => ({ ...prev, data: rooms }));
  };

  // Auto-refresh
  useEffect(() => {
    if (options.autoRefresh && options.refreshInterval) {
      const interval = setInterval(refresh, options.refreshInterval);
      return () => clearInterval(interval);
    }
  }, [options.autoRefresh, options.refreshInterval]);

  return {
    ...state,
    data: filteredRooms,
    availableRooms,
    occupiedRooms,
    maintenanceRooms,
    dirtyRooms,
    refresh,
  };
}
```

### Example 10: usePagination Hook

```typescript
// hooks/usePagination.ts
import { useState, useMemo } from 'react';
import { PaginationParams, PaginatedData } from '@/types';

interface UsePaginationOptions {
  initialPage?: number;
  initialPageSize?: number;
}

interface UsePaginationReturn<T> {
  paginatedData: PaginatedData<T>;
  setPage: (page: number) => void;
  setPageSize: (size: number) => void;
  nextPage: () => void;
  previousPage: () => void;
  goToFirstPage: () => void;
  goToLastPage: () => void;
}

export function usePagination<T>(
  data: T[],
  options: UsePaginationOptions = {}
): UsePaginationReturn<T> {
  const { initialPage = 1, initialPageSize = 10 } = options;
  
  const [pagination, setPagination] = useState<PaginationParams>({
    page: initialPage,
    pageSize: initialPageSize,
    total: data.length,
  });

  const paginatedData = useMemo((): PaginatedData<T> => {
    const startIndex = (pagination.page - 1) * pagination.pageSize;
    const endIndex = startIndex + pagination.pageSize;
    const items = data.slice(startIndex, endIndex);
    const totalPages = Math.ceil(data.length / pagination.pageSize);

    return {
      items,
      pagination: {
        page: pagination.page,
        pageSize: pagination.pageSize,
        total: data.length,
        totalPages,
        hasNext: pagination.page < totalPages,
        hasPrevious: pagination.page > 1,
      },
    };
  }, [data, pagination]);

  const setPage = (page: number) => {
    setPagination(prev => ({ ...prev, page }));
  };

  const setPageSize = (pageSize: number) => {
    setPagination(prev => ({ ...prev, pageSize, page: 1 }));
  };

  const nextPage = () => {
    if (paginatedData.pagination.hasNext) {
      setPage(pagination.page + 1);
    }
  };

  const previousPage = () => {
    if (paginatedData.pagination.hasPrevious) {
      setPage(pagination.page - 1);
    }
  };

  const goToFirstPage = () => setPage(1);
  
  const goToLastPage = () => setPage(paginatedData.pagination.totalPages);

  return {
    paginatedData,
    setPage,
    setPageSize,
    nextPage,
    previousPage,
    goToFirstPage,
    goToLastPage,
  };
}
```

---

## Utility Functions

### Example 11: Type-Safe Formatters

```typescript
// utils/formatters.ts
import { Money, DateString, TimeString } from '@/types';

export function formatMoney(money: Money): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: money.currency,
  }).format(money.amount);
}

export function formatDate(date: DateString): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatTime(time: TimeString): string {
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minutes} ${ampm}`;
}

export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}
```

---

This comprehensive guide shows real-world examples of using TypeScript throughout the Aiyra PMS application!
