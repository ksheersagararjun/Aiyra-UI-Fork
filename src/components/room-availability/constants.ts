export const ROOM_STATUSES = {
  available: 'available',
  occupied: 'occupied',
  maintenance: 'maintenance',
  blocked: 'blocked'
} as const;

export const OTA_STATUSES = {
  connected: 'connected',
  error: 'error',
  pending: 'pending',
  updated: 'updated'
} as const;

export const getRoomStatusColor = (status: string) => {
  switch (status) {
    case 'available': return { backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' };
    case 'occupied': return { backgroundColor: 'var(--muted-foreground)', color: 'var(--primary-foreground)' };
    case 'maintenance': return { backgroundColor: 'var(--warning)', color: 'var(--warning-foreground)' };
    case 'blocked': return { backgroundColor: 'var(--error)', color: 'var(--error-foreground)' };
    default: return { backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' };
  }
};

export const getRoomStatusBorderColor = (status: string) => {
  switch (status) {
    case 'available': return 'var(--accent)';
    case 'occupied': return 'var(--muted-foreground)';
    case 'maintenance': return 'var(--warning)';
    case 'blocked': return 'var(--error)';
    default: return 'var(--primary)';
  }
};

export const getOtaStatusColor = (status: string) => {
  switch (status) {
    case 'connected': return { backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' };
    case 'error': return { backgroundColor: 'var(--error)', color: 'var(--error-foreground)' };
    case 'pending': return { backgroundColor: 'var(--warning)', color: 'var(--warning-foreground)' };
    default: return { backgroundColor: 'var(--muted-foreground)', color: 'var(--primary-foreground)' };
  }
};

export const MOCK_ROOMS = [
  {
    number: '101',
    type: 'Standard King',
    floor: 1,
    status: 'available',
    currentGuest: null,
    nextReservation: '2025-01-16',
    blocked: false,
    blockReason: null,
    maintenanceScheduled: false
  },
  {
    number: '102',
    type: 'Standard Queen',
    floor: 1,
    status: 'occupied',
    currentGuest: 'John Smith',
    nextReservation: null,
    blocked: false,
    blockReason: null,
    maintenanceScheduled: false
  },
  {
    number: '103',
    type: 'Standard King',
    floor: 1,
    status: 'maintenance',
    currentGuest: null,
    nextReservation: null,
    blocked: true,
    blockReason: 'AC repair scheduled',
    maintenanceScheduled: true
  },
  {
    number: '201',
    type: 'Deluxe Double',
    floor: 2,
    status: 'available',
    currentGuest: null,
    nextReservation: '2025-01-17',
    blocked: false,
    blockReason: null,
    maintenanceScheduled: false
  },
  {
    number: '202',
    type: 'Deluxe Double',
    floor: 2,
    status: 'blocked',
    currentGuest: null,
    nextReservation: null,
    blocked: true,
    blockReason: 'Deep cleaning - carpet replacement',
    maintenanceScheduled: true
  },
  {
    number: '203',
    type: 'Deluxe with Bathtub',
    floor: 2,
    status: 'occupied',
    currentGuest: 'Sarah Johnson',
    nextReservation: '2025-01-18',
    blocked: false,
    blockReason: null,
    maintenanceScheduled: false
  },
  {
    number: '301',
    type: 'Family Suite',
    floor: 3,
    status: 'available',
    currentGuest: null,
    nextReservation: '2025-01-20',
    blocked: false,
    blockReason: null,
    maintenanceScheduled: false
  },
  {
    number: '302',
    type: 'Family Suite',
    floor: 3,
    status: 'maintenance',
    currentGuest: null,
    nextReservation: null,
    blocked: true,
    blockReason: 'Bathroom plumbing repair',
    maintenanceScheduled: true
  }
];

export const MOCK_BLOCKED_PERIODS = [
  {
    id: 'BP001',
    roomNumber: '103',
    startDate: '2025-01-15',
    endDate: '2025-01-17',
    reason: 'AC repair scheduled',
    status: 'active',
    createdBy: 'Maintenance Team',
    otaStatus: 'updated'
  },
  {
    id: 'BP002',
    roomNumber: '202',
    startDate: '2025-01-14',
    endDate: '2025-01-19',
    reason: 'Deep cleaning - carpet replacement',
    status: 'active',
    createdBy: 'Housekeeping Manager',
    otaStatus: 'pending'
  },
  {
    id: 'BP003',
    roomNumber: '302',
    startDate: '2025-01-15',
    endDate: '2025-01-16',
    reason: 'Bathroom plumbing repair',
    status: 'active',
    createdBy: 'Maintenance Team',
    otaStatus: 'updated'
  }
];

export const MOCK_OTA_CHANNELS = [
  { name: 'Booking.com', status: 'connected', lastSync: '2025-01-15T10:30:00', errors: 0 },
  { name: 'Expedia', status: 'connected', lastSync: '2025-01-15T10:32:00', errors: 0 },
  { name: 'Hotels.com', status: 'error', lastSync: '2025-01-15T10:25:00', errors: 1 },
  { name: 'Airbnb', status: 'connected', lastSync: '2025-01-15T10:28:00', errors: 0 }
];