/**
 * UI Constants
 * Reusable UI-related constants
 */

/**
 * Room status colors and labels
 */
export const ROOM_STATUS = {
  available: {
    label: 'Available',
    color: 'var(--success)',
    bgColor: 'var(--success-light)',
    icon: 'CheckCircle',
  },
  occupied: {
    label: 'Occupied',
    color: 'var(--primary)',
    bgColor: 'var(--primary-light)',
    icon: 'Users',
  },
  maintenance: {
    label: 'Maintenance',
    color: 'var(--warning)',
    bgColor: 'var(--warning-light)',
    icon: 'Wrench',
  },
  dirty: {
    label: 'Dirty',
    color: 'var(--error)',
    bgColor: 'var(--error-light)',
    icon: 'AlertTriangle',
  },
  blocked: {
    label: 'Blocked',
    color: 'var(--muted)',
    bgColor: 'var(--muted-light)',
    icon: 'Ban',
  },
} as const;

/**
 * Housekeeping status colors and labels
 */
export const HOUSEKEEPING_STATUS = {
  clean: {
    label: 'Clean',
    color: 'var(--success)',
    icon: 'CheckCircle',
  },
  dirty: {
    label: 'Dirty',
    color: 'var(--error)',
    icon: 'XCircle',
  },
  'in-progress': {
    label: 'In Progress',
    color: 'var(--warning)',
    icon: 'Clock',
  },
  inspected: {
    label: 'Inspected',
    color: 'var(--accent)',
    icon: 'Eye',
  },
} as const;

/**
 * Reservation status colors and labels
 */
export const RESERVATION_STATUS = {
  confirmed: {
    label: 'Confirmed',
    color: 'var(--success)',
    bgColor: 'var(--success)',
    fgColor: 'var(--success-foreground)',
  },
  'checked-in': {
    label: 'Checked In',
    color: 'var(--accent)',
    bgColor: 'var(--accent)',
    fgColor: 'var(--accent-foreground)',
  },
  'checked-out': {
    label: 'Checked Out',
    color: 'var(--muted)',
    bgColor: 'var(--muted)',
    fgColor: 'var(--muted-foreground)',
  },
  cancelled: {
    label: 'Cancelled',
    color: 'var(--error)',
    bgColor: 'var(--error)',
    fgColor: 'var(--error-foreground)',
  },
  'no-show': {
    label: 'No Show',
    color: 'var(--warning)',
    bgColor: 'var(--warning)',
    fgColor: 'var(--warning-foreground)',
  },
  pending: {
    label: 'Pending',
    color: 'var(--info)',
    bgColor: 'var(--info)',
    fgColor: 'var(--info-foreground)',
  },
} as const;

/**
 * Payment method labels
 */
export const PAYMENT_METHODS = {
  cash: 'Cash',
  credit_card: 'Credit Card',
  debit_card: 'Debit Card',
  bank_transfer: 'Bank Transfer',
  digital_wallet: 'Digital Wallet',
  check: 'Check',
} as const;

/**
 * Booking channels
 */
export const BOOKING_CHANNELS = {
  direct: 'Direct Booking',
  walk_in: 'Walk-in',
  phone: 'Phone',
  email: 'Email',
  booking_com: 'Booking.com',
  expedia: 'Expedia',
  hotels_com: 'Hotels.com',
  airbnb: 'Airbnb',
  agoda: 'Agoda',
} as const;

/**
 * Room types
 */
export const ROOM_TYPES = [
  'Standard King',
  'Standard Queen',
  'Deluxe Double',
  'Family Suite',
  'Deluxe with Bathtub',
  'Pet-Friendly Room',
  'Premium Room',
  'Executive Suite',
] as const;

/**
 * Breakpoints for responsive design
 */
export const BREAKPOINTS = {
  xs: 320,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

/**
 * Animation durations (ms)
 */
export const ANIMATION = {
  fast: 150,
  normal: 300,
  slow: 500,
} as const;

/**
 * Toast notification durations (ms)
 */
export const TOAST_DURATION = {
  short: 2000,
  normal: 4000,
  long: 6000,
} as const;
