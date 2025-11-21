/**
 * Central Type Definitions Export for Aiyra PMS
 * Import all types from this file for type safety across the application
 * 
 * @example
 * import { Guest, Room, Reservation, DashboardProps } from '@/types';
 */

import type { AppError } from './utils';

// ============================================================================
// MODELS - Core Business Entities
// ============================================================================

export type {
  // Room Types
  Room,
  RoomType,
  RoomStatus,
  HousekeepingStatus,
  
  // Guest Types
  Guest,
  GuestProfile,
  GuestStatus,
  VisitHistory,
  
  // Reservation Types
  Reservation,
  DetailedReservation,
  ReservationStatus,
  BookingSource,
  
  // Rate Types
  RateCard,
  RoomTypeRates,
  RateUpdate,
  SeasonalRate,
  SyncStatus,
  
  // Housekeeping Types
  HousekeepingTask,
  TaskStatus,
  TaskPriority,
  MaintenanceRequest,
  MaintenancePriority,
  MaintenanceStatus,
  
  // Dashboard Types
  DashboardMetrics,
  RevenueDataPoint,
  BookingSourceData,
  HotelPerformance,
  
  // Inventory Types
  InventoryItem,
  InventoryTransaction,
  
  // User & Admin Types
  User,
  UserRole,
  UserStatus,
  HotelSettings,
  IntegrationConfig,
  
  // Audit Types
  AuditLog,
  AuditAction,
  
  // Report Types
  OccupancyReport,
  RevenueReport,
  GuestReport,
} from './models';

// ============================================================================
// API - Request & Response Types
// ============================================================================

export type {
  // Common API Types
  ApiResponse,
  ApiError,
  PaginatedResponse,
  ApiRequestConfig,
  
  // Authentication
  LoginRequest,
  LoginResponse,
  RefreshTokenRequest,
  RefreshTokenResponse,
  LogoutRequest,
  PasswordResetRequest,
  PasswordResetConfirmRequest,
  
  // Guest API
  CreateGuestRequest,
  UpdateGuestRequest,
  GetGuestsRequest,
  CheckInGuestRequest,
  CheckOutGuestRequest,
  
  // Reservation API
  CreateReservationRequest,
  UpdateReservationRequest,
  GetReservationsRequest,
  CancelReservationRequest,
  ConfirmReservationRequest,
  
  // Room API
  CreateRoomRequest,
  UpdateRoomRequest,
  UpdateRoomStatusRequest,
  GetRoomsRequest,
  AssignRoomRequest,
  RoomAvailabilityRequest,
  RoomAvailabilityResponse,
  
  // Rate API
  UpdateRateRequest,
  BulkUpdateRateRequest,
  GetRatesRequest,
  SyncRatesRequest,
  SyncRatesResponse,
  
  // Housekeeping API
  CreateHousekeepingTaskRequest,
  UpdateHousekeepingTaskRequest,
  GetHousekeepingTasksRequest,
  CreateMaintenanceRequest,
  UpdateMaintenanceRequest,
  
  // Dashboard & Reports API
  GetDashboardMetricsRequest,
  GetRevenueReportRequest,
  GetOccupancyReportRequest,
  ExportReportRequest,
  ExportReportResponse,
  
  // Integration API
  CreateIntegrationRequest,
  UpdateIntegrationRequest,
  TestIntegrationRequest,
  TestIntegrationResponse,
  SyncIntegrationRequest,
  SyncIntegrationResponse,
  
  // Audit API
  GetAuditLogsRequest,
  CreateAuditLogRequest,
  
  // Channel Manager
  ChannelManagerReservation,
  ChannelManagerInventoryUpdate,
  ChannelManagerRateUpdate,
  
  // Webhooks
  WebhookPayload,
  ReservationWebhookPayload,
  RateWebhookPayload,
  InventoryWebhookPayload,
} from './api';

// ============================================================================
// COMPONENTS - Component Props
// ============================================================================

export type {
  // Layout Components
  AppLayoutProps,
  SidebarProps,
  HeaderProps,
  
  // Dashboard Components
  DashboardProps,
  MetricsCardProps,
  RevenueChartProps,
  BookingSourcesChartProps,
  OccupancyGaugeProps,
  
  // Front Desk Components
  FrontDeskProps,
  CheckInFlowProps,
  RoomGridProps,
  RoomCardProps,
  GuestListProps,
  GuestCardProps,
  
  // Reservation Components
  ReservationListProps,
  ReservationCardProps,
  ReservationFormProps,
  ReservationCalendarProps,
  
  // Rates Components
  RatesProps,
  RateTableProps,
  RateCardProps,
  RateHistoryProps,
  BulkRateUpdateDialogProps,
  
  // Housekeeping Components
  HousekeepingProps,
  HousekeepingBoardProps,
  TaskCardProps,
  MaintenanceListProps,
  MaintenanceCardProps,
  MaintenanceFormProps,
  
  // Reports Components
  ReportsProps,
  ReportFiltersProps,
  ReportFilters,
  ExportButtonProps,
  
  // Administration Components
  AdministrationProps,
  UserManagementProps,
  UserFormProps,
  IntegrationListProps,
  IntegrationCardProps,
  IntegrationConfigDialogProps,
  HotelSettingsFormProps,
  
  // AI Assistant Components
  AiyraAssistantProps,
  ChatMessageProps,
  QuickActionsProps,
  
  // Form Components
  FormFieldProps,
  SelectFieldProps,
  DateRangePickerProps,
  
  // Dialog Components
  ConfirmDialogProps,
  NotificationProps,
  
  // Table Components
  DataTableProps,
  DataTableColumn,
  
  // Utility Components
  LoadingSpinnerProps,
  EmptyStateProps,
  ErrorBoundaryProps,
  ToastProps,
} from './components';

// ============================================================================
// FORMS - Form Data & Validation
// ============================================================================

export type {
  // Basic Form Types
  CheckInFormData,
  LoginFormData,
  GuestFormData,
  RateUpdateFormData,
  ReservationFormData,
  MaintenanceRequestFormData,
  UserProfileFormData,
  
  // Additional Form Types
  RoomAssignmentFormData,
  BulkRateUpdateFormData,
  SeasonalRateFormData,
  RoomBlockFormData,
  InventoryItemFormData,
  InventoryTransactionFormData,
  IntegrationConfigFormData,
  HotelSettingsFormData,
  UserCreateFormData,
  TaskAssignmentFormData,
  FeedbackFormData,
  DiscountFormData,
  PaymentFormData,
  RefundFormData,
  SearchFiltersFormData,
  ExportFormData,
  NotificationSettingsFormData,
  
  // Form State Types
  FormState,
  FormFieldState,
  FormValidationResult,
  
  // Form Handler Types
  FormSubmitHandler,
  FormChangeHandler,
  FormValidationHandler,
  FormResetHandler,
  
  // Step Form Types
  FormStep,
  StepFormState,
  CheckInStepFormData,
  ReservationStepFormData,
  
  // Validation Types
  ValidationError,
  FormErrors,
  
  // Auto-Complete Types
  AutoCompleteOption,
  GuestAutoCompleteData,
  RoomAutoCompleteData,
} from './forms';

// ============================================================================
// UTILITIES - Helper Types
// ============================================================================

export type {
  // Common Utility Types
  DeepPartial,
  DeepRequired,
  PartialBy,
  RequiredBy,
  KeysOfType,
  Diff,
  Filter,
  Nullable,
  Merge,
  StringKeys,
  
  // Async Types
  AsyncState,
  AsyncResult,
  AsyncFunction,
  Callback,
  EventHandler,
  
  // Pagination Types
  PaginationParams,
  PaginatedData,
  CursorPaginationParams,
  CursorPaginatedData,
  
  // Sorting & Filtering
  SortConfig,
  FilterConfig,
  SearchParams,
  QueryParams,
  
  // Date & Time Types
  DateString,
  DateTimeString,
  TimeString,
  DateRange,
  DateTimeRange,
  TimeRange,
  DatePeriod,
  
  // Money & Currency
  Money,
  MoneyRange,
  CurrencyCode,
  
  // Selection Types
  SelectionState,
  SelectionMode,
  
  // Validation Types
  ValidationRule,
  FieldValidation,
  
  // Permission Types
  Permission,
  PermissionSet,
  PermissionCheck,
  
  // Notification Types
  NotificationType,
  Notification,
  NotificationPreferences,
  
  // Theme Types
  ColorScheme,
  ThemeColor,
  ThemeConfig,
  
  // Export Types
  ExportFormat,
  ExportConfig,
  ExportProgress,
  
  // WebSocket Types
  WebSocketStatus,
  WebSocketMessage,
  WebSocketConfig,
  
  // Storage Types
  StorageType,
  StorageItem,
  
  // Feature Flag Types
  FeatureFlag,
  FeatureFlags,
  
  // Analytics Types
  AnalyticsEvent,
  AnalyticsEventData,
  
  // Error Types
  ErrorCode,
  AppError,
  ErrorHandler,
  
  // Locale Types
  Locale,
  LocaleConfig,
  
  // Generic Helper Types
  TypeGuard,
} from './utils';

// ============================================================================
// COMMON TYPES
// ============================================================================

export type {
  HotelData,
  IconComponent,
  IconMap,
  GuestCheckInData,
  FormFieldValue,
  FormSubmitData,
  SelectedRoom,
  CheckInCompleteCallback,
  LoginCallback,
  UserData,
  NavigationItem,
  NavigationStep,
  RateUpdateData,
  HotelSettingsData,
  ReservationSubmitData,
  MaintenanceSubmitData,
  UserFormData,
  IntegrationConfigData,
  BulkUpdateData,
  UnknownRecord,
} from './common';

// ============================================================================
// REDUX STORE TYPES
// ============================================================================

// Re-export Redux types from the store
export type { RootState, AppDispatch } from '../store';

// ============================================================================
// COMMON TYPE GUARDS
// ============================================================================

/**
 * Type guard to check if value is not null or undefined
 */
export function isDefined<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined;
}

/**
 * Type guard to check if value is a string
 */
export function isString(value: unknown): value is string {
  return typeof value === 'string';
}

/**
 * Type guard to check if value is a number
 */
export function isNumber(value: unknown): value is number {
  return typeof value === 'number' && !isNaN(value);
}

/**
 * Type guard to check if value is an array
 */
export function isArray<T>(value: unknown): value is T[] {
  return Array.isArray(value);
}

/**
 * Type guard to check if value is an object
 */
export function isObject(value: unknown): value is Record<string, any> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Type guard to check if error is an AppError
 */
export function isAppError(error: unknown): error is AppError {
  return isObject(error) && 'code' in error && 'message' in error;
}

// ============================================================================
// TYPE ASSERTION HELPERS
// ============================================================================

/**
 * Assert that a value is defined (throws if not)
 */
export function assertDefined<T>(
  value: T | null | undefined,
  message = 'Value must be defined'
): asserts value is T {
  if (!isDefined(value)) {
    throw new Error(message);
  }
}

/**
 * Assert that a value is a string (throws if not)
 */
export function assertString(value: unknown, message = 'Value must be a string'): asserts value is string {
  if (!isString(value)) {
    throw new Error(message);
  }
}

/**
 * Assert that a value is a number (throws if not)
 */
export function assertNumber(value: unknown, message = 'Value must be a number'): asserts value is number {
  if (!isNumber(value)) {
    throw new Error(message);
  }
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Create a typed object with only the specified keys
 */
export function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  const result = {} as Pick<T, K>;
  keys.forEach(key => {
    if (key in obj) {
      result[key] = obj[key];
    }
  });
  return result;
}

/**
 * Create a typed object excluding the specified keys
 */
export function omit<T extends object, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> {
  const result = { ...obj };
  keys.forEach(key => {
    delete result[key];
  });
  return result;
}

/**
 * Type-safe Object.keys
 */
export function typedKeys<T extends object>(obj: T): (keyof T)[] {
  return Object.keys(obj) as (keyof T)[];
}

/**
 * Type-safe Object.entries
 */
export function typedEntries<T extends object>(obj: T): [keyof T, T[keyof T]][] {
  return Object.entries(obj) as [keyof T, T[keyof T]][];
}
