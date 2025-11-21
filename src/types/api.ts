/**
 * API Request and Response Types for Aiyra PMS
 * These types define the structure of API calls and responses
 */

import type {
  Guest,
  Reservation,
  Room,
  HousekeepingTask,
  MaintenanceRequest,
  RateUpdate,
  User,
  AuditLog,
  IntegrationConfig,
} from './models';

// ============================================================================
// COMMON API TYPES
// ============================================================================

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: ApiError;
  message?: string;
  timestamp: string;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, any>;
  field?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiRequestConfig {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  endpoint: string;
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean>;
  body?: Record<string, unknown> | FormData | string;
  timeout?: number;
}

// ============================================================================
// AUTHENTICATION API TYPES
// ============================================================================

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface LoginResponse {
  token: string;
  refreshToken: string;
  user: User;
  expiresIn: number;
  permissions: string[];
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface RefreshTokenResponse {
  token: string;
  expiresIn: number;
}

export interface LogoutRequest {
  token: string;
}

export interface PasswordResetRequest {
  email: string;
}

export interface PasswordResetConfirmRequest {
  token: string;
  newPassword: string;
  confirmPassword: string;
}

// ============================================================================
// GUEST API TYPES
// ============================================================================

export interface CreateGuestRequest {
  name: string;
  email: string;
  phone: string;
  address?: string;
  specialRequests?: string;
  passportNumber?: string;
  nationality?: string;
  dateOfBirth?: string;
}

export interface UpdateGuestRequest {
  id: string;
  updates: Partial<Guest>;
}

export interface GetGuestsRequest {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: Guest['status'];
  sortBy?: 'name' | 'checkIn' | 'checkOut' | 'totalAmount';
  sortOrder?: 'asc' | 'desc';
}

export interface CheckInGuestRequest {
  guestId?: string;
  reservationId?: string;
  fullName: string;
  email: string;
  phone: string;
  roomNumber: string;
  checkIn: string;
  checkOut: string;
  numberOfGuests: number;
  paymentMethod: string;
  cardDetails?: {
    cardNumber: string;
    cardName: string;
    expiryDate: string;
    cvv: string;
  };
  specialRequests?: string;
}

export interface CheckOutGuestRequest {
  guestId: string;
  roomNumber: string;
  finalAmount?: number;
  feedback?: string;
  rating?: number;
}

// ============================================================================
// RESERVATION API TYPES
// ============================================================================

export interface CreateReservationRequest {
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  roomType: string;
  checkIn: string;
  checkOut: string;
  numberOfGuests: number;
  source: string;
  specialRequests?: string;
  depositAmount?: number;
}

export interface UpdateReservationRequest {
  id: string;
  updates: Partial<Reservation>;
}

export interface GetReservationsRequest {
  page?: number;
  pageSize?: number;
  status?: Reservation['status'];
  dateFrom?: string;
  dateTo?: string;
  guestName?: string;
  roomNumber?: string;
}

export interface CancelReservationRequest {
  id: string;
  reason: string;
  refundAmount?: number;
}

export interface ConfirmReservationRequest {
  id: string;
  confirmationNumber?: string;
  sendEmail?: boolean;
}

// ============================================================================
// ROOM API TYPES
// ============================================================================

export interface CreateRoomRequest {
  number: string;
  type: string;
  floor: number;
  rate: number;
}

export interface UpdateRoomRequest {
  id: string;
  updates: Partial<Room>;
}

export interface UpdateRoomStatusRequest {
  roomNumber: string;
  status: Room['status'];
  reason?: string;
}

export interface GetRoomsRequest {
  floor?: number;
  type?: string;
  status?: Room['status'];
  housekeepingStatus?: Room['housekeepingStatus'];
}

export interface AssignRoomRequest {
  roomNumber: string;
  guestId: string;
  checkIn: string;
  checkOut: string;
}

export interface RoomAvailabilityRequest {
  checkIn: string;
  checkOut: string;
  roomType?: string;
  numberOfRooms?: number;
}

export interface RoomAvailabilityResponse {
  available: boolean;
  availableRooms: Room[];
  totalAvailable: number;
  suggestedRooms?: Room[];
}

// ============================================================================
// RATE API TYPES
// ============================================================================

export interface UpdateRateRequest {
  roomType: string;
  channel: string;
  newRate: number;
  effectiveDate?: string;
  expiryDate?: string;
}

export interface BulkUpdateRateRequest {
  roomType: string;
  newRate: number;
  channels?: string[];
  effectiveDate?: string;
}

export interface GetRatesRequest {
  roomType?: string;
  channel?: string;
  dateFrom?: string;
  dateTo?: string;
}

export interface SyncRatesRequest {
  roomType?: string;
  channel?: string;
  force?: boolean;
}

export interface SyncRatesResponse {
  success: boolean;
  syncedChannels: string[];
  failedChannels?: {
    channel: string;
    error: string;
  }[];
}

// ============================================================================
// HOUSEKEEPING API TYPES
// ============================================================================

export interface CreateHousekeepingTaskRequest {
  roomNumber: string;
  priority: HousekeepingTask['priority'];
  notes?: string;
}

export interface UpdateHousekeepingTaskRequest {
  id: string;
  status?: HousekeepingTask['status'];
  assignedTo?: string;
  actualTime?: number;
  notes?: string;
}

export interface GetHousekeepingTasksRequest {
  status?: HousekeepingTask['status'];
  priority?: HousekeepingTask['priority'];
  assignedTo?: string;
  dateFrom?: string;
  dateTo?: string;
}

export interface CreateMaintenanceRequest {
  roomNumber: string;
  issueType: string;
  priority: MaintenanceRequest['priority'];
  description: string;
  estimatedCost?: number;
}

export interface UpdateMaintenanceRequest {
  id: string;
  status?: MaintenanceRequest['status'];
  assignedTo?: string;
  cost?: number;
  notes?: string;
}

// ============================================================================
// DASHBOARD & REPORTS API TYPES
// ============================================================================

export interface GetDashboardMetricsRequest {
  date?: string;
  dateFrom?: string;
  dateTo?: string;
}

export interface GetRevenueReportRequest {
  period: 'day' | 'week' | 'month' | 'year' | 'custom';
  dateFrom?: string;
  dateTo?: string;
  groupBy?: 'day' | 'week' | 'month';
}

export interface GetOccupancyReportRequest {
  dateFrom: string;
  dateTo: string;
  groupBy?: 'day' | 'week' | 'month';
  roomType?: string;
}

export interface ExportReportRequest {
  reportType: 'occupancy' | 'revenue' | 'guest' | 'housekeeping' | 'audit';
  format: 'pdf' | 'excel' | 'csv';
  dateFrom: string;
  dateTo: string;
  filters?: Record<string, any>;
}

export interface ExportReportResponse {
  fileUrl: string;
  fileName: string;
  expiresAt: string;
}

// ============================================================================
// INTEGRATION API TYPES
// ============================================================================

export interface CreateIntegrationRequest {
  name: string;
  type: IntegrationConfig['type'];
  provider: string;
  apiEndpoint: string;
  apiKey: string;
  settings?: Record<string, any>;
}

export interface UpdateIntegrationRequest {
  id: string;
  updates: Partial<IntegrationConfig>;
}

export interface TestIntegrationRequest {
  id: string;
}

export interface TestIntegrationResponse {
  success: boolean;
  message: string;
  details?: {
    latency: number;
    version?: string;
    capabilities?: string[];
  };
}

export interface SyncIntegrationRequest {
  id: string;
  syncType: 'rates' | 'inventory' | 'reservations' | 'all';
  force?: boolean;
}

export interface SyncIntegrationResponse {
  success: boolean;
  syncedItems: number;
  errors?: string[];
  duration: number;
}

// ============================================================================
// AUDIT LOG API TYPES
// ============================================================================

export interface GetAuditLogsRequest {
  page?: number;
  pageSize?: number;
  userId?: string;
  action?: AuditLog['action'];
  entityType?: string;
  dateFrom?: string;
  dateTo?: string;
}

export interface CreateAuditLogRequest {
  action: AuditLog['action'];
  entityType: string;
  entityId: string;
  changes?: Record<string, any>;
}

// ============================================================================
// CHANNEL MANAGER INTEGRATION TYPES
// ============================================================================

export interface ChannelManagerReservation {
  channelReservationId: string;
  channelName: string;
  guestName: string;
  guestEmail?: string;
  guestPhone?: string;
  roomType: string;
  checkIn: string;
  checkOut: string;
  numberOfGuests: number;
  totalAmount: number;
  commission: number;
  status: string;
  specialRequests?: string;
}

export interface ChannelManagerInventoryUpdate {
  roomType: string;
  date: string;
  available: number;
  sold: number;
}

export interface ChannelManagerRateUpdate {
  roomType: string;
  channel: string;
  date: string;
  rate: number;
  currency: string;
}

// ============================================================================
// WEBHOOK TYPES
// ============================================================================

export interface WebhookPayload<T = any> {
  event: string;
  timestamp: string;
  data: T;
  signature?: string;
}

export interface ReservationWebhookPayload extends WebhookPayload {
  event: 'reservation.created' | 'reservation.updated' | 'reservation.cancelled';
  data: Reservation;
}

export interface RateWebhookPayload extends WebhookPayload {
  event: 'rate.updated';
  data: RateUpdate;
}

export interface InventoryWebhookPayload extends WebhookPayload {
  event: 'inventory.updated';
  data: {
    roomType: string;
    date: string;
    available: number;
  };
}
