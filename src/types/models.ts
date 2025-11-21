/**
 * Core Data Models for Aiyra PMS
 * These types represent the core business entities in the system
 */

// ============================================================================
// ROOM MODELS
// ============================================================================

export type RoomStatus = 'available' | 'occupied' | 'maintenance' | 'dirty';
export type HousekeepingStatus = 'clean' | 'dirty' | 'in-progress' | 'inspected';

export interface Room {
  id: string;
  number: string;
  type: string;
  floor: number;
  status: RoomStatus;
  housekeepingStatus: HousekeepingStatus;
  currentGuest?: string;
  rate?: number;
}

export interface RoomType {
  id: string;
  name: string;
  description?: string;
  baseRate: number;
  capacity: number;
  amenities: string[];
  images?: string[];
}

// ============================================================================
// GUEST MODELS
// ============================================================================

export type GuestStatus = 'checked-in' | 'checked-out' | 'reserved';

export interface Guest {
  id: string;
  name: string;
  email: string;
  phone: string;
  roomNumber: string;
  checkIn: string;
  checkOut: string;
  address?: string;
  specialRequests?: string;
  status: GuestStatus;
  totalAmount: number;
  paymentMethod?: string;
  finalRate?: number;
  appliedDiscounts?: string[];
}

export interface GuestProfile extends Guest {
  dateOfBirth?: string;
  nationality?: string;
  passportNumber?: string;
  idType?: string;
  idNumber?: string;
  preferences?: {
    roomType?: string;
    floor?: number;
    smoking?: boolean;
    bedType?: string;
  };
  visitHistory?: VisitHistory[];
  loyaltyPoints?: number;
  vipStatus?: boolean;
}

export interface VisitHistory {
  id: string;
  checkIn: string;
  checkOut: string;
  roomNumber: string;
  totalAmount: number;
  feedback?: string;
  rating?: number;
}

// ============================================================================
// RESERVATION MODELS
// ============================================================================

export type ReservationStatus = 'pending' | 'confirmed' | 'checked-in' | 'checked-out' | 'cancelled';
export type BookingSource = 'Walk-in' | 'Direct' | 'Booking.com' | 'Expedia' | 'Hotels.com' | 'Airbnb' | 'Agoda' | 'Other';

export interface Reservation {
  id: string;
  guestName: string;
  guestEmail?: string;
  guestPhone?: string;
  roomNumber: string;
  roomType: string;
  checkIn: string;
  checkOut: string;
  status: ReservationStatus;
  numberOfGuests: number;
  specialRequests?: string;
  totalAmount: number;
  source: string;
  createdAt: string;
}

export interface DetailedReservation extends Reservation {
  confirmationNumber: string;
  bookedBy: string;
  bookedAt: string;
  modifiedAt?: string;
  modifiedBy?: string;
  cancellationReason?: string;
  cancelledAt?: string;
  cancelledBy?: string;
  depositAmount?: number;
  depositPaid?: boolean;
  paymentStatus: 'pending' | 'partial' | 'paid' | 'refunded';
  channel?: BookingSource;
  commissionRate?: number;
  netAmount?: number;
}

// ============================================================================
// RATE MODELS
// ============================================================================

export type SyncStatus = 'synced' | 'syncing' | 'error';

export interface RateCard {
  channel: string;
  rate: number;
  lastUpdated: string;
  syncStatus: SyncStatus;
}

export interface RoomTypeRates {
  roomType: string;
  baseRate: number;
  rates: RateCard[];
}

export interface RateUpdate {
  id: string;
  roomType: string;
  channel: string;
  oldRate: number;
  newRate: number;
  updatedBy: string;
  timestamp: string;
  syncedToOTA: boolean;
}

export interface SeasonalRate {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  roomType: string;
  multiplier: number; // 1.0 = base rate, 1.2 = 20% increase
  description?: string;
  active: boolean;
}

// ============================================================================
// HOUSEKEEPING MODELS
// ============================================================================

export type TaskStatus = 'dirty' | 'in-progress' | 'clean' | 'inspected';
export type TaskPriority = 'high' | 'medium' | 'low';

export interface HousekeepingTask {
  id: string;
  roomNumber: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignedTo?: string;
  estimatedTime?: number;
  actualTime?: number;
  notes?: string;
  createdAt: string;
  completedAt?: string;
}

export type MaintenancePriority = 'urgent' | 'high' | 'medium' | 'low';
export type MaintenanceStatus = 'reported' | 'in-progress' | 'resolved' | 'verified';

export interface MaintenanceRequest {
  id: string;
  roomNumber: string;
  issueType: string;
  priority: MaintenancePriority;
  status: MaintenanceStatus;
  description: string;
  assignedTo?: string;
  cost?: number;
  reportedBy: string;
  reportedAt: string;
  resolvedAt?: string;
}

// ============================================================================
// DASHBOARD MODELS
// ============================================================================

export interface DashboardMetrics {
  occupiedRooms: number;
  availableRooms: number;
  maintenanceRooms: number;
  dirtyRooms: number;
  checkedInGuests: number;
  todayCheckIns: number;
  todayCheckOuts: number;
  pendingTasks: number;
  revenue: number;
  occupancyRate: number;
  averageDailyRate: number;
  revenuePerAvailableRoom: number;
}

export interface RevenueDataPoint {
  month: string;
  revenue: number;
  target?: number;
  growth?: number;
}

export interface BookingSourceData {
  source: string;
  count: number;
  revenue: number;
  percentage: number;
}

export interface HotelPerformance {
  date: string;
  occupancy: number;
  adr: number; // Average Daily Rate
  revpar: number; // Revenue Per Available Room
  totalRevenue: number;
}

// ============================================================================
// INVENTORY MODELS
// ============================================================================

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  reorderLevel: number;
  cost: number;
  supplier?: string;
  lastRestocked?: string;
}

export interface InventoryTransaction {
  id: string;
  itemId: string;
  type: 'purchase' | 'usage' | 'adjustment' | 'transfer';
  quantity: number;
  date: string;
  performedBy: string;
  notes?: string;
}

// ============================================================================
// USER & ADMINISTRATION MODELS
// ============================================================================

export type UserRole =
  | 'super_admin'
  | 'admin'
  | 'manager'
  | 'receptionist'
  | 'housekeeping'
  | 'maintenance'
  | 'auditor';
export type UserStatus = 'active' | 'inactive' | 'suspended';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  department?: string;
  status: UserStatus;
  createdAt: string;
  lastLogin?: string;
  permissions?: string[];
}

export interface HotelSettings {
  hotelName: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  checkInTime: string;
  checkOutTime: string;
  currency: string;
  timezone: string;
  taxRate: number;
  serviceChargeRate: number;
}

export interface IntegrationConfig {
  id: string;
  name: string;
  type: 'channel_manager' | 'payment_gateway' | 'accounting' | 'pos' | 'rms' | 'other';
  provider: string;
  status: 'active' | 'inactive' | 'error';
  apiEndpoint?: string;
  apiKey?: string;
  webhookUrl?: string;
  syncFrequency?: number; // in minutes
  lastSync?: string;
  settings?: Record<string, any>;
}

// ============================================================================
// AUDIT & LOGGING MODELS
// ============================================================================

export type AuditAction = 
  | 'create' | 'update' | 'delete' 
  | 'check-in' | 'check-out' 
  | 'rate-update' | 'room-assignment'
  | 'login' | 'logout'
  | 'export' | 'import';

export interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  action: AuditAction;
  entityType: string;
  entityId: string;
  changes?: Record<string, any>;
  ipAddress?: string;
  userAgent?: string;
}

// ============================================================================
// REPORT MODELS
// ============================================================================

export interface OccupancyReport {
  date: string;
  totalRooms: number;
  occupiedRooms: number;
  availableRooms: number;
  occupancyRate: number;
  roomTypeBreakdown: {
    roomType: string;
    total: number;
    occupied: number;
    rate: number;
  }[];
}

export interface RevenueReport {
  period: string;
  totalRevenue: number;
  roomRevenue: number;
  otherRevenue: number;
  averageDailyRate: number;
  revenuePerAvailableRoom: number;
  revenueBySource: {
    source: string;
    amount: number;
    percentage: number;
  }[];
}

export interface GuestReport {
  totalGuests: number;
  newGuests: number;
  returningGuests: number;
  averageStayDuration: number;
  guestsByNationality: {
    nationality: string;
    count: number;
  }[];
}

// ============================================================================
// EXPORT ALL TYPES
// ============================================================================

export type {
  // Re-export for convenience
};
