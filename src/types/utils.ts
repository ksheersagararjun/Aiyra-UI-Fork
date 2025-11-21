/**
 * Utility Types for Aiyra PMS
 * Common utility types and helpers
 */

// ============================================================================
// COMMON UTILITY TYPES
// ============================================================================

/**
 * Make all properties optional recursively
 */
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

/**
 * Make all properties required recursively
 */
export type DeepRequired<T> = {
  [P in keyof T]-?: T[P] extends object ? DeepRequired<T[P]> : T[P];
};

/**
 * Make specific keys optional
 */
export type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/**
 * Make specific keys required
 */
export type RequiredBy<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

/**
 * Extract keys of type T that have values of type V
 */
export type KeysOfType<T, V> = {
  [K in keyof T]: T[K] extends V ? K : never;
}[keyof T];

/**
 * Exclude keys from T that exist in U
 */
export type Diff<T, U> = T extends U ? never : T;

/**
 * Extract keys from T that don't exist in U
 */
export type Filter<T, U> = T extends U ? T : never;

/**
 * Make all properties nullable
 */
export type Nullable<T> = {
  [P in keyof T]: T[P] | null;
};

/**
 * Make all properties non-nullable
 */
export type NonNullable<T> = {
  [P in keyof T]: NonNullable<T[P]>;
};

/**
 * Merge two types with the second type taking precedence
 */
export type Merge<T, U> = Omit<T, keyof U> & U;

/**
 * Create a type from T with all keys K as string
 */
export type StringKeys<T> = {
  [K in keyof T]: string;
};

// ============================================================================
// ASYNC UTILITY TYPES
// ============================================================================

/**
 * Async state for data fetching
 */
export interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  timestamp?: number;
}

/**
 * Async operation result
 */
export type AsyncResult<T, E = Error> =
  | { success: true; data: T }
  | { success: false; error: E };

/**
 * Promise that resolves to type T
 */
export type AsyncFunction<T = void, Args extends unknown[] = unknown[]> = (...args: Args) => Promise<T>;

/**
 * Callback function type
 */
export type Callback<T = void> = (result: T) => void;

/**
 * Event handler type
 */
export type EventHandler<T = any> = (event: T) => void;

// ============================================================================
// PAGINATION TYPES
// ============================================================================

export interface PaginationParams {
  page: number;
  pageSize: number;
  total?: number;
}

export interface PaginatedData<T> {
  items: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

export interface CursorPaginationParams {
  cursor?: string;
  limit: number;
}

export interface CursorPaginatedData<T> {
  items: T[];
  nextCursor?: string;
  previousCursor?: string;
  hasMore: boolean;
}

// ============================================================================
// SORTING & FILTERING TYPES
// ============================================================================

export interface SortConfig<T> {
  field: keyof T;
  direction: 'asc' | 'desc';
}

export interface FilterConfig<T> {
  field: keyof T;
  operator: 'equals' | 'contains' | 'startsWith' | 'endsWith' | 'gt' | 'gte' | 'lt' | 'lte' | 'in' | 'notIn';
  value: T[keyof T] | unknown;
}

export interface SearchParams<T> {
  query?: string;
  fields?: (keyof T)[];
  caseSensitive?: boolean;
}

export interface QueryParams<T> {
  pagination?: PaginationParams;
  sort?: SortConfig<T>;
  filters?: FilterConfig<T>[];
  search?: SearchParams<T>;
}

// ============================================================================
// DATE & TIME TYPES
// ============================================================================

export type DateString = string; // ISO 8601 format: YYYY-MM-DD
export type DateTimeString = string; // ISO 8601 format: YYYY-MM-DDTHH:mm:ss.sssZ
export type TimeString = string; // HH:mm format

export interface DateRange {
  start: DateString;
  end: DateString;
}

export interface DateTimeRange {
  start: DateTimeString;
  end: DateTimeString;
}

export interface TimeRange {
  start: TimeString;
  end: TimeString;
}

export type DatePeriod = 'today' | 'yesterday' | 'thisWeek' | 'lastWeek' | 'thisMonth' | 'lastMonth' | 'thisYear' | 'custom';

// ============================================================================
// MONEY & CURRENCY TYPES
// ============================================================================

export interface Money {
  amount: number;
  currency: string;
}

export interface MoneyRange {
  min: Money;
  max: Money;
}

export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'JPY' | 'CNY' | 'INR' | string;

// ============================================================================
// SELECTION TYPES
// ============================================================================

export interface SelectionState<T> {
  selected: T[];
  selectAll: boolean;
  excluded?: T[];
}

export type SelectionMode = 'single' | 'multiple' | 'none';

// ============================================================================
// VALIDATION TYPES
// ============================================================================

export interface ValidationRule {
  type: 'required' | 'email' | 'phone' | 'url' | 'number' | 'date' | 'min' | 'max' | 'pattern' | 'custom';
  message: string;
  value?: string | number;
  validator?: (value: unknown) => boolean;
}

export interface FieldValidation {
  rules: ValidationRule[];
  validateOn?: 'change' | 'blur' | 'submit';
}

// ============================================================================
// PERMISSION TYPES
// ============================================================================

export type Permission =
  | 'dashboard.view'
  | 'frontdesk.view'
  | 'frontdesk.checkin'
  | 'frontdesk.checkout'
  | 'reservations.view'
  | 'reservations.create'
  | 'reservations.update'
  | 'reservations.cancel'
  | 'rates.view'
  | 'rates.update'
  | 'housekeeping.view'
  | 'housekeeping.assign'
  | 'housekeeping.complete'
  | 'maintenance.view'
  | 'maintenance.create'
  | 'maintenance.resolve'
  | 'reports.view'
  | 'reports.export'
  | 'admin.view'
  | 'admin.users'
  | 'admin.settings'
  | 'admin.integrations';

export interface PermissionSet {
  permissions: Permission[];
  inheritFrom?: string;
}

export type PermissionCheck = (permission: Permission) => boolean;

// ============================================================================
// NOTIFICATION TYPES
// ============================================================================

export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: DateTimeString;
  read: boolean;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export interface NotificationPreferences {
  email: boolean;
  sms: boolean;
  push: boolean;
  channels: {
    checkIn: boolean;
    checkOut: boolean;
    reservation: boolean;
    cancellation: boolean;
    maintenance: boolean;
    lowInventory: boolean;
  };
}

// ============================================================================
// THEME & STYLING TYPES
// ============================================================================

export type ColorScheme = 'light' | 'dark' | 'auto';

export type ThemeColor = 
  | 'navy' // Deep Navy Blue
  | 'cream' // Light Cream White
  | 'gold' // Royal Gold
  | 'success'
  | 'error'
  | 'warning'
  | 'info';

export interface ThemeConfig {
  colorScheme: ColorScheme;
  primaryColor: ThemeColor;
  fontSize: 'sm' | 'md' | 'lg';
  borderRadius: 'none' | 'sm' | 'md' | 'lg';
}

// ============================================================================
// EXPORT TYPES
// ============================================================================

export type ExportFormat = 'pdf' | 'excel' | 'csv' | 'json';

export interface ExportConfig {
  format: ExportFormat;
  filename?: string;
  includeHeaders?: boolean;
  includeTimestamp?: boolean;
  columns?: string[];
  filters?: Record<string, unknown>;
}

export interface ExportProgress {
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number; // 0-100
  message?: string;
  downloadUrl?: string;
}

// ============================================================================
// WEBSOCKET TYPES
// ============================================================================

export type WebSocketStatus = 'connecting' | 'connected' | 'disconnected' | 'error';

export interface WebSocketMessage<T = any> {
  type: string;
  payload: T;
  timestamp: DateTimeString;
}

export interface WebSocketConfig {
  url: string;
  reconnect?: boolean;
  reconnectInterval?: number;
  maxReconnectAttempts?: number;
}

// ============================================================================
// STORAGE TYPES
// ============================================================================

export type StorageType = 'local' | 'session' | 'cookie';

export interface StorageItem<T = any> {
  key: string;
  value: T;
  expiresAt?: number;
}

// ============================================================================
// FEATURE FLAG TYPES
// ============================================================================

export type FeatureFlag =
  | 'enable_ai_assistant'
  | 'enable_mobile_checkin'
  | 'enable_dynamic_pricing'
  | 'enable_guest_portal'
  | 'enable_advanced_reports'
  | 'enable_multi_property';

export interface FeatureFlags {
  [key: string]: boolean;
}

// ============================================================================
// ANALYTICS TYPES
// ============================================================================

export type AnalyticsEvent =
  | 'page_view'
  | 'check_in'
  | 'check_out'
  | 'reservation_created'
  | 'reservation_cancelled'
  | 'rate_updated'
  | 'report_exported';

export interface AnalyticsEventData {
  event: AnalyticsEvent;
  properties?: Record<string, any>;
  timestamp: DateTimeString;
  userId?: string;
  sessionId?: string;
}

// ============================================================================
// ERROR TYPES
// ============================================================================

export type ErrorCode =
  | 'VALIDATION_ERROR'
  | 'NOT_FOUND'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'CONFLICT'
  | 'RATE_LIMIT'
  | 'SERVER_ERROR'
  | 'NETWORK_ERROR'
  | 'TIMEOUT';

export interface AppError extends Error {
  code: ErrorCode;
  statusCode?: number;
  details?: any;
  timestamp: DateTimeString;
}

export interface ErrorHandler {
  (error: AppError): void;
}

// ============================================================================
// LOCALE & i18n TYPES
// ============================================================================

export type Locale = 'en-US' | 'es-ES' | 'fr-FR' | 'de-DE' | 'zh-CN' | 'ja-JP';

export interface LocaleConfig {
  locale: Locale;
  currency: CurrencyCode;
  dateFormat: string;
  timeFormat: '12h' | '24h';
  firstDayOfWeek: 0 | 1; // 0 = Sunday, 1 = Monday
}

// ============================================================================
// GENERIC HELPER TYPES
// ============================================================================

/**
 * Type-safe object keys
 */
export const typedKeys = <T extends object>(obj: T): (keyof T)[] => {
  return Object.keys(obj) as (keyof T)[];
};

/**
 * Type-safe object entries
 */
export const typedEntries = <T extends object>(obj: T): [keyof T, T[keyof T]][] => {
  return Object.entries(obj) as [keyof T, T[keyof T]][];
};

/**
 * Type guard helper
 */
export type TypeGuard<T> = (value: unknown) => value is T;

/**
 * Extract function parameter types
 */
export type ExtractParameters<T extends (...args: unknown[]) => unknown> = T extends (...args: infer P) => unknown ? P : never;

/**
 * Extract function return type
 */
export type ExtractReturnType<T extends (...args: unknown[]) => unknown> = T extends (...args: unknown[]) => infer R ? R : never;
