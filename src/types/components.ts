/**
 * Component Props Types for Aiyra PMS
 * These types define the props for React components
 */

import type { ReactNode, ErrorInfo } from 'react';
import type {
  Room,
  Guest,
  Reservation,
  HousekeepingTask,
  MaintenanceRequest,
  RoomTypeRates,
  DashboardMetrics,
  RevenueDataPoint,
  BookingSourceData,
  User,
  IntegrationConfig,
  AuditLog,
} from './models';

// ============================================================================
// LAYOUT COMPONENT PROPS
// ============================================================================

export interface AppLayoutProps {
  children: ReactNode;
  currentView: string;
  onNavigate: (view: string) => void;
  hotelName: string;
  userName: string;
}

export interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

export interface HeaderProps {
  title: string;
  userName: string;
  userRole: string;
  onLogout: () => void;
  showNotifications?: boolean;
  notificationCount?: number;
}

// ============================================================================
// DASHBOARD COMPONENT PROPS
// ============================================================================

export interface DashboardProps {
  hotelData?: {
    name: string;
    totalRooms: number;
    checkInTime: string;
    checkOutTime: string;
  };
}

export interface MetricsCardProps {
  title: string;
  value: number | string;
  icon: ReactNode;
  trend?: {
    value: number;
    direction: 'up' | 'down';
    label: string;
  };
  color?: string;
  onClick?: () => void;
}

export interface RevenueChartProps {
  data: RevenueDataPoint[];
  height?: number;
  showTarget?: boolean;
  showGrowth?: boolean;
}

export interface BookingSourcesChartProps {
  data: BookingSourceData[];
  type?: 'pie' | 'bar' | 'donut';
}

export interface OccupancyGaugeProps {
  occupancyRate: number;
  target?: number;
  size?: 'sm' | 'md' | 'lg';
}

// ============================================================================
// FRONT DESK COMPONENT PROPS
// ============================================================================

export interface FrontDeskProps {
  hotelData?: {
    name: string;
    location?: string;
    rooms?: number;
    totalRooms?: number;
  };
}

export interface CheckInFlowProps {
  isOpen: boolean;
  onClose: () => void;
  selectedRoom?: Room;
  onCheckInComplete?: (guest: Guest) => void;
}

export interface RoomGridProps {
  rooms: Room[];
  onRoomClick: (room: Room) => void;
  selectedRoom?: Room;
  viewMode?: 'grid' | 'list' | 'layout';
  filterStatus?: Room['status'];
  filterFloor?: number;
}

export interface RoomCardProps {
  room: Room;
  onClick: () => void;
  selected?: boolean;
  showDetails?: boolean;
  compact?: boolean;
}

export interface GuestListProps {
  guests: Guest[];
  onGuestClick?: (guest: Guest) => void;
  showCheckOut?: boolean;
  searchQuery?: string;
  filterStatus?: Guest['status'];
}

export interface GuestCardProps {
  guest: Guest;
  onClick?: () => void;
  showActions?: boolean;
  onCheckOut?: (guestId: string) => void;
}

// ============================================================================
// RESERVATION COMPONENT PROPS
// ============================================================================

export interface ReservationListProps {
  reservations: Reservation[];
  onReservationClick?: (reservation: Reservation) => void;
  onConfirm?: (reservationId: string) => void;
  onCancel?: (reservationId: string) => void;
  filterStatus?: Reservation['status'];
  searchQuery?: string;
}

export interface ReservationCardProps {
  reservation: Reservation;
  onClick?: () => void;
  showActions?: boolean;
  onConfirm?: (id: string) => void;
  onCancel?: (id: string) => void;
  onCheckIn?: (id: string) => void;
}

export interface ReservationFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Partial<Reservation>) => void;
  initialData?: Partial<Reservation>;
  availableRooms?: Room[];
}

export interface ReservationCalendarProps {
  reservations: Reservation[];
  rooms: Room[];
  onDateClick?: (date: Date) => void;
  onReservationClick?: (reservation: Reservation) => void;
  viewMode?: 'month' | 'week' | 'day';
}

// ============================================================================
// RATES COMPONENT PROPS
// ============================================================================

export interface RatesProps {
  hotelData?: {
    name: string;
    location?: string;
    rooms?: number;
  };
}

export interface RateTableProps {
  roomTypeRates: RoomTypeRates[];
  onUpdateRate?: (roomType: string, channel: string, newRate: number) => void;
  onBulkUpdate?: (roomType: string, newRate: number) => void;
  editable?: boolean;
}

export interface RateCardProps {
  roomType: string;
  channel: string;
  rate: number;
  lastUpdated: string;
  syncStatus: 'synced' | 'syncing' | 'error';
  onUpdate?: (newRate: number) => void;
  editable?: boolean;
}

import type { RateUpdate } from './models';

export interface RateHistoryProps {
  updates: RateUpdate[];
  limit?: number;
}

export interface BulkRateUpdateDialogProps {
  isOpen: boolean;
  onClose: () => void;
  roomTypes: string[];
  onSubmit: (data: { roomTypes: string[]; rate?: number; percentage?: number; channel?: string }) => void;
}

// ============================================================================
// HOUSEKEEPING COMPONENT PROPS
// ============================================================================

export interface HousekeepingProps {
  hotelData?: {
    name: string;
    location?: string;
    rooms?: number;
  };
}

export interface HousekeepingBoardProps {
  tasks: HousekeepingTask[];
  onTaskUpdate?: (taskId: string, status: HousekeepingTask['status']) => void;
  onTaskAssign?: (taskId: string, assignee: string) => void;
  groupBy?: 'status' | 'priority' | 'assignee' | 'floor';
}

export interface TaskCardProps {
  task: HousekeepingTask;
  onStatusChange?: (status: HousekeepingTask['status']) => void;
  onAssign?: (assignee: string) => void;
  draggable?: boolean;
}

export interface MaintenanceListProps {
  requests: MaintenanceRequest[];
  onRequestClick?: (request: MaintenanceRequest) => void;
  onStatusUpdate?: (requestId: string, status: MaintenanceRequest['status']) => void;
  filterPriority?: MaintenanceRequest['priority'];
  filterStatus?: MaintenanceRequest['status'];
}

export interface MaintenanceCardProps {
  request: MaintenanceRequest;
  onClick?: () => void;
  onStatusChange?: (status: MaintenanceRequest['status']) => void;
  showActions?: boolean;
}

export interface MaintenanceFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { roomNumber: string; issueType: string; priority: string; description: string }) => void;
  rooms: Room[];
}

// ============================================================================
// REPORTS COMPONENT PROPS
// ============================================================================

export interface ReportsProps {
  hotelData?: {
    name: string;
    totalRooms: number;
  };
}

export interface ReportFiltersProps {
  onFilterChange: (filters: ReportFilters) => void;
  availableFilters: string[];
}

export interface ReportFilters {
  dateFrom?: string;
  dateTo?: string;
  reportType?: string;
  groupBy?: string;
  roomType?: string;
  source?: string;
}

export interface ExportButtonProps {
  onExport: (format: 'pdf' | 'excel' | 'csv') => void;
  loading?: boolean;
  disabled?: boolean;
}

// ============================================================================
// ADMINISTRATION COMPONENT PROPS
// ============================================================================

export interface AdministrationProps {
  hotelData?: {
    name: string;
    location?: string;
    rooms?: number;
  };
}

export interface UserManagementProps {
  users: User[];
  onUserCreate?: (user: Partial<User>) => void;
  onUserUpdate?: (userId: string, updates: Partial<User>) => void;
  onUserDelete?: (userId: string) => void;
}

export interface UserFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Partial<User>) => void;
  initialData?: Partial<User>;
}

export interface IntegrationListProps {
  integrations: IntegrationConfig[];
  onIntegrationClick?: (integration: IntegrationConfig) => void;
  onTest?: (integrationId: string) => void;
  onSync?: (integrationId: string) => void;
  onToggle?: (integrationId: string, active: boolean) => void;
}

export interface IntegrationCardProps {
  integration: IntegrationConfig;
  onClick?: () => void;
  onTest?: () => void;
  onSync?: () => void;
  onToggle?: (active: boolean) => void;
}

export interface IntegrationConfigDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Partial<IntegrationConfig>) => void;
  integration?: IntegrationConfig;
  providers: Array<{
    name: string;
    type: string;
    logo?: string;
  }>;
}

export interface HotelSettingsFormProps {
  settings: {
    hotelName: string;
    address: string;
    phone: string;
    email: string;
    [key: string]: string | number | boolean | undefined;
  };
  onSave: (settings: HotelSettingsFormProps['settings']) => void;
  loading?: boolean;
}

// ============================================================================
// AI ASSISTANT COMPONENT PROPS
// ============================================================================

export interface AiyraAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  context?: {
    currentView?: string;
    selectedRoom?: Room;
    selectedGuest?: Guest;
  };
}

export interface ChatMessageProps {
  message: {
    id: string;
    content: string;
    sender: 'user' | 'assistant';
    timestamp: string;
    actions?: Array<{
      label: string;
      onClick: () => void;
    }>;
  };
}

export interface QuickActionsProps {
  actions: Array<{
    icon: ReactNode;
    label: string;
    onClick: () => void;
  }>;
}

// ============================================================================
// FORM COMPONENT PROPS
// ============================================================================

export interface FormFieldProps {
  label: string;
  name: string;
  type?: 'text' | 'email' | 'tel' | 'number' | 'date' | 'textarea' | 'select' | 'checkbox';
  placeholder?: string;
  required?: boolean;
  options?: Array<{ value: string; label: string }>;
  error?: string;
  helpText?: string;
  disabled?: boolean;
  className?: string;
}

export interface SelectFieldProps {
  label: string;
  name: string;
  options: Array<{ value: string; label: string }>;
  placeholder?: string;
  required?: boolean;
  error?: string;
  disabled?: boolean;
  multiple?: boolean;
  searchable?: boolean;
}

export interface DateRangePickerProps {
  label?: string;
  startDate: string;
  endDate: string;
  onStartDateChange: (date: string) => void;
  onEndDateChange: (date: string) => void;
  minDate?: string;
  maxDate?: string;
  error?: string;
}

// ============================================================================
// DIALOG/MODAL COMPONENT PROPS
// ============================================================================

export interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'default' | 'destructive' | 'warning';
}

export interface NotificationProps {
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
  onClose?: () => void;
}

// ============================================================================
// TABLE COMPONENT PROPS
// ============================================================================

export interface DataTableProps<T> {
  data: T[];
  columns: DataTableColumn<T>[];
  onRowClick?: (row: T) => void;
  sortable?: boolean;
  searchable?: boolean;
  pagination?: boolean;
  pageSize?: number;
  emptyMessage?: string;
  loading?: boolean;
}

export interface DataTableColumn<T> {
  key: keyof T | string;
  header: string;
  render?: (value: T[keyof T] | unknown, row: T) => ReactNode;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

// ============================================================================
// UTILITY COMPONENT PROPS
// ============================================================================

export interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  fullScreen?: boolean;
  message?: string;
}

export interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

// ErrorInfo already imported at top

export interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

export interface ToastProps {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}
