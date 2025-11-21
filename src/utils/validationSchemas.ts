import { z } from 'zod';

/**
 * Validation Schemas using Zod
 * All schemas include custom error messages and validation rules
 */

// ============================================================================
// REUSABLE FIELD VALIDATORS
// ============================================================================

/**
 * Email validation with custom error messages
 */
export const emailSchema = z
  .string()
  .min(1, { message: 'Email address is required' })
  .email({ message: 'Please enter a valid email address' })
  .max(255, { message: 'Email address is too long' });

/**
 * Phone number validation with country code
 * Supports formats: +1234567890, +1 (234) 567-8900, +1-234-567-8900
 */
export const phoneSchema = z
  .string()
  .min(1, { message: 'Phone number is required' })
  .regex(
    /^\+?[1-9]\d{0,3}[\s\-\.]?\(?\d{1,4}\)?[\s\-\.]?\d{1,4}[\s\-\.]?\d{1,9}$/,
    { message: 'Please enter a valid phone number with country code (e.g., +1 234 567 8900)' }
  );

/**
 * Optional phone number (allows empty string)
 */
export const optionalPhoneSchema = z
  .string()
  .optional()
  .refine(
    (val) => !val || /^\+?[1-9]\d{0,3}[\s\-\.]?\(?\d{1,4}\)?[\s\-\.]?\d{1,4}[\s\-\.]?\d{1,9}$/.test(val),
    { message: 'Please enter a valid phone number with country code (e.g., +1 234 567 8900)' }
  );

/**
 * Name validation (2-100 characters, letters, spaces, hyphens, apostrophes)
 */
export const nameSchema = z
  .string()
  .min(1, { message: 'Name is required' })
  .min(2, { message: 'Name must be at least 2 characters' })
  .max(100, { message: 'Name must not exceed 100 characters' })
  .regex(/^[a-zA-Z\s\-']+$/, { message: 'Name can only contain letters, spaces, hyphens, and apostrophes' });

/**
 * Optional name field
 */
export const optionalNameSchema = z
  .string()
  .optional()
  .refine(
    (val) => !val || /^[a-zA-Z\s\-']+$/.test(val),
    { message: 'Name can only contain letters, spaces, hyphens, and apostrophes' }
  );

/**
 * ZIP/Postal code validation (flexible for international)
 */
export const zipCodeSchema = z
  .string()
  .min(1, { message: 'ZIP/Postal code is required' })
  .min(3, { message: 'ZIP/Postal code must be at least 3 characters' })
  .max(10, { message: 'ZIP/Postal code is too long' })
  .regex(/^[A-Za-z0-9\s\-]+$/, { message: 'Invalid ZIP/Postal code format' });

/**
 * Credit card number validation (basic format check)
 */
export const creditCardSchema = z
  .string()
  .min(1, { message: 'Card number is required' })
  .regex(/^\d{13,19}$/, { message: 'Please enter a valid card number (13-19 digits)' })
  .refine((val) => {
    // Luhn algorithm for card validation
    let sum = 0;
    let isEven = false;
    for (let i = val.length - 1; i >= 0; i--) {
      let digit = parseInt(val[i], 10);
      if (isEven) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
      isEven = !isEven;
    }
    return sum % 10 === 0;
  }, { message: 'Invalid card number' });

/**
 * CVV/CVC validation
 */
export const cvvSchema = z
  .string()
  .min(1, { message: 'CVV is required' })
  .regex(/^\d{3,4}$/, { message: 'CVV must be 3 or 4 digits' });

/**
 * Expiry date validation (MM/YY format)
 */
export const expiryDateSchema = z
  .string()
  .min(1, { message: 'Expiry date is required' })
  .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, { message: 'Expiry date must be in MM/YY format' })
  .refine((val) => {
    const [month, year] = val.split('/');
    const expiry = new Date(2000 + parseInt(year), parseInt(month) - 1);
    const now = new Date();
    return expiry > now;
  }, { message: 'Card has expired' });

// ============================================================================
// CHECK-IN FORM SCHEMA
// ============================================================================

export const checkInFormSchema = z.object({
  // Guest Information
  fullName: nameSchema,
  email: emailSchema,
  phone: phoneSchema,
  
  // Address
  streetAddress: z.string().min(1, { message: 'Street address is required' }).max(255),
  aptSuite: z.string().max(50).optional(),
  city: z.string().min(1, { message: 'City is required' }).max(100),
  state: z.string().min(1, { message: 'State/Province is required' }).max(100),
  zipCode: zipCodeSchema,
  country: z.string().min(1, { message: 'Country is required' }).max(100),
  
  // Stay Details
  numberOfNights: z.number().min(1, { message: 'At least 1 night is required' }).max(365),
  numberOfGuests: z.number().min(1, { message: 'At least 1 guest is required' }).max(10),
  checkInDate: z.string().min(1, { message: 'Check-in date is required' }),
  checkOutDate: z.string().min(1, { message: 'Check-out date is required' }),
  
  // Payment Information
  cardNumber: creditCardSchema,
  cardName: nameSchema,
  expiryDate: expiryDateSchema,
  cvv: cvvSchema,
  
  // Optional Fields
  specialRequests: z.string().max(500).optional(),
  idType: z.string().optional(),
  idNumber: z.string().optional(),
});

export type CheckInFormData = z.infer<typeof checkInFormSchema>;

// ============================================================================
// LOGIN FORM SCHEMA
// ============================================================================

export const loginFormSchema = z.object({
  email: emailSchema,
  password: z
    .string()
    .min(1, { message: 'Password is required' })
    .min(6, { message: 'Password must be at least 6 characters' }),
  rememberMe: z.boolean().optional(),
});

export type LoginFormData = z.infer<typeof loginFormSchema>;

// ============================================================================
// GUEST FORM SCHEMA (Quick Add)
// ============================================================================

export const guestFormSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  phone: phoneSchema,
  address: z.string().optional(),
  specialRequests: z.string().max(500).optional(),
});

export type GuestFormData = z.infer<typeof guestFormSchema>;

// ============================================================================
// RATE UPDATE FORM SCHEMA
// ============================================================================

export const rateUpdateFormSchema = z.object({
  roomType: z.string().min(1, { message: 'Room type is required' }),
  channel: z.string().min(1, { message: 'Channel is required' }),
  newRate: z
    .number()
    .min(0, { message: 'Rate must be positive' })
    .max(100000, { message: 'Rate is too high' }),
  effectiveDate: z.string().min(1, { message: 'Effective date is required' }),
  notes: z.string().max(500).optional(),
});

export type RateUpdateFormData = z.infer<typeof rateUpdateFormSchema>;

// ============================================================================
// RESERVATION FORM SCHEMA
// ============================================================================

export const reservationFormSchema = z.object({
  guestName: nameSchema,
  guestEmail: emailSchema,
  guestPhone: phoneSchema,
  roomType: z.string().min(1, { message: 'Room type is required' }),
  checkIn: z.string().min(1, { message: 'Check-in date is required' }),
  checkOut: z.string().min(1, { message: 'Check-out date is required' }),
  numberOfGuests: z.number().min(1).max(10),
  source: z.string().min(1, { message: 'Booking source is required' }),
  specialRequests: z.string().max(500).optional(),
  totalAmount: z.number().min(0),
}).refine((data) => new Date(data.checkOut) > new Date(data.checkIn), {
  message: 'Check-out date must be after check-in date',
  path: ['checkOut'],
});

export type ReservationFormData = z.infer<typeof reservationFormSchema>;

// ============================================================================
// MAINTENANCE REQUEST FORM SCHEMA
// ============================================================================

export const maintenanceRequestFormSchema = z.object({
  roomNumber: z.string().min(1, { message: 'Room number is required' }),
  issueType: z.string().min(1, { message: 'Issue type is required' }),
  priority: z.enum(['urgent', 'high', 'medium', 'low']),
  description: z
    .string()
    .min(1, { message: 'Description is required' })
    .min(10, { message: 'Description must be at least 10 characters' })
    .max(1000),
  reportedBy: nameSchema,
  estimatedCost: z.number().min(0).optional(),
});

export type MaintenanceRequestFormData = z.infer<typeof maintenanceRequestFormSchema>;

// ============================================================================
// USER PROFILE FORM SCHEMA
// ============================================================================

export const userProfileFormSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  phone: optionalPhoneSchema,
  role: z.string().min(1, { message: 'Role is required' }),
  department: z.string().optional(),
  currentPassword: z.string().optional(),
  newPassword: z.string().optional(),
  confirmPassword: z.string().optional(),
}).refine((data) => {
  if (data.newPassword && data.newPassword.length < 6) {
    return false;
  }
  return true;
}, {
  message: 'New password must be at least 6 characters',
  path: ['newPassword'],
}).refine((data) => {
  if (data.newPassword && data.newPassword !== data.confirmPassword) {
    return false;
  }
  return true;
}, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export type UserProfileFormData = z.infer<typeof userProfileFormSchema>;

// ============================================================================
// VALIDATION HELPERS
// ============================================================================

/**
 * Validate email format (standalone)
 */
export function isValidEmail(email: string): boolean {
  return emailSchema.safeParse(email).success;
}

/**
 * Validate phone number format (standalone)
 */
export function isValidPhone(phone: string): boolean {
  return phoneSchema.safeParse(phone).success;
}

/**
 * Format phone number for display
 */
export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 11 && cleaned[0] === '1') {
    return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
  }
  return phone;
}

/**
 * Format credit card number for display (with masking)
 */
export function formatCreditCard(cardNumber: string, mask: boolean = true): string {
  const cleaned = cardNumber.replace(/\D/g, '');
  if (mask) {
    return `**** **** **** ${cleaned.slice(-4)}`;
  }
  return cleaned.match(/.{1,4}/g)?.join(' ') || cleaned;
}
