import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'sonner@2.0.3';

// Centralized PMS Data Context for real-time data sync across all modules
interface PMSContextType {
  // Room Data
  rooms: any[];
  updateRoomStatus: (roomNumber: string, status: string, housekeepingStatus?: string) => void;
  
  // Reservation Data
  reservations: any[];
  addReservation: (reservation: any) => void;
  updateReservation: (id: string, updates: any) => void;
  
  // Guest Data
  guests: any[];
  checkInGuest: (guestData: any) => void;
  checkOutGuest: (guestId: string) => void;
  
  // Rates Data
  rates: any[];
  updateRate: (roomTypeId: string, channel: string, newRate: number) => void;
  
  // Housekeeping Data
  housekeepingTasks: any[];
  updateHousekeepingTask: (roomNumber: string, status: string) => void;
  
  // OTA Sync
  otaSyncStatus: any;
  syncOTAChannels: () => void;
  
  // Dashboard Metrics (Real-time calculated)
  dashboardMetrics: any;
  
  // Revenue & Financial Data
  revenue: any;
  updateRevenue: (amount: number, type: string) => void;
  
  // Audit Logs
  auditLogs: any[];
  addAuditLog: (log: any) => void;
}

const PMSContext = createContext<PMSContextType | undefined>(undefined);

export const usePMS = () => {
  const context = useContext(PMSContext);
  if (!context) {
    throw new Error('usePMS must be used within PMSProvider');
  }
  return context;
};

export const PMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // ==================== ROOM DATA ====================
  const [rooms, setRooms] = useState([
    { number: '101', type: 'Standard King', status: 'occupied', housekeepingStatus: 'clean', floor: 1, guestId: 'G001' },
    { number: '102', type: 'Standard King', status: 'available', housekeepingStatus: 'clean', floor: 1, guestId: null },
    { number: '103', type: 'Deluxe Double', status: 'available', housekeepingStatus: 'clean', floor: 1, guestId: null },
    { number: '104', type: 'Deluxe Double', status: 'occupied', housekeepingStatus: 'dirty', floor: 1, guestId: 'G002' },
    { number: '105', type: 'Family Suite', status: 'occupied', housekeepingStatus: 'clean', floor: 1, guestId: 'G003' },
    { number: '201', type: 'Standard King', status: 'available', housekeepingStatus: 'clean', floor: 2, guestId: null },
    { number: '202', type: 'Standard King', status: 'maintenance', housekeepingStatus: 'maintenance', floor: 2, guestId: null },
    { number: '203', type: 'Deluxe Double', status: 'available', housekeepingStatus: 'clean', floor: 2, guestId: null },
    { number: '204', type: 'Deluxe Double', status: 'occupied', housekeepingStatus: 'clean', floor: 2, guestId: 'G004' },
    { number: '205', type: 'Family Suite', status: 'occupied', housekeepingStatus: 'dirty', floor: 2, guestId: 'G005' },
    // Add more rooms as needed (total 30 rooms)
  ]);

  // ==================== RESERVATION DATA ====================
  const [reservations, setReservations] = useState([
    {
      id: 'RES001',
      guestName: 'John Smith',
      guestEmail: 'john@example.com',
      roomNumber: '101',
      roomType: 'Standard King',
      checkIn: '2025-01-10',
      checkOut: '2025-01-15',
      status: 'confirmed',
      source: 'Walk-in',
      rate: 120,
      totalAmount: 600,
      createdAt: '2025-01-09 14:30'
    },
    {
      id: 'RES002',
      guestName: 'Sarah Johnson',
      guestEmail: 'sarah@example.com',
      roomNumber: '104',
      roomType: 'Deluxe Double',
      checkIn: '2025-01-10',
      checkOut: '2025-01-12',
      status: 'confirmed',
      source: 'Booking.com',
      rate: 150,
      totalAmount: 300,
      createdAt: '2025-01-08 10:15'
    },
    // Expected arrivals
    {
      id: 'RES003',
      guestName: 'Michael Brown',
      guestEmail: 'michael@example.com',
      roomNumber: '102',
      roomType: 'Standard King',
      checkIn: '2025-01-10',
      checkOut: '2025-01-13',
      status: 'pending',
      source: 'Expedia',
      rate: 120,
      totalAmount: 360,
      createdAt: '2025-01-07 16:45'
    },
  ]);

  // ==================== GUEST DATA ====================
  const [guests, setGuests] = useState([
    {
      id: 'G001',
      name: 'John Smith',
      email: 'john@example.com',
      phone: '+1 555-0101',
      roomNumber: '101',
      checkIn: '2025-01-10',
      checkOut: '2025-01-15',
      status: 'checked-in'
    },
    {
      id: 'G002',
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      phone: '+1 555-0102',
      roomNumber: '104',
      checkIn: '2025-01-10',
      checkOut: '2025-01-12',
      status: 'checked-in'
    },
  ]);

  // ==================== RATES DATA ====================
  const [rates, setRates] = useState([
    {
      id: 'RT001',
      roomType: 'Standard King',
      baseRate: 120,
      channels: {
        direct: 120,
        'Booking.com': 125,
        'Expedia': 128,
        'Airbnb': 130
      },
      lastUpdated: '2025-01-10 14:00'
    },
    {
      id: 'RT002',
      roomType: 'Deluxe Double',
      baseRate: 150,
      channels: {
        direct: 150,
        'Booking.com': 155,
        'Expedia': 158,
        'Airbnb': 160
      },
      lastUpdated: '2025-01-10 14:00'
    },
    {
      id: 'RT003',
      roomType: 'Family Suite',
      baseRate: 280,
      channels: {
        direct: 280,
        'Booking.com': 290,
        'Expedia': 295,
        'Airbnb': 300
      },
      lastUpdated: '2025-01-10 14:00'
    },
  ]);

  // ==================== HOUSEKEEPING TASKS ====================
  const [housekeepingTasks, setHousekeepingTasks] = useState([
    { roomNumber: '104', status: 'dirty', priority: 'high', assignedTo: 'Maria Garcia', lastCleaned: '2025-01-09 14:00' },
    { roomNumber: '205', status: 'dirty', priority: 'high', assignedTo: 'Carlos Rodriguez', lastCleaned: '2025-01-09 10:30' },
    { roomNumber: '202', status: 'maintenance', priority: 'urgent', assignedTo: 'John Smith (Maintenance)', issue: 'AC not working' },
  ]);

  // ==================== OTA SYNC STATUS ====================
  const [otaSyncStatus, setOtaSyncStatus] = useState({
    lastSync: new Date().toISOString(),
    status: 'synced',
    channels: {
      'Booking.com': { status: 'synced', lastSync: new Date().toISOString() },
      'Expedia': { status: 'synced', lastSync: new Date().toISOString() },
      'Airbnb': { status: 'synced', lastSync: new Date().toISOString() },
    }
  });

  // ==================== REVENUE DATA ====================
  const [revenue, setRevenue] = useState({
    daily: 1020,
    monthly: 34100,
    yearly: 212000,
    transactions: []
  });

  // ==================== AUDIT LOGS ====================
  const [auditLogs, setAuditLogs] = useState([
    {
      id: 'LOG001',
      timestamp: new Date().toISOString(),
      user: 'System',
      action: 'PMS Initialized',
      module: 'System',
      details: 'Property Management System started'
    }
  ]);

  // ==================== DASHBOARD METRICS (Auto-calculated) ====================
  const [dashboardMetrics, setDashboardMetrics] = useState({
    roomsOccupied: 0,
    availableRooms: 0,
    roomsInMaintenance: 0,
    dirtyRooms: 0,
    expectedCheckins: 0,
    expectedCheckouts: 0,
    averageDailyRate: 0,
    dailyRevenue: 0,
    occupancyRate: 0,
    totalRooms: 30
  });

  // ==================== CALCULATE DASHBOARD METRICS ====================
  useEffect(() => {
    const occupied = rooms.filter(r => r.status === 'occupied').length;
    const available = rooms.filter(r => r.status === 'available').length;
    const maintenance = rooms.filter(r => r.status === 'maintenance').length;
    const dirty = rooms.filter(r => r.housekeepingStatus === 'dirty').length;
    
    const today = new Date().toISOString().split('T')[0];
    const expectedCheckins = reservations.filter(r => r.checkIn === today && r.status === 'pending').length;
    const expectedCheckouts = reservations.filter(r => r.checkOut === today && r.status === 'confirmed').length;
    
    const totalRate = rates.reduce((sum, r) => sum + r.baseRate, 0);
    const avgRate = rates.length > 0 ? Math.round(totalRate / rates.length) : 0;
    
    setDashboardMetrics({
      roomsOccupied: occupied,
      availableRooms: available,
      roomsInMaintenance: maintenance,
      dirtyRooms: dirty,
      expectedCheckins,
      expectedCheckouts,
      averageDailyRate: avgRate,
      dailyRevenue: revenue.daily,
      occupancyRate: ((occupied / rooms.length) * 100).toFixed(1),
      totalRooms: rooms.length
    });
  }, [rooms, reservations, rates, revenue]);

  // ==================== UPDATE FUNCTIONS ====================
  
  const updateRoomStatus = (roomNumber: string, status: string, housekeepingStatus?: string) => {
    setRooms(prevRooms => 
      prevRooms.map(room => 
        room.number === roomNumber 
          ? { ...room, status, housekeepingStatus: housekeepingStatus || room.housekeepingStatus }
          : room
      )
    );
    
    addAuditLog({
      id: `LOG${Date.now()}`,
      timestamp: new Date().toISOString(),
      user: 'Front Desk',
      action: 'Room Status Updated',
      module: 'Front Desk',
      details: `Room ${roomNumber} status changed to ${status}`
    });
    
    toast.success(`Room ${roomNumber} status updated to ${status}`);
  };

  const addReservation = (reservation: any) => {
    const newReservation = {
      ...reservation,
      id: `RES${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    
    setReservations(prev => [...prev, newReservation]);
    
    addAuditLog({
      id: `LOG${Date.now()}`,
      timestamp: new Date().toISOString(),
      user: 'Front Desk',
      action: 'Reservation Created',
      module: 'Reservations',
      details: `New reservation for ${reservation.guestName} - Room ${reservation.roomNumber}`
    });
    
    // Sync to OTAs
    syncOTAChannels();
    
    toast.success('Reservation created successfully');
  };

  const updateReservation = (id: string, updates: any) => {
    setReservations(prev => 
      prev.map(res => res.id === id ? { ...res, ...updates } : res)
    );
    
    addAuditLog({
      id: `LOG${Date.now()}`,
      timestamp: new Date().toISOString(),
      user: 'Front Desk',
      action: 'Reservation Updated',
      module: 'Reservations',
      details: `Reservation ${id} updated`
    });
  };

  const checkInGuest = (guestData: any) => {
    const newGuest = {
      ...guestData,
      id: `G${Date.now()}`,
      status: 'checked-in',
      checkIn: new Date().toISOString().split('T')[0]
    };
    
    setGuests(prev => [...prev, newGuest]);
    
    // Update room status
    updateRoomStatus(guestData.roomNumber, 'occupied', 'clean');
    
    // Update reservation status
    const reservation = reservations.find(r => r.guestEmail === guestData.email);
    if (reservation) {
      updateReservation(reservation.id, { status: 'confirmed' });
    }
    
    addAuditLog({
      id: `LOG${Date.now()}`,
      timestamp: new Date().toISOString(),
      user: 'Front Desk',
      action: 'Guest Check-In',
      module: 'Front Desk',
      details: `${guestData.name} checked into Room ${guestData.roomNumber}`
    });
    
    toast.success(`${guestData.name} checked in successfully to Room ${guestData.roomNumber}`);
  };

  const checkOutGuest = (guestId: string) => {
    const guest = guests.find(g => g.id === guestId);
    if (guest) {
      setGuests(prev => prev.filter(g => g.id !== guestId));
      
      // Update room status to dirty
      updateRoomStatus(guest.roomNumber, 'available', 'dirty');
      
      // Add to housekeeping tasks
      setHousekeepingTasks(prev => [...prev, {
        roomNumber: guest.roomNumber,
        status: 'dirty',
        priority: 'high',
        assignedTo: 'Pending Assignment',
        lastCleaned: null
      }]);
      
      addAuditLog({
        id: `LOG${Date.now()}`,
        timestamp: new Date().toISOString(),
        user: 'Front Desk',
        action: 'Guest Check-Out',
        module: 'Front Desk',
        details: `${guest.name} checked out from Room ${guest.roomNumber}`
      });
      
      toast.success(`${guest.name} checked out successfully from Room ${guest.roomNumber}`);
    }
  };

  const updateRate = (roomTypeId: string, channel: string, newRate: number) => {
    setRates(prev =>
      prev.map(rate =>
        rate.id === roomTypeId
          ? {
              ...rate,
              channels: { ...rate.channels, [channel]: newRate },
              lastUpdated: new Date().toISOString()
            }
          : rate
      )
    );
    
    addAuditLog({
      id: `LOG${Date.now()}`,
      timestamp: new Date().toISOString(),
      user: 'Revenue Manager',
      action: 'Rate Updated',
      module: 'Rates',
      details: `${roomTypeId} rate for ${channel} updated to $${newRate}`
    });
    
    // Sync to OTAs
    syncOTAChannels();
    
    toast.success(`Rate updated and synced to ${channel}`);
  };

  const updateHousekeepingTask = (roomNumber: string, status: string) => {
    setHousekeepingTasks(prev =>
      prev.map(task =>
        task.roomNumber === roomNumber
          ? { ...task, status, lastCleaned: new Date().toISOString() }
          : task
      )
    );
    
    // Update room housekeeping status
    setRooms(prevRooms =>
      prevRooms.map(room =>
        room.number === roomNumber
          ? { ...room, housekeepingStatus: status }
          : room
      )
    );
    
    addAuditLog({
      id: `LOG${Date.now()}`,
      timestamp: new Date().toISOString(),
      user: 'Housekeeping',
      action: 'Room Cleaned',
      module: 'Housekeeping',
      details: `Room ${roomNumber} marked as ${status}`
    });
    
    toast.success(`Room ${roomNumber} marked as ${status}`);
  };

  const syncOTAChannels = () => {
    setOtaSyncStatus({
      lastSync: new Date().toISOString(),
      status: 'syncing',
      channels: {
        'Booking.com': { status: 'syncing', lastSync: new Date().toISOString() },
        'Expedia': { status: 'syncing', lastSync: new Date().toISOString() },
        'Airbnb': { status: 'syncing', lastSync: new Date().toISOString() },
      }
    });
    
    // Simulate sync delay
    setTimeout(() => {
      setOtaSyncStatus({
        lastSync: new Date().toISOString(),
        status: 'synced',
        channels: {
          'Booking.com': { status: 'synced', lastSync: new Date().toISOString() },
          'Expedia': { status: 'synced', lastSync: new Date().toISOString() },
          'Airbnb': { status: 'synced', lastSync: new Date().toISOString() },
        }
      });
      
      toast.success('All OTA channels synced successfully');
    }, 2000);
  };

  const updateRevenue = (amount: number, type: string) => {
    setRevenue(prev => ({
      ...prev,
      daily: prev.daily + amount,
      transactions: [...prev.transactions, {
        amount,
        type,
        timestamp: new Date().toISOString()
      }]
    }));
  };

  const addAuditLog = (log: any) => {
    setAuditLogs(prev => [log, ...prev]);
  };

  const value = {
    rooms,
    updateRoomStatus,
    reservations,
    addReservation,
    updateReservation,
    guests,
    checkInGuest,
    checkOutGuest,
    rates,
    updateRate,
    housekeepingTasks,
    updateHousekeepingTask,
    otaSyncStatus,
    syncOTAChannels,
    dashboardMetrics,
    revenue,
    updateRevenue,
    auditLogs,
    addAuditLog
  };

  return <PMSContext.Provider value={value}>{children}</PMSContext.Provider>;
};
