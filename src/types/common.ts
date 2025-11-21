/**
 * Common Types for Aiyra PMS
 * Shared type definitions used across the application
 */

import type { LucideIcon } from 'lucide-react';
import type { Room, Guest, Reservation } from './models';

// ============================================================================
// HOTEL DATA TYPE
// ============================================================================

export interface HotelData {
  name: string;
  location: string;
  rooms: number;
  totalRooms?: number;
  checkInTime?: string;
  checkOutTime?: string;
}

// ============================================================================
// ICON TYPES
// ============================================================================

export type IconComponent = LucideIcon;

export type IconMap = Record<string, IconComponent>;

// ============================================================================
// GUEST DATA TYPE (for check-in flow)
// ============================================================================

export interface GuestCheckInData {
  name: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  numberOfGuests: number;
  roomNumber: string;
  roomType: string;
  totalAmount: number;
  address?: string;
  specialRequests?: string;
  idType?: string;
  idNumber?: string;
  paymentMethod?: string;
}

// ============================================================================
// FORM DATA TYPES
// ============================================================================

export type FormFieldValue = string | number | boolean | Date | null | undefined;

export interface FormSubmitData {
  [key: string]: FormFieldValue | FormFieldValue[];
}

// ============================================================================
// SELECTED ROOM TYPE
// ============================================================================

export interface SelectedRoom extends Room {
  type: string;
  rate?: number;
}

// ============================================================================
// CALLBACK TYPES
// ============================================================================

export type CheckInCompleteCallback = (
  guestData: GuestCheckInData,
  roomNumber: string
) => void;

export type LoginCallback = (hotel: HotelData, user: UserData) => void;

// ============================================================================
// USER DATA TYPE
// ============================================================================

export interface UserData {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  propertyName?: string;
}

// ============================================================================
// NAVIGATION TYPES
// ============================================================================

export interface NavigationItem {
  id: string;
  label: string;
  path: string;
  icon: string;
}

export interface NavigationStep {
  icon: IconComponent;
  label: string;
  action: () => void;
}

// ============================================================================
// RATE UPDATE TYPES
// ============================================================================

export interface RateUpdateData {
  roomType: string;
  channel: string;
  rate: number;
  timestamp: string;
  updatedBy: string;
}

// ============================================================================
// SETTINGS TYPES
// ============================================================================

export interface HotelSettingsData {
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
  [key: string]: FormFieldValue | undefined;
}

// ============================================================================
// RESERVATION DATA TYPE
// ============================================================================

export interface ReservationSubmitData extends Partial<Reservation> {
  guestName: string;
  roomType: string;
  checkIn: string;
  checkOut: string;
  numberOfGuests: number;
}

// ============================================================================
// MAINTENANCE DATA TYPE
// ============================================================================

export interface MaintenanceSubmitData {
  roomNumber: string;
  issueType: string;
  priority: string;
  description: string;
}

// ============================================================================
// USER FORM DATA TYPE
// ============================================================================

export interface UserFormData {
  name: string;
  email: string;
  phone?: string;
  role: string;
  department?: string;
  status: string;
}

// ============================================================================
// INTEGRATION CONFIG DATA TYPE
// ============================================================================

export interface IntegrationConfigData {
  name: string;
  type: string;
  provider: string;
  apiEndpoint?: string;
  apiKey?: string;
  webhookUrl?: string;
  syncFrequency?: number;
  settings?: Record<string, unknown>;
}

// ============================================================================
// BULK UPDATE DATA TYPE
// ============================================================================

export interface BulkUpdateData {
  roomTypes: string[];
  channel?: string;
  rate?: number;
  percentage?: number;
  [key: string]: FormFieldValue | string[] | undefined;
}

// ============================================================================
// UNKNOWN DATA TYPE (for untyped external data)
// ============================================================================

export type UnknownRecord = Record<string, unknown>;
