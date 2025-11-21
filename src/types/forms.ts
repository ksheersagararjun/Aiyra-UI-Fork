/**
 * Form Types for Aiyra PMS
 * These types extend and complement the Zod validation schemas
 */

// Re-export form data types from validation schemas
export type {
  CheckInFormData,
  LoginFormData,
  GuestFormData,
  RateUpdateFormData,
  ReservationFormData,
  MaintenanceRequestFormData,
  UserProfileFormData,
} from '../utils/validationSchemas';

// ============================================================================
// ADDITIONAL FORM TYPES
// ============================================================================

export interface RoomAssignmentFormData {
  roomNumber: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  checkInDate: string;
  checkOutDate: string;
  numberOfGuests: number;
  specialRequests?: string;
}

export interface BulkRateUpdateFormData {
  roomType: string;
  channels: string[];
  newRate: number;
  effectiveDate: string;
  expiryDate?: string;
  applyToAll?: boolean;
}

export interface SeasonalRateFormData {
  name: string;
  startDate: string;
  endDate: string;
  roomTypes: string[];
  adjustmentType: 'percentage' | 'fixed';
  adjustmentValue: number;
  description?: string;
}

export interface RoomBlockFormData {
  roomNumbers: string[];
  blockType: 'maintenance' | 'renovation' | 'reservation' | 'other';
  startDate: string;
  endDate: string;
  reason: string;
  notes?: string;
}

export interface InventoryItemFormData {
  name: string;
  category: string;
  quantity: number;
  unit: string;
  reorderLevel: number;
  cost: number;
  supplier?: string;
}

export interface InventoryTransactionFormData {
  itemId: string;
  type: 'purchase' | 'usage' | 'adjustment' | 'transfer';
  quantity: number;
  notes?: string;
}

export interface IntegrationConfigFormData {
  name: string;
  type: 'channel_manager' | 'payment_gateway' | 'accounting' | 'pos' | 'rms' | 'other';
  provider: string;
  apiEndpoint: string;
  apiKey: string;
  apiSecret?: string;
  webhookUrl?: string;
  syncFrequency?: number;
  settings?: Record<string, any>;
}

export interface HotelSettingsFormData {
  hotelName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string;
  email: string;
  website?: string;
  checkInTime: string;
  checkOutTime: string;
  currency: string;
  timezone: string;
  taxRate: number;
  serviceChargeRate: number;
  cancellationPolicy?: string;
  childPolicy?: string;
  petPolicy?: string;
}

export interface UserCreateFormData {
  name: string;
  email: string;
  phone?: string;
  role: 'admin' | 'manager' | 'receptionist' | 'housekeeping' | 'maintenance';
  department?: string;
  password: string;
  confirmPassword: string;
  permissions?: string[];
}

export interface TaskAssignmentFormData {
  taskId: string;
  assignedTo: string;
  priority?: 'high' | 'medium' | 'low';
  estimatedTime?: number;
  notes?: string;
}

export interface FeedbackFormData {
  guestId: string;
  reservationId?: string;
  rating: number;
  serviceRating?: number;
  cleanlinessRating?: number;
  locationRating?: number;
  valueRating?: number;
  comments?: string;
  wouldRecommend?: boolean;
}

export interface DiscountFormData {
  name: string;
  code?: string;
  type: 'percentage' | 'fixed';
  value: number;
  applicableTo: 'all' | 'specific';
  roomTypes?: string[];
  minStayNights?: number;
  validFrom: string;
  validTo: string;
  maxUses?: number;
  description?: string;
}

export interface PaymentFormData {
  guestId: string;
  reservationId?: string;
  amount: number;
  paymentMethod: 'cash' | 'card' | 'bank_transfer' | 'other';
  cardNumber?: string;
  cardName?: string;
  expiryDate?: string;
  cvv?: string;
  transactionId?: string;
  notes?: string;
}

export interface RefundFormData {
  reservationId: string;
  amount: number;
  reason: string;
  refundMethod: 'original_payment' | 'cash' | 'bank_transfer';
  processedBy: string;
  notes?: string;
}

export interface SearchFiltersFormData {
  query?: string;
  dateFrom?: string;
  dateTo?: string;
  status?: string[];
  roomType?: string[];
  source?: string[];
  priceMin?: number;
  priceMax?: number;
  floor?: number[];
  guestType?: 'individual' | 'group' | 'corporate';
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface ExportFormData {
  reportType: 'occupancy' | 'revenue' | 'guest' | 'housekeeping' | 'audit' | 'rates';
  format: 'pdf' | 'excel' | 'csv';
  dateFrom: string;
  dateTo: string;
  includeCharts?: boolean;
  groupBy?: 'day' | 'week' | 'month';
  filters?: Record<string, any>;
}

export interface NotificationSettingsFormData {
  emailNotifications: boolean;
  smsNotifications: boolean;
  pushNotifications: boolean;
  notifyOnCheckIn: boolean;
  notifyOnCheckOut: boolean;
  notifyOnReservation: boolean;
  notifyOnCancellation: boolean;
  notifyOnMaintenance: boolean;
  notifyOnLowInventory: boolean;
  dailyReport: boolean;
  weeklyReport: boolean;
  monthlyReport: boolean;
}

// ============================================================================
// FORM STATE TYPES
// ============================================================================

export interface FormState<T> {
  data: T;
  errors: Partial<Record<keyof T, string>>;
  touched: Partial<Record<keyof T, boolean>>;
  isValid: boolean;
  isSubmitting: boolean;
  isDirty: boolean;
}

export interface FormFieldState {
  value: string | number | boolean | Date | null | undefined;
  error?: string;
  touched: boolean;
  dirty: boolean;
}

export interface FormValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

// ============================================================================
// FORM HANDLER TYPES
// ============================================================================

export type FormSubmitHandler<T> = (data: T) => void | Promise<void>;

export type FormChangeHandler<T> = (field: keyof T, value: string | number | boolean | Date | null | undefined) => void;

export type FormValidationHandler<T> = (data: T) => FormValidationResult;

export type FormResetHandler = () => void;

// ============================================================================
// STEP FORM TYPES (for multi-step forms like Check-in)
// ============================================================================

export interface FormStep {
  id: string;
  title: string;
  description?: string;
  isValid: boolean;
  isCompleted: boolean;
}

export interface StepFormState<T> {
  currentStep: number;
  steps: FormStep[];
  data: T;
  canGoNext: boolean;
  canGoPrevious: boolean;
}

export interface CheckInStepFormData {
  // Step 1: Guest Information
  guestInfo: {
    fullName: string;
    email: string;
    phone: string;
    idType?: string;
    idNumber?: string;
  };
  
  // Step 2: Address
  address: {
    streetAddress: string;
    aptSuite?: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  
  // Step 3: Stay Details
  stayDetails: {
    checkInDate: string;
    checkOutDate: string;
    numberOfNights: number;
    numberOfGuests: number;
    roomNumber?: string;
    roomType?: string;
    specialRequests?: string;
  };
  
  // Step 4: Payment
  payment: {
    cardNumber: string;
    cardName: string;
    expiryDate: string;
    cvv: string;
    billingAddress?: string;
  };
}

export interface ReservationStepFormData {
  // Step 1: Guest Details
  guest: {
    name: string;
    email: string;
    phone: string;
  };
  
  // Step 2: Room Selection
  room: {
    roomType: string;
    checkIn: string;
    checkOut: string;
    numberOfGuests: number;
    numberOfRooms: number;
  };
  
  // Step 3: Additional Details
  details: {
    specialRequests?: string;
    arrivalTime?: string;
    source: string;
  };
  
  // Step 4: Confirmation
  confirmation: {
    depositAmount?: number;
    totalAmount: number;
    confirmationNumber?: string;
  };
}

// ============================================================================
// VALIDATION ERROR TYPES
// ============================================================================

export interface ValidationError {
  field: string;
  message: string;
  type: 'required' | 'format' | 'min' | 'max' | 'custom';
}

export interface FormErrors {
  [key: string]: string | string[] | FormErrors;
}

// ============================================================================
// AUTO-COMPLETE TYPES
// ============================================================================

export interface AutoCompleteOption {
  value: string;
  label: string;
  group?: string;
  disabled?: boolean;
  data?: Record<string, unknown>;
}

export interface GuestAutoCompleteData extends AutoCompleteOption {
  data: {
    email: string;
    phone: string;
    lastStay?: string;
    totalStays?: number;
    vip?: boolean;
  };
}

export interface RoomAutoCompleteData extends AutoCompleteOption {
  data: {
    roomNumber: string;
    roomType: string;
    floor: number;
    status: string;
    rate: number;
  };
}
