import React, { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { generateYearlyHotelData } from '../utils/dataGenerator';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { checkInGuest as checkInGuestAction, checkOutGuest as checkOutGuestAction } from '../store/slices/guestsSlice';
import { updateRoomStatus as updateRoomStatusAction, assignGuestToRoom, clearRoomGuest } from '../store/slices/roomsSlice';
import CheckInFlow from './CheckInFlow';
import RoomGrid from './room-availability/RoomGrid';
import { 
  MOCK_ROOMS, 
  MOCK_BLOCKED_PERIODS, 
  MOCK_OTA_CHANNELS,
  getOtaStatusColor 
} from './room-availability/constants';
import { toast } from 'sonner';
import { 
  Calendar,
  Users,
  Clock,
  AlertTriangle,
  Eye,
  UserCheck,
  UserX,
  Bed,
  Settings,
  RefreshCw,
  Search,
  Plus,
  UserPlus,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Package,
  FileBarChart,
  Hotel,
  Grid,
  Building,
  Edit,
  CheckCircle,
  CreditCard,
  LogIn,
  LogOut as LogOutIcon,
  Mail,
  XCircle,
  Wrench,
  Calendar as CalendarIcon,
  Globe,
  ShoppingCart,
  Minus
} from 'lucide-react';

interface FrontDeskProps {
  hotelData?: any;
}

export default function FrontDesk({ hotelData }: FrontDeskProps) {
  // Get real-time data from Redux
  const dispatch = useAppDispatch();
  const pmsRooms = useAppSelector(state => state.rooms.rooms);
  const pmsGuests = useAppSelector(state => state.guests.guests);
  const pmsReservations = useAppSelector(state => state.reservations.reservations);
  
  const currentHotel = hotelData;
  const [currentSection, setCurrentSection] = useState('main'); // 'main', 'frontdesk', 'reservations', 'inventory', 'availability'
  const [currentView, setCurrentView] = useState('room'); // Changed default to 'room'
  const [currentDate, setCurrentDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [hotelStats, setHotelStats] = useState<ReturnType<typeof generateYearlyHotelData> | null>(null);
  const [checkInFlowOpen, setCheckInFlowOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [guestSearchResults, setGuestSearchResults] = useState<any[]>([]);
  
  // Room Availability state - use PMS data or fallback to MOCK for now
  const [selectedRoomFilter, setSelectedRoomFilter] = useState('all');
  const rooms = pmsRooms.length > 0 ? pmsRooms : MOCK_ROOMS; // Use PMS rooms if available
  const [blockedPeriods] = useState(MOCK_BLOCKED_PERIODS);
  const [otaChannels] = useState(MOCK_OTA_CHANNELS);
  
  // Room History state
  const [selectedRoomHistory, setSelectedRoomHistory] = useState<number | string | null>(null);
  const [roomHistoryOpen, setRoomHistoryOpen] = useState(false);
  const [historyTimePeriod, setHistoryTimePeriod] = useState('all');
  const [customHistoryStartDate, setCustomHistoryStartDate] = useState('');
  const [customHistoryEndDate, setCustomHistoryEndDate] = useState('');

  // Normalization helpers for mixed Guest/Reservation shapes
  type NormalizedBooking = {
    id: string;
    name: string;
    roomNumber: number | string;
    checkIn: Date;
    checkOut: Date;
    status: string;
    raw: any;
  };

  const toISODate = (d: Date) => d.toISOString().split('T')[0];

  const normalizeBooking = (x: any): NormalizedBooking => {
    const name: string = (x.guestName || x.fullName || x.name || '') as string;
    const rn = x.room ?? x.roomNumber ?? x?.room?.number ?? x.number;
    const roomNumber = typeof rn === 'number' ? rn : Number(rn);
    const checkInStr: string = (x.checkIn || x.checkInDate) as string;
    const checkOutStr: string = (x.checkOut || x.checkOutDate) as string;
    return {
      id: x.id ?? `${roomNumber}-${checkInStr ?? ''}`,
      name,
      roomNumber: Number.isNaN(roomNumber) ? x.roomNumber ?? x.room ?? '' : roomNumber,
      checkIn: new Date(checkInStr),
      checkOut: new Date(checkOutStr),
      status: x.status || 'reserved',
      raw: x,
    };
  };

  const normalizedReservations = useMemo<NormalizedBooking[]>(
    () => (hotelStats ? hotelStats.reservations.map(normalizeBooking) : []),
    [hotelStats]
  );
  const normalizedGuests = useMemo<NormalizedBooking[]>(
    () => pmsGuests.map(normalizeBooking),
    [pmsGuests]
  );

  // Mock room history data
  const getRoomHistory = (roomNumber:any) => {
    return [
      {
        id: 'H001',
        date: '2025-01-08',
        type: 'maintenance',
        category: 'plumbing',
        title: 'Bathroom Faucet Leak',
        description: 'Guest reported leaking faucet in bathroom sink',
        status: 'resolved',
        resolvedDate: '2025-01-09',
        technician: 'John Smith',
        cost: 85.00,
        notes: 'Replaced worn-out washer and O-ring. Tested for leaks - all clear.'
      },
      {
        id: 'H002',
        date: '2024-12-15',
        type: 'complaint',
        category: 'cleanliness',
        title: 'Room Cleanliness Issue',
        description: 'Guest complained about dust on furniture',
        status: 'resolved',
        resolvedDate: '2024-12-15',
        assignedTo: 'Housekeeping Team A',
        notes: 'Deep cleaned entire room. Guest satisfied with resolution.'
      },
      {
        id: 'H003',
        date: '2024-11-20',
        type: 'maintenance',
        category: 'hvac',
        title: 'AC Not Cooling Properly',
        description: 'Temperature not reaching set point',
        status: 'resolved',
        resolvedDate: '2024-11-21',
        technician: 'Mike Johnson',
        cost: 450.00,
        notes: 'Replaced faulty compressor. System tested and functioning normally.'
      },
      {
        id: 'H004',
        date: '2024-10-05',
        type: 'service',
        category: 'cleaning',
        title: 'Deep Cleaning',
        description: 'Scheduled quarterly deep cleaning',
        status: 'completed',
        completedDate: '2024-10-05',
        assignedTo: 'Housekeeping Team B',
        notes: 'Full deep clean including carpets, drapes, and furniture.'
      },
      {
        id: 'H005',
        date: '2024-09-12',
        type: 'maintenance',
        category: 'electrical',
        title: 'Light Fixture Not Working',
        description: 'Bedside lamp not turning on',
        status: 'resolved',
        resolvedDate: '2024-09-12',
        technician: 'David Lee',
        cost: 45.00,
        notes: 'Replaced faulty light switch. All fixtures working properly.'
      },
      {
        id: 'H006',
        date: '2024-08-28',
        type: 'status-change',
        category: 'operational',
        title: 'Room Status Changed to Out of Order',
        description: 'Room taken offline for minor renovation',
        status: 'completed',
        completedDate: '2024-09-02',
        notes: 'Repainted walls, replaced carpet, updated fixtures.'
      },
      {
        id: 'H007',
        date: '2024-07-15',
        type: 'complaint',
        category: 'noise',
        title: 'Noise Complaint',
        description: 'Guest reported excessive noise from HVAC unit',
        status: 'resolved',
        resolvedDate: '2024-07-16',
        technician: 'Mike Johnson',
        cost: 150.00,
        notes: 'Tightened loose components. Noise level reduced significantly.'
      },
      {
        id: 'H008',
        date: '2024-06-10',
        type: 'maintenance',
        category: 'plumbing',
        title: 'Shower Drain Slow',
        description: 'Water draining slowly in shower',
        status: 'resolved',
        resolvedDate: '2024-06-11',
        technician: 'John Smith',
        cost: 120.00,
        notes: 'Cleared hair clog from drain. Installed drain cover to prevent future issues.'
      }
    ];
  };
  
  // Inventory state
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [inventoryItems] = useState([
    {
      id: 'INV001',
      name: 'Toilet Paper',
      category: 'bathroom',
      currentStock: 150,
      minimumStock: 50,
      unit: 'rolls',
      costPerUnit: 2.50,
      supplier: 'Hotel Supply Co',
      lastOrdered: '2025-01-10',
      lastOrderQuantity: 200,
      status: 'in-stock'
    },
    {
      id: 'INV002',
      name: 'Bath Towels',
      category: 'linens',
      currentStock: 25,
      minimumStock: 30,
      unit: 'pieces',
      costPerUnit: 15.00,
      supplier: 'Linen World',
      lastOrdered: '2025-01-05',
      lastOrderQuantity: 50,
      status: 'low-stock'
    },
    {
      id: 'INV003',
      name: 'Bed Sheets (Queen)',
      category: 'linens',
      currentStock: 45,
      minimumStock: 20,
      unit: 'sets',
      costPerUnit: 25.00,
      supplier: 'Linen World',
      lastOrdered: '2025-01-08',
      lastOrderQuantity: 30,
      status: 'in-stock'
    },
    {
      id: 'INV004',
      name: 'All-Purpose Cleaner',
      category: 'cleaning',
      currentStock: 8,
      minimumStock: 12,
      unit: 'bottles',
      costPerUnit: 4.50,
      supplier: 'CleanPro Supplies',
      lastOrdered: '2024-12-28',
      lastOrderQuantity: 24,
      status: 'low-stock'
    },
    {
      id: 'INV005',
      name: 'Coffee Pods',
      category: 'amenities',
      currentStock: 2,
      minimumStock: 20,
      unit: 'boxes',
      costPerUnit: 12.00,
      supplier: 'Coffee Central',
      lastOrdered: '2024-12-20',
      lastOrderQuantity: 50,
      status: 'critical'
    }
  ]);
  
  const [maintenanceRecords] = useState([
    {
      id: 'MNT001',
      description: 'AC repair in Room 205',
      date: '2025-01-12',
      vendor: 'CoolAir HVAC',
      cost: 450.00,
      category: 'hvac',
      status: 'completed',
      notes: 'Replaced faulty compressor, system running normally'
    },
    {
      id: 'MNT002',
      description: 'Plumbing repair - bathroom faucet',
      date: '2025-01-10',
      vendor: 'Quick Fix Plumbing',
      cost: 125.00,
      category: 'plumbing',
      status: 'completed',
      notes: 'Replaced faucet cartridge, leak resolved'
    },
    {
      id: 'MNT003',
      description: 'Elevator maintenance',
      date: '2025-01-15',
      vendor: 'Elevator Solutions Inc',
      cost: 850.00,
      category: 'mechanical',
      status: 'scheduled',
      notes: 'Monthly maintenance check scheduled'
    }
  ]);
  
  // Reservations filter state
  const [reservationTimePeriod, setReservationTimePeriod] = useState('today');
  const [reservationStatusFilter, setReservationStatusFilter] = useState('all');
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedQuarter, setSelectedQuarter] = useState(Math.floor(new Date().getMonth() / 3) + 1);

  useEffect(() => {
    if (hotelData) {
      const stats = generateYearlyHotelData(hotelData.id, hotelData.rooms);
      setHotelStats(stats);
    }
  }, [hotelData]);

  // Enhanced guest search functionality (normalized)
  useEffect(() => {
    if (searchTerm.trim() && hotelStats) {
      const all = [...normalizedReservations, ...normalizedGuests];
      const q = searchTerm.toLowerCase();
      const results = all
        .filter((b) => (b.name || '').toLowerCase().includes(q))
        .map((b) => ({
          ...b.raw,
          searchType: b.status === 'checked-in' ? 'current' : b.checkIn > new Date() ? 'future' : 'past',
        }));
      setGuestSearchResults(results as any[]);
    } else {
      setGuestSearchResults([]);
    }
  }, [searchTerm, hotelStats, pmsGuests, normalizedReservations, normalizedGuests]);

  const handleRoomClick = (room: any) => {
    if (room.status === 'available') {
      setSelectedRoom(room);
      setCheckInFlowOpen(true);
    } else if (room.status === 'occupied') {
      const rn = room.number;
      const guestNorm = [...normalizedGuests, ...normalizedReservations].find(
        (b) => (b.roomNumber === rn || Number(b.roomNumber) === Number(rn)) && b.status === 'checked-in'
      );

      if (guestNorm) {
        toast.info(`Room ${room.number} is occupied by ${guestNorm.name}`, {
          description: `Check-out: ${toISODate(guestNorm.checkOut)}`,
        });
      }
    } else {
      toast.warning(`Room ${room.number} is currently ${room.status}`, {
        description: 'Please select an available room for check-in'
      });
    }
  };

  // Helper functions for room status colors (using royal gold theme)
  const getRoomStatusColor = (status: string): string => {
    switch (status) {
      case 'available':
        return 'var(--gold-primary)';
      case 'occupied':
        return 'var(--muted-foreground)';
      case 'maintenance':
        return 'var(--gold-primary)';
      case 'dirty':
        return 'var(--gold-primary)';
      case 'out-of-order':
        return 'var(--gold-primary)';
      default:
        return 'var(--gold-primary)';
    }
  };

  const getRoomStatusBg = (status: string): string => {
    switch (status) {
      case 'available':
        return 'var(--card)';
      case 'occupied':
        return 'var(--surface-tertiary)';
      case 'maintenance':
        return 'var(--surface-tertiary)';
      case 'dirty':
        return 'var(--surface-tertiary)';
      case 'out-of-order':
        return 'var(--surface-tertiary)';
      default:
        return 'var(--card)';
    }
  };

  // Helper functions for inventory
  const getStockStatusColor = (status: string): string => {
    switch (status) {
      case 'in-stock': return 'bg-success text-success-foreground';
      case 'low-stock': return 'bg-warning text-warning-foreground';
      case 'critical': return 'bg-error text-error-foreground';
      case 'out-of-stock': return 'bg-muted text-muted-foreground';
      default: return 'bg-info text-info-foreground';
    }
  };

  const getMaintenanceStatusColor = (status: string): string => {
    switch (status) {
      case 'completed': return 'bg-success text-success-foreground';
      case 'scheduled': return 'bg-info text-info-foreground';
      case 'in-progress': return 'bg-warning text-warning-foreground';
      case 'cancelled': return 'bg-muted text-muted-foreground';
      default: return 'bg-info text-info-foreground';
    }
  };

  // Helper function for room history
  const getHistoryTypeColor = (type: string): { bg: string; fg: string } => {
    switch (type) {
      case 'maintenance': return { bg: 'var(--warning)', fg: 'var(--warning-foreground)' };
      case 'complaint': return { bg: 'var(--error)', fg: 'var(--error-foreground)' };
      case 'service': return { bg: 'var(--success)', fg: 'var(--success-foreground)' };
      case 'status-change': return { bg: 'var(--accent)', fg: 'var(--accent-foreground)' };
      default: return { bg: 'var(--muted)', fg: 'var(--muted-foreground)' };
    }
  };

  const getHistoryTypeIcon = (type: string) => {
    switch (type) {
      case 'maintenance': return Wrench;
      case 'complaint': return AlertTriangle;
      case 'service': return CheckCircle;
      case 'status-change': return Settings;
      default: return Calendar;
    }
  };

  const getFilteredRoomHistory = (roomNumber: number | string | null) => {
    if (!roomNumber) return [];
    
    const history = getRoomHistory(roomNumber);
    const today = new Date();
    
    return history.filter(item => {
      const itemDate = new Date(item.date);
      
      switch (historyTimePeriod) {
        case 'month':
          const monthAgo = new Date(today);
          monthAgo.setMonth(monthAgo.getMonth() - 1);
          return itemDate >= monthAgo;
        case '6months':
          const sixMonthsAgo = new Date(today);
          sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
          return itemDate >= sixMonthsAgo;
        case 'year':
          const yearAgo = new Date(today);
          yearAgo.setFullYear(yearAgo.getFullYear() - 1);
          return itemDate >= yearAgo;
        case 'custom':
          if (customHistoryStartDate && customHistoryEndDate) {
            return itemDate >= new Date(customHistoryStartDate) && itemDate <= new Date(customHistoryEndDate);
          }
          return true;
        default:
          return true;
      }
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };

  

  const handleCheckInComplete = (guestData: any, roomNumber: number | string) => {
    // Check-in is now handled by Redux in CheckInFlow component
    // This callback just closes the dialog and updates local hotel stats
    setHotelStats(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        rooms: prev.rooms.map(room => 
          room.number === roomNumber 
            ? { ...room, status: 'occupied' }
            : room
        ),
        currentOccupancy: prev.currentOccupancy + 1,
        availableRooms: prev.availableRooms - 1
      };
    });
  };

  // Date navigation for tape view
  const changeDate = (days: number) => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + days);
    setCurrentDate(newDate.toISOString().split('T')[0]);
  };

  // Helper function to get reservation status color
  const getReservationStatusColor = (status: string): { bg: string; fg: string } => {
    switch (status) {
      case 'confirmed': return { bg: 'var(--success)', fg: 'var(--success-foreground)' };
      case 'checked-in': return { bg: 'var(--accent)', fg: 'var(--accent-foreground)' };
      case 'checked-out': return { bg: 'var(--muted)', fg: 'var(--muted-foreground)' };
      case 'cancelled': return { bg: 'var(--error)', fg: 'var(--error-foreground)' };
      case 'no-show': return { bg: 'var(--warning)', fg: 'var(--warning-foreground)' };
      case 'pending': return { bg: 'var(--info)', fg: 'var(--info-foreground)' };
      default: return { bg: 'var(--muted)', fg: 'var(--muted-foreground)' };
    }
  };

  // Helper function to filter reservations by time period
  const getFilteredReservations = (): any[] => {
    if (!hotelStats) return [];
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    let filtered = hotelStats.reservations;
    
    // Filter by time period
    switch (reservationTimePeriod) {
      case 'today':
        filtered = filtered.filter(r => {
          const checkIn = new Date(r.checkIn);
          checkIn.setHours(0, 0, 0, 0);
          return checkIn.getTime() === today.getTime();
        });
        break;
      case 'yesterday':
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        filtered = filtered.filter(r => {
          const checkIn = new Date(r.checkIn);
          checkIn.setHours(0, 0, 0, 0);
          return checkIn.getTime() === yesterday.getTime();
        });
        break;
      case 'last-week':
        const lastWeekStart = new Date(today);
        lastWeekStart.setDate(lastWeekStart.getDate() - 7);
        filtered = filtered.filter(r => {
          const checkIn = new Date(r.checkIn);
          return checkIn >= lastWeekStart && checkIn <= today;
        });
        break;
      case 'monthly':
        filtered = filtered.filter(r => {
          const checkIn = new Date(r.checkIn);
          return checkIn.getMonth() === selectedMonth && checkIn.getFullYear() === selectedYear;
        });
        break;
      case 'quarterly':
        const quarterMonths: Record<number, number[]> = {
          1: [0, 1, 2],
          2: [3, 4, 5],
          3: [6, 7, 8],
          4: [9, 10, 11]
        };
        filtered = filtered.filter(r => {
          const checkIn = new Date(r.checkIn);
          return quarterMonths[selectedQuarter].includes(checkIn.getMonth()) && 
                 checkIn.getFullYear() === selectedYear;
        });
        break;
      case 'yearly':
        filtered = filtered.filter(r => {
          const checkIn = new Date(r.checkIn);
          return checkIn.getFullYear() === selectedYear;
        });
        break;
      default:
        break;
    }
    
    // Filter by status
    if (reservationStatusFilter !== 'all') {
      filtered = filtered.filter(r => r.status === reservationStatusFilter);
    }
    
    return filtered;
  };

  if (!hotelStats) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="flex items-center space-x-3">
          <div className="animate-spin w-6 h-6 border-2 border-t-transparent rounded-full" style={{ borderColor: 'var(--gold-primary)', borderTopColor: 'transparent' }}></div>
          <span style={{ color: 'var(--muted-foreground)' }}>Loading front desk data...</span>
        </div>
      </div>
    );
  }

  // Main Front Desk Module Selection Screen
  if (currentSection === 'main') {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold" style={{ color: 'var(--foreground)' }}>Front Desk Operations</h2>
          <p className="mt-1" style={{ color: 'var(--muted-foreground)' }}>Access all front desk modules and operations</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Front Desk Operations Card */}
          <Card 
            className="cursor-pointer hover:shadow-elevated transition-all duration-200 rounded-xl"
            style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
            onClick={() => setCurrentSection('frontdesk')}
          >
            <CardHeader className="text-center pb-4">
              <div 
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                style={{ backgroundColor: 'var(--primary)' }}
              >
                <Users className="h-8 w-8" style={{ color: 'var(--primary-foreground)' }} />
              </div>
              <CardTitle style={{ color: 'var(--foreground)' }}>Front Desk</CardTitle>
              <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                Check-ins, check-outs, and room management
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Badge variant="outline" style={{ borderColor: 'var(--primary)', color: 'var(--primary)' }}>
                {hotelStats.currentOccupancy} Occupied
              </Badge>
            </CardContent>
          </Card>



          {/* Reservations Card */}
          <Card 
            className="cursor-pointer hover:shadow-elevated transition-all duration-200 rounded-xl"
            style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
            onClick={() => setCurrentSection('reservations')}
          >
            <CardHeader className="text-center pb-4">
              <div 
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                style={{ backgroundColor: 'var(--success)' }}
              >
                <Calendar className="h-8 w-8" style={{ color: 'var(--primary-foreground)' }} />
              </div>
              <CardTitle style={{ color: 'var(--foreground)' }}>Reservations</CardTitle>
              <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                Manage bookings and reservation modifications
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Badge variant="outline" style={{ borderColor: 'var(--success)', color: 'var(--success)' }}>
                {hotelStats.reservations.filter(r => r.status === 'confirmed').length} Active
              </Badge>
            </CardContent>
          </Card>

          {/* Inventory Card */}
          <Card 
            className="cursor-pointer hover:shadow-elevated transition-all duration-200 rounded-xl"
            style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
            onClick={() => setCurrentSection('inventory')}
          >
            <CardHeader className="text-center pb-4">
              <div 
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                style={{ backgroundColor: 'var(--warning)' }}
              >
                <Package className="h-8 w-8" style={{ color: 'var(--primary-foreground)' }} />
              </div>
              <CardTitle style={{ color: 'var(--foreground)' }}>Inventory</CardTitle>
              <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                Track supplies, amenities, and stock levels
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Badge variant="outline" style={{ borderColor: 'var(--warning)', color: 'var(--warning)' }}>
                85% Stocked
              </Badge>
            </CardContent>
          </Card>

          {/* Room Availability Card */}
          <Card 
            className="cursor-pointer hover:shadow-elevated transition-all duration-200 rounded-xl"
            style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
            onClick={() => setCurrentSection('availability')}
          >
            <CardHeader className="text-center pb-4">
              <div 
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                style={{ backgroundColor: 'var(--info)' }}
              >
                <Bed className="h-8 w-8" style={{ color: 'var(--primary-foreground)' }} />
              </div>
              <CardTitle style={{ color: 'var(--foreground)' }}>Room Availability</CardTitle>
              <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                View room status and availability calendar
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Badge variant="outline" style={{ borderColor: 'var(--info)', color: 'var(--info)' }}>
                {hotelStats.availableRooms} Available
              </Badge>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Enhanced room layout with proper numbering
  const generateHotelLayout = () => {
    const rooms = hotelStats.rooms.map(r => ({ ...r, numberNum: Number(r.number) }));
    
    return {
      groundFloor: {
        rightSide1: rooms.filter(r => [101, 102, 103, 104, 105].includes(r.numberNum)),
        middle: rooms.filter(r => [106, 107, 108, 109, 110, 111, 112].includes(r.numberNum)),
        rightSide2: rooms.filter(r => [114, 115, 116, 117, 118, 119, 120, 121, 122, 123].includes(r.numberNum))
      },
      firstFloor: {
        middle: rooms.filter(r => [124, 125, 126, 127, 128, 129, 130, 131].includes(r.numberNum))
      }
    };
  };

  const hotelLayout = generateHotelLayout();

  const pendingCheckouts = normalizedReservations.filter(
    (b) => b.status === 'checked-in' && b.checkOut <= new Date(currentDate)
  );
  const expectedArrivals = normalizedReservations.filter(
    (b) => b.status === 'confirmed' && toISODate(b.checkIn) === currentDate
  );

  // Generate tape view data with enhanced navigation
  const generateTapeViewData = () => {
    const baseDate = new Date(currentDate);
    const days = [];
    
    for (let i = -3; i <= 7; i++) {
      const date = new Date(baseDate);
      date.setDate(baseDate.getDate() + i);
      
      const dateStr = date.toISOString().split('T')[0];
      const bookings = [...normalizedReservations, ...normalizedGuests].filter(
        (b) => b.checkIn <= date && b.checkOut > date
      );
      
      days.push({
        date: dateStr,
        dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNumber: date.getDate(),
        isToday: dateStr === new Date().toISOString().split('T')[0],
        isSelected: dateStr === currentDate,
        bookings: bookings.slice(0, 12)
      });
    }
    
    return days;
  };

  const tapeViewData = generateTapeViewData();

  return (
    <div className="space-y-6">
      {/* Header with Back Button */}
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <Button 
            variant="outline" 
            onClick={() => setCurrentSection('main')}
            className="rounded-lg"
            style={{ borderColor: '#E5E7EB' }}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Main
          </Button>
          <div>
            <h2 className="text-3xl font-bold" style={{ color: '#1F2937' }}>
              {currentSection === 'frontdesk' && 'Front Desk Operations'}
              {currentSection === 'reservations' && 'Reservations Management'}
              {currentSection === 'inventory' && 'Inventory Management'}
              {currentSection === 'availability' && 'Room Availability'}
            </h2>
            <p className="mt-1" style={{ color: '#6B7280' }}>
              {currentSection === 'frontdesk' && 'Manage daily hotel operations and guest check-ins'}
              {currentSection === 'reservations' && 'View and manage guest reservations'}
              {currentSection === 'inventory' && 'Track and manage hotel inventory'}
              {currentSection === 'availability' && 'Monitor room availability and status'}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Label htmlFor="date" style={{ color: '#1F2937' }}>Current Date:</Label>
            <Input
              id="date"
              type="date"
              value={currentDate}
              onChange={(e) => setCurrentDate(e.target.value)}
              className="w-40 rounded-lg"
              style={{ border: '1px solid #E5E7EB' }}
            />
          </div>
          <Button 
            variant="outline" 
            size="sm"
            className="rounded-lg"
            style={{ borderColor: '#E5E7EB' }}
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Front Desk Operations */}
      {currentSection === 'frontdesk' && (
        <>
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="p-4 shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium" style={{ color: 'var(--muted-foreground)' }}>Pending Checkouts</p>
                  <p className="text-2xl font-bold" style={{ color: 'var(--gold-primary)' }}>{pendingCheckouts.length}</p>
                </div>
                <UserX className="h-8 w-8" style={{ color: 'var(--gold-primary)' }} />
              </div>
            </Card>
            <Card className="p-4 shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium" style={{ color: 'var(--muted-foreground)' }}>Expected Arrivals</p>
                  <p className="text-2xl font-bold" style={{ color: 'var(--gold-primary)' }}>{expectedArrivals.length}</p>
                </div>
                <UserCheck className="h-8 w-8" style={{ color: 'var(--gold-primary)' }} />
              </div>
            </Card>
            <Card className="p-4 shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium" style={{ color: 'var(--muted-foreground)' }}>Dirty Rooms</p>
                  <p className="text-2xl font-bold" style={{ color: 'var(--gold-primary)' }}>{hotelStats.dirtyRooms}</p>
                </div>
                <AlertTriangle className="h-8 w-8" style={{ color: 'var(--gold-primary)' }} />
              </div>
            </Card>
            <Card className="p-4 shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium" style={{ color: 'var(--muted-foreground)' }}>Available Rooms</p>
                  <p className="text-2xl font-bold" style={{ color: 'var(--gold-primary)' }}>{hotelStats.availableRooms}</p>
                </div>
                <Bed className="h-8 w-8" style={{ color: 'var(--gold-primary)' }} />
              </div>
            </Card>
          </div>

          {/* View Controls and Search with New Shift */}
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 p-1 rounded-lg" style={{ backgroundColor: 'var(--surface-tertiary)', border: '1px solid var(--border)' }}>
                <Button
                  variant={currentView === 'room' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setCurrentView('room')}
                  className="rounded-lg"
                  style={currentView === 'room' ? { backgroundColor: 'var(--gold-primary)', color: 'var(--primary-foreground)' } : {}}
                >
                  <Grid className="h-4 w-4 mr-2" />
                  Room View
                </Button>
                <Button
                  variant={currentView === 'tape' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setCurrentView('tape')}
                  className="rounded-lg"
                  style={currentView === 'tape' ? { backgroundColor: 'var(--gold-primary)', color: 'var(--primary-foreground)' } : {}}
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Tape View
                </Button>
                <Button
                  variant={currentView === 'hotel' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setCurrentView('hotel')}
                  className="rounded-lg"
                  style={currentView === 'hotel' ? { backgroundColor: 'var(--gold-primary)', color: 'var(--primary-foreground)' } : {}}
                >
                  <Building className="h-4 w-4 mr-2" />
                  Hotel Layout
                </Button>
              </div>

              {/* New Shift Dialog */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-lg"
                    style={{ borderColor: 'var(--gold-primary)', color: 'var(--gold-primary)' }}
                  >
                    <LogIn className="h-4 w-4 mr-2" />
                    New Shift
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-lg rounded-xl" style={{ backgroundColor: '#FFFFFF' }}>
                  <DialogHeader>
                    <DialogTitle style={{ color: '#1F2937' }}>Start New Shift</DialogTitle>
                    <DialogDescription style={{ color: '#6B7280' }}>
                      Begin a new work shift for front desk operations
                    </DialogDescription>
                  </DialogHeader>
                  
                  <div className="space-y-4">
                    <div>
                      <Label style={{ color: '#1F2937' }}>Staff Member *</Label>
                      <Select>
                        <SelectTrigger className="mt-2 rounded-lg" style={{ border: '1px solid #E5E7EB' }}>
                          <SelectValue placeholder="Select staff member" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="harry">Harry (Manager)</SelectItem>
                          <SelectItem value="sarah">Sarah (Front Desk)</SelectItem>
                          <SelectItem value="mike">Mike (Front Desk)</SelectItem>
                          <SelectItem value="lisa">Lisa (Assistant Manager)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label style={{ color: '#1F2937' }}>Shift Start Time *</Label>
                        <Input
                          type="time"
                          defaultValue={new Date().toTimeString().slice(0, 5)}
                          className="mt-2 rounded-lg"
                          style={{ border: '1px solid #E5E7EB' }}
                        />
                      </div>
                      <div>
                        <Label style={{ color: '#1F2937' }}>Expected End Time</Label>
                        <Input
                          type="time"
                          className="mt-2 rounded-lg"
                          style={{ border: '1px solid #E5E7EB' }}
                        />
                      </div>
                    </div>

                    <div>
                      <Label style={{ color: '#1F2937' }}>Opening Cash Count (USD)</Label>
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="500.00"
                        className="mt-2 rounded-lg"
                        style={{ border: '1px solid #E5E7EB' }}
                      />
                      <p className="text-xs mt-1" style={{ color: '#6B7280' }}>
                        Enter the starting cash amount in the register
                      </p>
                    </div>

                    <div>
                      <Label style={{ color: '#1F2937' }}>Shift Notes</Label>
                      <Textarea
                        placeholder="Any important notes for this shift..."
                        rows={3}
                        className="mt-2 rounded-lg"
                        style={{ border: '1px solid #E5E7EB' }}
                      />
                    </div>

                    <div className="p-4 rounded-lg" style={{ backgroundColor: '#F0F9FF', border: '1px solid #0EA5E9' }}>
                      <h4 className="font-medium mb-2 flex items-center" style={{ color: '#0284C7' }}>
                        <Clock className="h-4 w-4 mr-2" />
                        Shift Summary
                      </h4>
                      <div className="text-sm space-y-1" style={{ color: '#0369A1' }}>
                        <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
                        <p><strong>Current Time:</strong> {new Date().toLocaleTimeString()}</p>
                        <p><strong>Hotel Status:</strong> {hotelStats.currentOccupancy}/{hotelStats.totalRooms || 30} rooms occupied</p>
                      </div>
                    </div>

                    <div className="flex justify-end space-x-3">
                      <Button
                        variant="outline"
                        className="rounded-lg"
                        style={{ borderColor: '#E5E7EB' }}
                      >
                        Cancel
                      </Button>
                      <Button
                        className="rounded-lg"
                        style={{ backgroundColor: '#10B981', color: '#FFFFFF' }}
                        onClick={() => {
                          toast.success('New shift started successfully!', {
                            description: 'Shift has been logged and you can now begin front desk operations'
                          });
                        }}
                      >
                        <LogIn className="h-4 w-4 mr-2" />
                        Start Shift
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              
              {currentView === 'tape' && (
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => changeDate(-30)}
                    className="rounded-lg"
                    style={{ borderColor: '#E5E7EB' }}
                  >
                    <ChevronLeft className="h-4 w-4 mr-2" />
                    Previous Month
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => changeDate(30)}
                    className="rounded-lg"
                    style={{ borderColor: '#E5E7EB' }}
                  >
                    Next Month
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              )}
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4" style={{ color: '#6B7280' }} />
                <Input
                  placeholder="Search guests by name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64 rounded-lg"
                  style={{ border: '1px solid #E5E7EB' }}
                />
                
                {/* Guest Search Results */}
                {guestSearchResults.length > 0 && (
                  <div 
                    className="absolute top-full left-0 w-full mt-1 rounded-lg shadow-lg border z-50 max-h-60 overflow-y-auto"
                    style={{ backgroundColor: '#FFFFFF', borderColor: '#E5E7EB' }}
                  >
                    {guestSearchResults.map((guest, index) => (
                      <div 
                        key={index}
                        className="p-3 hover:bg-gray-50 border-b last:border-b-0 cursor-pointer"
                        style={{ borderColor: '#E5E7EB' }}
                        onClick={() => {
                          toast.info(`${guest.guestName || guest.fullName} - ${guest.searchType === 'current' ? 'Currently staying' : guest.searchType === 'future' ? 'Future reservation' : 'Past stay'}`, {
                            description: `Room ${guest.room || guest.roomNumber} | ${guest.checkIn || guest.checkInDate} to ${guest.checkOut || guest.checkOutDate}`
                          });
                          setSearchTerm('');
                          setGuestSearchResults([]);
                        }}
                      >
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium" style={{ color: '#1F2937' }}>
                              {guest.guestName || guest.fullName}
                            </p>
                            <p className="text-sm" style={{ color: '#6B7280' }}>
                              Room {guest.room || guest.roomNumber} | {guest.checkIn || guest.checkInDate}
                            </p>
                          </div>
                          <Badge 
                            variant="outline"
                            style={{
                              borderColor: guest.searchType === 'current' ? '#10B981' : guest.searchType === 'future' ? '#3B82F6' : '#6B7280',
                              color: guest.searchType === 'current' ? '#10B981' : guest.searchType === 'future' ? '#3B82F6' : '#6B7280'
                            }}
                          >
                            {guest.searchType === 'current' ? 'Current' : guest.searchType === 'future' ? 'Future' : 'Past'}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div 
                className="px-3 py-2 rounded-lg text-sm"
                style={{ backgroundColor: '#EFF6FF', color: '#1E3A8A', border: '1px solid #DBEAFE' }}
              >
                <UserPlus className="h-4 w-4 inline mr-1" />
                Click available rooms to check-in guests
              </div>
            </div>
          </div>

          {/* Room View - Default */}
          {currentView === 'room' && (
            <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
              <div className="p-6">
                <h3 className="font-semibold mb-1" style={{ color: 'var(--foreground)' }}>Room Status Overview</h3>
                <p className="text-sm mb-6" style={{ color: 'var(--muted-foreground)' }}>
                  Current status of all hotel rooms. Click available rooms to check-in guests.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {hotelStats.rooms.map((room) => {
                    const reservation = [...normalizedReservations, ...normalizedGuests].find(b => 
                      (b.roomNumber === room.number || Number(b.roomNumber) === Number(room.number)) && 
                      b.status === 'checked-in'
                    );
                    const isAvailable = room.status === 'available';
                    
                    return (
                      <button
                        key={room.number}
                        onClick={() => handleRoomClick(room)}
                        className={`p-4 rounded-xl border-2 text-left transition-all ${
                          isAvailable ? 'hover:shadow-elevated cursor-pointer' : 'cursor-default'
                        }`}
                        style={{
                          borderColor: `${getRoomStatusColor(room.status)}50`,
                          backgroundColor: getRoomStatusBg(room.status)
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold" style={{ color: 'var(--foreground)' }}>Room {room.number}</h3>
                            <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>{room.type}</p>
                          </div>
                          <div 
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: getRoomStatusColor(room.status) }}
                          />
                        </div>
                        {reservation && (
                          <div className="mt-2">
                            <p className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>
                              {reservation.name}
                            </p>
                            <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                              Checkout: {toISODate(reservation.checkOut)}
                            </p>
                          </div>
                        )}
                        <Badge 
                          variant="outline" 
                          className="mt-2 capitalize font-medium"
                          style={{ 
                            borderColor: getRoomStatusColor(room.status),
                            color: getRoomStatusColor(room.status)
                          }}
                        >
                          {room.status}
                        </Badge>
                        {isAvailable && (
                          <div className="mt-2 text-xs font-medium" style={{ color: 'var(--gold-primary)' }}>
                            Click to check-in guest
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </Card>
          )}

          {/* Tape View - Timeline */}
          {currentView === 'tape' && (
            <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
              <div className="p-6">
                <h3 className="font-semibold mb-1" style={{ color: 'var(--foreground)' }}>Reservation Tape View</h3>
                <p className="text-sm mb-6" style={{ color: 'var(--muted-foreground)' }}>
                  Timeline view of all reservations and room occupancy.
                </p>
                
                {/* Date Header */}
                <div className="mb-4 flex items-center justify-between">
                  <div className="text-lg font-semibold" style={{ color: 'var(--foreground)' }}>
                    {new Date(currentDate).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </div>
                </div>

                {/* Room Timeline */}
                <div className="space-y-2">
                  {hotelStats.rooms.map((room) => {
                    const reservation = [...normalizedReservations, ...normalizedGuests].find(b => 
                      (b.roomNumber === room.number || Number(b.roomNumber) === Number(room.number)) && 
                      b.status === 'checked-in'
                    );
                    
                    return (
                      <div key={room.number} className="flex items-center space-x-4 p-3 rounded-lg" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                        <div className="w-20 text-sm font-medium" style={{ color: 'var(--foreground)' }}>
                          Room {room.number}
                        </div>
                        <div className="flex-1 relative h-8 rounded-lg" style={{ backgroundColor: 'var(--surface-tertiary)' }}>
                          {reservation ? (
                            <div 
                              className="absolute inset-y-0 left-0 right-0 rounded-lg flex items-center px-3"
                              style={{ backgroundColor: 'var(--gold-primary)' }}
                            >
                              <span className="text-xs font-medium text-white">{reservation.name}</span>
                            </div>
                          ) : (
                            <div className="absolute inset-y-0 left-0 right-0 rounded-lg flex items-center px-3">
                              <span className="text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>
                                Available
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="w-24 text-xs" style={{ color: 'var(--muted-foreground)' }}>
                          {room.status}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Card>
          )}

          {/* Hotel Layout View */}
          {currentView === 'hotel' && (
            <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
              <div className="p-6">
                <h3 className="font-semibold mb-1" style={{ color: 'var(--foreground)' }}>Hotel Layout</h3>
                <p className="text-sm mb-6" style={{ color: 'var(--muted-foreground)' }}>
                  Visual layout of hotel floors and room arrangement.
                </p>
                
                {/* Floor Layout */}
                <div className="space-y-8">
                  {/* Floor 1 */}
                  <div>
                    <h4 className="font-medium mb-4" style={{ color: 'var(--foreground)' }}>Ground Floor</h4>
                    <div className="relative">
                      {/* Elevator */}
                      <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--surface-tertiary)' }}>
                        <span className="text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>ELEV</span>
                      </div>
                      
                      {/* Reception */}
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--gold-primary)' }}>
                        <span className="text-xs font-medium text-white">Reception</span>
                      </div>
                      
                      {/* Ground floor rooms (101-110) */}
                      <div className="grid grid-cols-5 gap-2 mt-16">
                        {hotelStats.rooms.filter(room => Number(room.number) >= 101 && Number(room.number) <= 110).map((room: any) => {
                          const reservation = [...hotelStats.reservations, ...pmsGuests].find((r: any) => 
                            (r.room === room.number || r.roomNumber === room.number) && 
                            (r.status === 'checked-in' || r.roomNumber === room.number)
                          );
                          
                          return (
                            <button
                              key={room.number}
                              onClick={() => handleRoomClick(room)}
                              className="w-16 h-12 rounded-lg border-2 flex items-center justify-center text-xs font-medium transition-all hover:shadow-md"
                              style={{
                                borderColor: getRoomStatusColor(room.status),
                                backgroundColor: getRoomStatusBg(room.status),
                                color: room.status === 'occupied' ? 'var(--muted-foreground)' : 'var(--gold-primary)'
                              }}
                            >
                              {room.number}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Floor 2 */}
                  <div>
                    <h4 className="font-medium mb-4" style={{ color: 'var(--foreground)' }}>Second Floor</h4>
                    <div className="relative">
                      {/* Elevator */}
                      <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--surface-tertiary)' }}>
                        <span className="text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>ELEV</span>
                      </div>
                      
                      {/* Second floor rooms (201-210) */}
                      <div className="grid grid-cols-5 gap-2 mt-16">
                        {hotelStats.rooms.filter(room => Number(room.number) >= 201 && Number(room.number) <= 210).map((room: any) => {
                          const reservation = [...hotelStats.reservations, ...pmsGuests].find((r: any) => 
                            (r.room === room.number || r.roomNumber === room.number) && 
                            (r.status === 'checked-in' || r.roomNumber === room.number)
                          );
                          
                          return (
                            <button
                              key={room.number}
                              onClick={() => handleRoomClick(room)}
                              className="w-16 h-12 rounded-lg border-2 flex items-center justify-center text-xs font-medium transition-all hover:shadow-md"
                              style={{
                                borderColor: getRoomStatusColor(room.status),
                                backgroundColor: getRoomStatusBg(room.status),
                                color: room.status === 'occupied' ? 'var(--muted-foreground)' : 'var(--gold-primary)'
                              }}
                            >
                              {room.number}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Floor 3 */}
                  <div>
                    <h4 className="font-medium mb-4" style={{ color: 'var(--foreground)' }}>Third Floor</h4>
                    <div className="relative">
                      {/* Elevator */}
                      <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--surface-tertiary)' }}>
                        <span className="text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>ELEV</span>
                      </div>
                      
                      {/* Third floor rooms (301-310) */}
                      <div className="grid grid-cols-5 gap-2 mt-16">
                        {hotelStats.rooms.filter(room => Number(room.number) >= 301 && Number(room.number) <= 310).map((room: any) => {
                          const reservation = [...hotelStats.reservations, ...pmsGuests].find((r: any) => 
                            (r.room === room.number || r.roomNumber === room.number) && 
                            (r.status === 'checked-in' || r.roomNumber === room.number)
                          );
                          
                          return (
                            <button
                              key={room.number}
                              onClick={() => handleRoomClick(room)}
                              className="w-16 h-12 rounded-lg border-2 flex items-center justify-center text-xs font-medium transition-all hover:shadow-md"
                              style={{
                                borderColor: getRoomStatusColor(room.status),
                                backgroundColor: getRoomStatusBg(room.status),
                                color: room.status === 'occupied' ? 'var(--muted-foreground)' : 'var(--gold-primary)'
                              }}
                            >
                              {room.number}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Legend */}
                <div className="mt-8 flex flex-wrap gap-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: 'var(--card)' }}></div>
                    <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Available</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: 'var(--surface-tertiary)' }}></div>
                    <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Occupied</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: 'var(--gold-primary)' }}></div>
                    <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Room Border</span>
                  </div>
                </div>
              </div>
            </Card>
          )}
        </>
      )}

      {/* Reservations Section with Email Credit Card Authorization */}
      {currentSection === 'reservations' && (
        <Card className="shadow-card rounded-xl" style={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB' }}>
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="font-semibold mb-1" style={{ color: '#1F2937' }}>Reservations Management</h3>
                <p className="text-sm" style={{ color: '#6B7280' }}>
                  Manage guest reservations, modifications, and send secure credit card authorization forms via email.
                </p>
              </div>
              
              <div className="flex space-x-3">
                {/* Email Credit Card Authorization Dialog */}
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      className="rounded-lg"
                      style={{ borderColor: '#F59E0B', color: '#F59E0B' }}
                    >
                      <Mail className="h-4 w-4 mr-2" />
                      Email Card Authorization
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl rounded-xl" style={{ backgroundColor: '#FFFFFF' }}>
                    <DialogHeader>
                      <DialogTitle style={{ color: '#1F2937' }}>Send Credit Card Authorization Form</DialogTitle>
                      <DialogDescription style={{ color: '#6B7280' }}>
                        Send a secure credit card authorization form to the guest via email
                      </DialogDescription>
                    </DialogHeader>
                    
                    <div className="space-y-6">
                      {/* Guest Selection */}
                      <div>
                        <Label style={{ color: '#1F2937' }}>Select Reservation *</Label>
                        <Select>
                          <SelectTrigger className="mt-2 rounded-lg" style={{ border: '1px solid #E5E7EB' }}>
                            <SelectValue placeholder="Select reservation for authorization" />
                          </SelectTrigger>
                          <SelectContent>
                            {hotelStats.reservations.filter(r => r.status === 'confirmed').map((reservation) => (
                              <SelectItem key={reservation.id} value={reservation.id}>
                                {reservation.guestName} - Room {reservation.room} ({reservation.checkIn})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Guest Email Information */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label style={{ color: '#1F2937' }}>Guest Name</Label>
                          <Input
                            placeholder="John Doe"
                            className="mt-2 rounded-lg"
                            style={{ border: '1px solid #E5E7EB' }}
                          />
                        </div>
                        <div>
                          <Label style={{ color: '#1F2937' }}>Guest Email *</Label>
                          <Input
                            type="email"
                            placeholder="guest@example.com"
                            className="mt-2 rounded-lg"
                            style={{ border: '1px solid #E5E7EB' }}
                          />
                          <p className="text-xs mt-1" style={{ color: '#6B7280' }}>
                            Authorization form will be sent to this email
                          </p>
                        </div>
                      </div>

                      {/* Authorization Details */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label style={{ color: '#1F2937' }}>Authorization Amount *</Label>
                          <Input
                            type="number"
                            step="0.01"
                            placeholder="288.00"
                            className="mt-2 rounded-lg"
                            style={{ border: '1px solid #E5E7EB' }}
                          />
                          <p className="text-xs mt-1" style={{ color: '#6B7280' }}>
                            Total amount to authorize
                          </p>
                        </div>
                        <div>
                          <Label style={{ color: '#1F2937' }}>Authorization Type</Label>
                          <Select>
                            <SelectTrigger className="mt-2 rounded-lg" style={{ border: '1px solid #E5E7EB' }}>
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="full">Full Stay Amount</SelectItem>
                              <SelectItem value="deposit">Security Deposit</SelectItem>
                              <SelectItem value="partial">Partial Payment</SelectItem>
                              <SelectItem value="incidentals">Incidentals Hold</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {/* Form Expiration */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label style={{ color: '#1F2937' }}>Form Expires</Label>
                          <Select>
                            <SelectTrigger className="mt-2 rounded-lg" style={{ border: '1px solid #E5E7EB' }}>
                              <SelectValue placeholder="Select expiration" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="24h">24 Hours</SelectItem>
                              <SelectItem value="48h">48 Hours</SelectItem>
                              <SelectItem value="72h">72 Hours</SelectItem>
                              <SelectItem value="1week">1 Week</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label style={{ color: '#1F2937' }}>Notification Method</Label>
                          <Select>
                            <SelectTrigger className="mt-2 rounded-lg" style={{ border: '1px solid #E5E7EB' }}>
                              <SelectValue placeholder="Select method" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="email">Email Only</SelectItem>
                              <SelectItem value="sms">SMS + Email</SelectItem>
                              <SelectItem value="phone">Phone Follow-up</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {/* Email Template Preview */}
                      <div className="p-4 rounded-lg" style={{ backgroundColor: '#F0F9FF', border: '1px solid #0EA5E9' }}>
                        <h4 className="font-medium mb-2 flex items-center" style={{ color: '#0284C7' }}>
                          <Mail className="h-4 w-4 mr-2" />
                          Email Preview
                        </h4>
                        <div className="text-sm space-y-2" style={{ color: '#0369A1' }}>
                          <p><strong>Subject:</strong> Credit Card Authorization Required - {currentHotel?.name || 'Hotel'}</p>
                          <p><strong>To:</strong> guest@example.com</p>
                          <div className="p-3 mt-2 rounded border-l-4" style={{ backgroundColor: '#FFFFFF', borderColor: '#0EA5E9' }}>
                            <p className="text-xs" style={{ color: '#6B7280' }}>
                              Dear Guest,<br/><br/>
                              Please complete the secure credit card authorization form for your upcoming stay. 
                              The form includes SSL encryption and expires in 48 hours.<br/><br/>
                              <strong>Authorization Amount:</strong> $288.00<br/>
                              <strong>Check-in Date:</strong> March 15, 2025<br/>
                              <strong>Confirmation Number:</strong> HTL-12345
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Additional Instructions */}
                      <div>
                        <Label style={{ color: '#1F2937' }}>Additional Instructions for Guest</Label>
                        <Textarea
                          placeholder="Add any special instructions or notes for the guest..."
                          rows={3}
                          className="mt-2 rounded-lg"
                          style={{ border: '1px solid #E5E7EB' }}
                        />
                      </div>

                      {/* Security Notice */}
                      <div className="p-4 rounded-lg" style={{ backgroundColor: '#FEF3C7', border: '1px solid #F59E0B' }}>
                        <h4 className="font-medium mb-2 flex items-center" style={{ color: '#92400E' }}>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Security Features
                        </h4>
                        <div className="text-sm space-y-1" style={{ color: '#78350F' }}>
                          <p>✓ SSL encrypted form with 256-bit encryption</p>
                          <p>✓ Secure token-based access (expires automatically)</p>
                          <p>✓ PCI DSS compliant processing</p>
                          <p>✓ Guest receives confirmation email upon completion</p>
                          <p>✓ Hotel staff notified immediately when form is completed</p>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex justify-end space-x-3">
                        <Button
                          variant="outline"
                          className="rounded-lg"
                          style={{ borderColor: '#E5E7EB' }}
                        >
                          Cancel
                        </Button>
                        <Button
                          className="rounded-lg"
                          style={{ backgroundColor: '#F59E0B', color: '#FFFFFF' }}
                          onClick={() => {
                            toast.success('Authorization form sent successfully!', {
                              description: 'Secure credit card authorization form has been emailed to the guest. You will be notified when completed.'
                            });
                          }}
                        >
                          <Mail className="h-4 w-4 mr-2" />
                          Send Authorization Form
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>

                {/* New Reservation Dialog */}
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      className="rounded-lg"
                      style={{ backgroundColor: '#3B82F6', color: '#FFFFFF' }}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      New Reservation
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl rounded-xl" style={{ backgroundColor: '#FFFFFF' }}>
                    <DialogHeader>
                      <DialogTitle style={{ color: '#1F2937' }}>Create New Reservation</DialogTitle>
                      <DialogDescription style={{ color: '#6B7280' }}>
                        Add a new reservation for walk-in or phone booking
                      </DialogDescription>
                    </DialogHeader>
                    
                    <div className="space-y-6">
                      {/* Guest Information */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label style={{ color: '#1F2937' }}>Guest Name *</Label>
                          <Input
                            placeholder="Enter guest full name"
                            className="mt-2 rounded-lg"
                            style={{ border: '1px solid #E5E7EB' }}
                          />
                        </div>
                        <div>
                          <Label style={{ color: '#1F2937' }}>Phone Number *</Label>
                          <Input
                            placeholder="+1 (555) 123-4567"
                            className="mt-2 rounded-lg"
                            style={{ border: '1px solid #E5E7EB' }}
                          />
                        </div>
                      </div>

                      {/* Dates */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label style={{ color: '#1F2937' }}>Check-in Date *</Label>
                          <Input
                            type="date"
                            className="mt-2 rounded-lg"
                            style={{ border: '1px solid #E5E7EB' }}
                          />
                        </div>
                        <div>
                          <Label style={{ color: '#1F2937' }}>Check-out Date *</Label>
                          <Input
                            type="date"
                            className="mt-2 rounded-lg"
                            style={{ border: '1px solid #E5E7EB' }}
                          />
                        </div>
                      </div>

                      {/* Room Selection and Pricing */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label style={{ color: '#1F2937' }}>Room Selection *</Label>
                          <Select>
                            <SelectTrigger className="mt-2 rounded-lg" style={{ border: '1px solid #E5E7EB' }}>
                              <SelectValue placeholder="Select available room" />
                            </SelectTrigger>
                            <SelectContent>
                              {hotelStats.rooms.filter(r => r.status === 'available').map((room) => (
                                <SelectItem key={room.number} value={room.number.toString()}>
                                  Room {room.number} - {room.type}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label style={{ color: '#1F2937' }}>Custom Rate (per night)</Label>
                          <Input
                            type="number"
                            placeholder="144"
                            className="mt-2 rounded-lg"
                            style={{ border: '1px solid #E5E7EB' }}
                          />
                          <p className="text-xs mt-1" style={{ color: '#6B7280' }}>Leave empty for standard rate ($144)</p>
                        </div>
                      </div>

                      {/* Additional Information */}
                      <div>
                        <Label style={{ color: '#1F2937' }}>Special Requests</Label>
                        <Textarea
                          placeholder="Any special requests or notes..."
                          rows={3}
                          className="mt-2 rounded-lg"
                          style={{ border: '1px solid #E5E7EB' }}
                        />
                      </div>

                      {/* Payment Summary */}
                      <div className="p-4 rounded-lg" style={{ backgroundColor: '#F1F5F9', border: '1px solid #E5E7EB' }}>
                        <h4 className="font-medium mb-2" style={{ color: '#1F2937' }}>Reservation Summary</h4>
                        <div className="text-sm space-y-1" style={{ color: '#6B7280' }}>
                          <div className="flex justify-between">
                            <span>Duration:</span>
                            <span>2 nights</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Rate per night:</span>
                            <span>$144.00</span>
                          </div>
                          <div className="flex justify-between font-medium" style={{ color: '#1F2937' }}>
                            <span>Total Amount:</span>
                            <span>$288.00</span>
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex justify-end space-x-3">
                        <Button
                          variant="outline"
                          className="rounded-lg"
                          style={{ borderColor: '#E5E7EB' }}
                        >
                          Cancel
                        </Button>
                        <Button
                          className="rounded-lg"
                          style={{ backgroundColor: '#10B981', color: '#FFFFFF' }}
                          onClick={() => {
                            toast.success('Reservation created successfully!', {
                              description: 'The reservation will appear in the tape view and calendar'
                            });
                          }}
                        >
                          <Calendar className="h-4 w-4 mr-2" />
                          Create Reservation
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
            
            <div className="space-y-4">
              {hotelStats.reservations.map((reservation) => (
                <div 
                  key={reservation.id}
                  className="p-4 rounded-lg border flex justify-between items-center"
                  style={{ backgroundColor: '#F9FAFB', borderColor: '#E5E7EB' }}
                >
                  <div>
                    <p className="font-medium" style={{ color: '#1F2937' }}>{reservation.guestName}</p>
                    <p className="text-sm" style={{ color: '#6B7280' }}>
                      Room {reservation.room} | {reservation.checkIn} to {reservation.checkOut}
                    </p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge 
                      variant="outline"
                      style={{
                        borderColor: reservation.status === 'confirmed' ? '#10B981' : '#6B7280',
                        color: reservation.status === 'confirmed' ? '#10B981' : '#6B7280'
                      }}
                    >
                      {reservation.status}
                    </Badge>
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-lg"
                      style={{ borderColor: '#E5E7EB' }}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      )}

      {/* Reservations Section - Redesigned */}
      {currentSection === 'reservations' && (
        <div className="space-y-6">
          {/* Header with Actions */}
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-2xl font-semibold" style={{ color: 'var(--foreground)' }}>Reservations</h3>
              <p className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>
                Manage guest reservations and bookings
              </p>
            </div>
            <div className="flex gap-3">
              {/* Credit Card Authorization Dialog */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Credit Card Authorization
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Send Credit Card Authorization Form</DialogTitle>
                    <DialogDescription>
                      Send a secure credit card authorization form to the guest via email
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Guest Name *</Label>
                        <Input placeholder="John Doe" />
                      </div>
                      <div>
                        <Label>Guest Email *</Label>
                        <Input type="email" placeholder="guest@example.com" />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Reservation ID (Optional)</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select or skip" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="none">No Reservation Selected</SelectItem>
                            {hotelStats.reservations.filter(r => r.status === 'confirmed' || r.status === 'pending').map(reservation => (
                              <SelectItem key={reservation.id} value={reservation.id}>
                                {reservation.id} - {reservation.guestName}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Phone Number</Label>
                        <Input placeholder="+1 (555) 123-4567" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Check-in Date *</Label>
                        <Input type="date" />
                      </div>
                      <div>
                        <Label>Check-out Date *</Label>
                        <Input type="date" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Room Number</Label>
                        <Input placeholder="e.g., 205" />
                      </div>
                      <div>
                        <Label>Authorization Amount (USD) *</Label>
                        <Input type="number" step="0.01" placeholder="288.00" />
                      </div>
                    </div>

                    <div>
                      <Label>Additional Message (Optional)</Label>
                      <Textarea 
                        placeholder="Add any special instructions or notes for the guest..."
                        rows={3}
                      />
                    </div>

                    <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--accent-light)', border: '1px solid var(--accent)' }}>
                      <h4 className="font-medium mb-2 flex items-center" style={{ color: 'var(--accent)' }}>
                        <Mail className="h-4 w-4 mr-2" />
                        Email Preview
                      </h4>
                      <div className="text-sm space-y-2" style={{ color: 'var(--muted-foreground)' }}>
                        <p><strong>Subject:</strong> Credit Card Authorization Required - {currentHotel?.name || 'Aiyra Hotel'}</p>
                        <p><strong>To:</strong> Guest Email Address</p>
                        <div className="mt-2 p-3 rounded-lg" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
                          <p className="text-xs">
                            Dear [Guest Name],<br/><br/>
                            Thank you for choosing {currentHotel?.name || 'Aiyra Hotel'}. To secure your upcoming reservation, 
                            we kindly request that you complete our secure credit card authorization form.<br/><br/>
                            <strong>Reservation Details:</strong><br/>
                            • Check-in: [Selected Date]<br/>
                            • Check-out: [Selected Date]<br/>
                            • Authorization Amount: $[Amount]<br/><br/>
                            <strong>Security Features:</strong><br/>
                            ✓ 256-bit SSL encryption<br/>
                            ✓ PCI DSS compliant<br/>
                            ✓ Secure token expires in 48 hours<br/><br/>
                            Please click the secure link in this email to complete the authorization form.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end space-x-2">
                      <Button variant="outline">Cancel</Button>
                      <Button 
                        onClick={() => {
                          toast.success('Authorization form sent successfully!', {
                            description: 'The secure credit card authorization form has been sent to the guest\'s email address.'
                          });
                        }}
                      >
                        <Mail className="h-4 w-4 mr-2" />
                        Send Authorization Form
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              
              <Dialog>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    New Reservation
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Create New Reservation</DialogTitle>
                    <DialogDescription>Add a new guest reservation</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Guest Name *</Label>
                        <Input placeholder="Enter guest full name" />
                      </div>
                      <div>
                        <Label>Phone Number *</Label>
                        <Input placeholder="+1 (555) 123-4567" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Email Address</Label>
                        <Input type="email" placeholder="guest@example.com" />
                      </div>
                      <div>
                        <Label>Number of Guests</Label>
                        <Input type="number" placeholder="2" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Check-in Date *</Label>
                        <Input type="date" />
                      </div>
                      <div>
                        <Label>Check-out Date *</Label>
                        <Input type="date" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Room Selection *</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select room" />
                          </SelectTrigger>
                          <SelectContent>
                            {hotelStats.rooms.filter(r => r.status === 'available').map((room) => (
                              <SelectItem key={room.number} value={room.number.toString()}>
                                Room {room.number} - {room.type}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Rate per Night (USD)</Label>
                        <Input type="number" placeholder="144" />
                      </div>
                    </div>
                    <div>
                      <Label>Special Requests (Optional)</Label>
                      <Textarea placeholder="Any special requests or notes..." rows={2} />
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button variant="outline">Cancel</Button>
                      <Button 
                        onClick={() => {
                          toast.success('Reservation created successfully!', {
                            description: 'The new reservation has been added to the system.'
                          });
                        }}
                      >
                        Create Reservation
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Filters Card */}
          <Card style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <CardHeader>
              <CardTitle>Filter Reservations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Time Period Filter */}
                <div>
                  <Label>Time Period</Label>
                  <Select value={reservationTimePeriod} onValueChange={setReservationTimePeriod}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="today">Today</SelectItem>
                      <SelectItem value="yesterday">Yesterday</SelectItem>
                      <SelectItem value="last-week">Last Week</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="yearly">Yearly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Conditional Month/Quarter/Year Selectors */}
                {reservationTimePeriod === 'monthly' && (
                  <div>
                    <Label>Select Month & Year</Label>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <Select value={selectedMonth.toString()} onValueChange={(val) => setSelectedMonth(parseInt(val))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">January</SelectItem>
                          <SelectItem value="1">February</SelectItem>
                          <SelectItem value="2">March</SelectItem>
                          <SelectItem value="3">April</SelectItem>
                          <SelectItem value="4">May</SelectItem>
                          <SelectItem value="5">June</SelectItem>
                          <SelectItem value="6">July</SelectItem>
                          <SelectItem value="7">August</SelectItem>
                          <SelectItem value="8">September</SelectItem>
                          <SelectItem value="9">October</SelectItem>
                          <SelectItem value="10">November</SelectItem>
                          <SelectItem value="11">December</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={selectedYear.toString()} onValueChange={(val) => setSelectedYear(parseInt(val))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2024">2024</SelectItem>
                          <SelectItem value="2025">2025</SelectItem>
                          <SelectItem value="2026">2026</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}

                {reservationTimePeriod === 'quarterly' && (
                  <div>
                    <Label>Select Quarter & Year</Label>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <Select value={selectedQuarter.toString()} onValueChange={(val) => setSelectedQuarter(parseInt(val))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">Q1 (Jan-Mar)</SelectItem>
                          <SelectItem value="2">Q2 (Apr-Jun)</SelectItem>
                          <SelectItem value="3">Q3 (Jul-Sep)</SelectItem>
                          <SelectItem value="4">Q4 (Oct-Dec)</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={selectedYear.toString()} onValueChange={(val) => setSelectedYear(parseInt(val))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2024">2024</SelectItem>
                          <SelectItem value="2025">2025</SelectItem>
                          <SelectItem value="2026">2026</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}

                {reservationTimePeriod === 'yearly' && (
                  <div>
                    <Label>Select Year</Label>
                    <Select value={selectedYear.toString()} onValueChange={(val) => setSelectedYear(parseInt(val))}>
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2024">2024</SelectItem>
                        <SelectItem value="2025">2025</SelectItem>
                        <SelectItem value="2026">2026</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* Status Filter */}
                <div>
                  <Label>Status</Label>
                  <Select value={reservationStatusFilter} onValueChange={setReservationStatusFilter}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Statuses</SelectItem>
                      <SelectItem value="confirmed">Confirmed</SelectItem>
                      <SelectItem value="checked-in">Checked In</SelectItem>
                      <SelectItem value="checked-out">Checked Out</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                      <SelectItem value="no-show">No Show</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            <Card style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
              <CardContent className="p-4">
                <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Total</p>
                <p className="text-2xl font-bold" style={{ color: 'var(--accent)' }}>
                  {getFilteredReservations().length}
                </p>
              </CardContent>
            </Card>
            <Card style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
              <CardContent className="p-4">
                <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Confirmed</p>
                <p className="text-2xl font-bold" style={{ color: 'var(--success)' }}>
                  {getFilteredReservations().filter(r => r.status === 'confirmed').length}
                </p>
              </CardContent>
            </Card>
            <Card style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
              <CardContent className="p-4">
                <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Checked In</p>
                <p className="text-2xl font-bold" style={{ color: 'var(--accent)' }}>
                  {getFilteredReservations().filter(r => r.status === 'checked-in').length}
                </p>
              </CardContent>
            </Card>
            <Card style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
              <CardContent className="p-4">
                <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Checked Out</p>
                <p className="text-2xl font-bold" style={{ color: 'var(--muted-foreground)' }}>
                  {getFilteredReservations().filter(r => r.status === 'checked-out').length}
                </p>
              </CardContent>
            </Card>
            <Card style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
              <CardContent className="p-4">
                <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Cancelled</p>
                <p className="text-2xl font-bold" style={{ color: 'var(--error)' }}>
                  {getFilteredReservations().filter(r => r.status === 'cancelled').length}
                </p>
              </CardContent>
            </Card>
            <Card style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
              <CardContent className="p-4">
                <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>No Show</p>
                <p className="text-2xl font-bold" style={{ color: 'var(--warning)' }}>
                  {getFilteredReservations().filter(r => r.status === 'no-show').length}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Reservations List */}
          <Card style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <CardHeader>
              <CardTitle>
                {reservationTimePeriod === 'today' && "Today's Reservations"}
                {reservationTimePeriod === 'yesterday' && "Yesterday's Reservations"}
                {reservationTimePeriod === 'last-week' && "Last Week's Reservations"}
                {reservationTimePeriod === 'monthly' && `${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][selectedMonth]} ${selectedYear}`}
                {reservationTimePeriod === 'quarterly' && `Q${selectedQuarter} ${selectedYear}`}
                {reservationTimePeriod === 'yearly' && `Year ${selectedYear}`}
              </CardTitle>
              <CardDescription>
                {getFilteredReservations().length} reservation(s) found
              </CardDescription>
            </CardHeader>
            <CardContent>
              {getFilteredReservations().length === 0 ? (
                <div className="text-center py-12">
                  <Calendar className="h-12 w-12 mx-auto mb-4" style={{ color: 'var(--muted-foreground)', opacity: 0.5 }} />
                  <p className="text-lg font-medium" style={{ color: 'var(--muted-foreground)' }}>
                    No reservations found
                  </p>
                  <p className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>
                    Try adjusting your filters or create a new reservation
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {getFilteredReservations().map((reservation) => {
                    const statusColors = getReservationStatusColor(reservation.status);
                    return (
                      <div 
                        key={reservation.id}
                        className="p-4 rounded-lg border transition-all hover:shadow-soft"
                        style={{ 
                          backgroundColor: 'var(--card)', 
                          borderColor: 'var(--border)' 
                        }}
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-3">
                              <h4 className="font-semibold text-lg" style={{ color: 'var(--foreground)' }}>
                                {reservation.guestName}
                              </h4>
                              <Badge style={{ 
                                backgroundColor: statusColors.bg,
                                color: statusColors.fg
                              }}>
                                {reservation.status}
                              </Badge>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                              <div>
                                <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Reservation ID</p>
                                <p className="font-medium mt-1">{reservation.id}</p>
                              </div>
                              <div>
                                <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Room Number</p>
                                <p className="font-medium mt-1">Room {reservation.room}</p>
                              </div>
                              <div>
                                <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Check-in</p>
                                <p className="font-medium mt-1">{new Date(reservation.checkIn).toLocaleDateString()}</p>
                              </div>
                              <div>
                                <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Check-out</p>
                                <p className="font-medium mt-1">{new Date(reservation.checkOut).toLocaleDateString()}</p>
                              </div>
                            </div>
                          </div>
                          <div className="flex space-x-2 ml-4">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4 mr-2" />
                              View
                            </Button>
                            <Button size="sm" variant="outline">
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Inventory Section - Full Replica */}
      {currentSection === 'inventory' && (
        <div className="space-y-6">
          {/* Alerts */}
          {inventoryItems.filter(item => item.status === 'low-stock' || item.status === 'critical').length > 0 && (
            <Card style={{ 
              backgroundColor: 'var(--warning-light)', 
              border: `1px solid var(--warning)` 
            }}>
              <CardHeader>
                <CardTitle style={{ color: 'var(--warning-foreground)' }} className="flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2" />
                  Low Stock Alert
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {inventoryItems.filter(item => item.status === 'low-stock' || item.status === 'critical').map((item) => (
                    <div key={item.id} className="flex items-center justify-between text-sm">
                      <span style={{ color: 'var(--warning-foreground)' }}>{item.name}</span>
                      <Badge className={getStockStatusColor(item.status)}>
                        {item.currentStock} {item.unit}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <Tabs defaultValue="inventory" className="space-y-6">
            <TabsList>
              <TabsTrigger value="inventory">Inventory</TabsTrigger>
              <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
            </TabsList>

            {/* Inventory Tab */}
            <TabsContent value="inventory" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Inventory Items</CardTitle>
                      <CardDescription>Manage hotel supplies and stock levels</CardDescription>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                        <SelectTrigger className="w-48">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Categories</SelectItem>
                          <SelectItem value="linens">Linens</SelectItem>
                          <SelectItem value="bathroom">Bathroom</SelectItem>
                          <SelectItem value="cleaning">Cleaning</SelectItem>
                          <SelectItem value="amenities">Amenities</SelectItem>
                          <SelectItem value="maintenance">Maintenance</SelectItem>
                        </SelectContent>
                      </Select>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline">
                            <Wrench className="h-4 w-4 mr-2" />
                            Add Maintenance
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Record Maintenance/Repair</DialogTitle>
                            <DialogDescription>Log maintenance work or repairs</DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div>
                              <Label>Description</Label>
                              <Input placeholder="e.g., AC repair in Room 205" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label>Date</Label>
                                <Input type="date" />
                              </div>
                              <div>
                                <Label>Cost</Label>
                                <Input placeholder="0.00" type="number" />
                              </div>
                            </div>
                            <div>
                              <Label>Vendor/Contractor</Label>
                              <Input placeholder="Company name" />
                            </div>
                            <div>
                              <Label>Category</Label>
                              <Select>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="hvac">HVAC</SelectItem>
                                  <SelectItem value="plumbing">Plumbing</SelectItem>
                                  <SelectItem value="electrical">Electrical</SelectItem>
                                  <SelectItem value="mechanical">Mechanical</SelectItem>
                                  <SelectItem value="general">General Repair</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label>Notes</Label>
                              <Textarea placeholder="Additional details..." rows={3} />
                            </div>
                            <div className="flex justify-end space-x-2">
                              <Button variant="outline">Cancel</Button>
                              <Button>Save Record</Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button>
                            <Plus className="h-4 w-4 mr-2" />
                            Add Item
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Add Inventory Item</DialogTitle>
                            <DialogDescription>Add a new item to inventory</DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div>
                              <Label>Item Name</Label>
                              <Input placeholder="e.g., Bath Towels" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label>Category</Label>
                                <Select>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select category" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="linens">Linens</SelectItem>
                                    <SelectItem value="bathroom">Bathroom</SelectItem>
                                    <SelectItem value="cleaning">Cleaning</SelectItem>
                                    <SelectItem value="amenities">Amenities</SelectItem>
                                    <SelectItem value="maintenance">Maintenance</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <Label>Unit</Label>
                                <Select>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select unit" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="pieces">Pieces</SelectItem>
                                    <SelectItem value="bottles">Bottles</SelectItem>
                                    <SelectItem value="rolls">Rolls</SelectItem>
                                    <SelectItem value="boxes">Boxes</SelectItem>
                                    <SelectItem value="sets">Sets</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label>Current Stock</Label>
                                <Input type="number" placeholder="0" />
                              </div>
                              <div>
                                <Label>Minimum Stock</Label>
                                <Input type="number" placeholder="0" />
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label>Cost Per Unit</Label>
                                <Input type="number" placeholder="0.00" />
                              </div>
                              <div>
                                <Label>Supplier</Label>
                                <Input placeholder="Supplier name" />
                              </div>
                            </div>
                            <div className="flex justify-end space-x-2">
                              <Button variant="outline">Cancel</Button>
                              <Button>Add Item</Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {(selectedCategory === 'all' ? inventoryItems : inventoryItems.filter(item => item.category === selectedCategory)).map((item) => (
                      <div 
                        key={item.id} 
                        className="flex items-center justify-between p-4 border rounded-lg transition-all hover:shadow-soft"
                        style={{ 
                          borderColor: 'var(--border)', 
                          backgroundColor: 'var(--card)'
                        }}
                      >
                        <div className="flex-1">
                          <div className="flex items-center space-x-3">
                            <Package className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                            <div>
                              <h4 className="font-medium">{item.name}</h4>
                              <p className="text-sm capitalize" style={{ color: 'var(--muted-foreground)' }}>{item.category}</p>
                            </div>
                            <Badge className={getStockStatusColor(item.status)}>
                              {item.status}
                            </Badge>
                          </div>
                          <div className="mt-2 grid grid-cols-4 gap-4 text-sm">
                            <div>
                              <p style={{ color: 'var(--muted-foreground)' }}>Current Stock</p>
                              <p className="font-medium">{item.currentStock} {item.unit}</p>
                            </div>
                            <div>
                              <p style={{ color: 'var(--muted-foreground)' }}>Min Stock</p>
                              <p className="font-medium">{item.minimumStock} {item.unit}</p>
                            </div>
                            <div>
                              <p style={{ color: 'var(--muted-foreground)' }}>Cost/Unit</p>
                              <p className="font-medium">${item.costPerUnit}</p>
                            </div>
                            <div>
                              <p style={{ color: 'var(--muted-foreground)' }}>Supplier</p>
                              <p className="font-medium">{item.supplier}</p>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button size="sm" variant="outline">
                                <Minus className="h-4 w-4 mr-2" />
                                Use
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Update Stock - {item.name}</DialogTitle>
                                <DialogDescription>Record stock usage or add new stock</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div>
                                  <Label>Action Type</Label>
                                  <Select>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select action" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="use">Use Stock</SelectItem>
                                      <SelectItem value="add">Add Stock</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                <div>
                                  <Label>Quantity</Label>
                                  <Input type="number" placeholder="0" />
                                </div>
                                <div>
                                  <Label>Notes (Optional)</Label>
                                  <Textarea placeholder="Additional notes..." rows={2} />
                                </div>
                                <div className="flex justify-end space-x-2">
                                  <Button variant="outline">Cancel</Button>
                                  <Button>Update Stock</Button>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button size="sm">
                                <ShoppingCart className="h-4 w-4 mr-2" />
                                Order
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Order {item.name}</DialogTitle>
                                <DialogDescription>Create a new order for this item</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div>
                                  <Label>Quantity to Order</Label>
                                  <Input type="number" defaultValue={item.minimumStock * 2} />
                                </div>
                                <div>
                                  <Label>Supplier</Label>
                                  <Input defaultValue={item.supplier} />
                                </div>
                                <div>
                                  <Label>Expected Delivery Date</Label>
                                  <Input type="date" />
                                </div>
                                <div>
                                  <Label>Notes</Label>
                                  <Textarea placeholder="Special instructions..." rows={2} />
                                </div>
                                <div className="flex justify-end space-x-2">
                                  <Button variant="outline">Cancel</Button>
                                  <Button>Place Order</Button>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Button size="sm" variant="outline">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Maintenance Tab */}
            <TabsContent value="maintenance" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Maintenance & Repair Records</CardTitle>
                  <CardDescription>Track maintenance work and repair expenses</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {maintenanceRecords.map((record) => (
                      <div 
                        key={record.id} 
                        className="flex items-center justify-between p-4 border rounded-lg transition-all hover:shadow-soft"
                        style={{ 
                          borderColor: 'var(--border)', 
                          backgroundColor: 'var(--card)'
                        }}
                      >
                        <div className="flex-1">
                          <div className="flex items-center space-x-3">
                            <Wrench className="h-5 w-5" style={{ color: 'var(--warning)' }} />
                            <div>
                              <h4 className="font-medium">{record.description}</h4>
                              <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>{record.vendor}</p>
                            </div>
                            <Badge className={getMaintenanceStatusColor(record.status)}>
                              {record.status}
                            </Badge>
                          </div>
                          <div className="mt-2 grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <p style={{ color: 'var(--muted-foreground)' }}>Date</p>
                              <p className="font-medium">{new Date(record.date).toLocaleDateString()}</p>
                            </div>
                            <div>
                              <p style={{ color: 'var(--muted-foreground)' }}>Cost</p>
                              <p className="font-medium">${record.cost.toFixed(2)}</p>
                            </div>
                            <div>
                              <p style={{ color: 'var(--muted-foreground)' }}>Category</p>
                              <p className="font-medium capitalize">{record.category}</p>
                            </div>
                          </div>
                          {record.notes && (
                            <div className="mt-2">
                              <p className="text-sm" style={{ color: 'var(--accent)' }}>{record.notes}</p>
                            </div>
                          )}
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Maintenance Summary</CardTitle>
                  <CardDescription>Monthly maintenance expenses overview</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--accent-light)' }}>
                      <h4 className="font-medium" style={{ color: 'var(--accent-foreground)' }}>This Month</h4>
                      <p className="text-2xl font-bold" style={{ color: 'var(--accent)' }}>
                        ${maintenanceRecords.reduce((sum, r) => sum + r.cost, 0).toFixed(2)}
                      </p>
                    </div>
                    <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--success-light)' }}>
                      <h4 className="font-medium" style={{ color: 'var(--success-foreground)' }}>Completed Work</h4>
                      <p className="text-2xl font-bold" style={{ color: 'var(--success)' }}>
                        {maintenanceRecords.filter(r => r.status === 'completed').length}
                      </p>
                    </div>
                    <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--warning-light)' }}>
                      <h4 className="font-medium" style={{ color: 'var(--warning-foreground)' }}>Scheduled</h4>
                      <p className="text-2xl font-bold" style={{ color: 'var(--warning)' }}>
                        {maintenanceRecords.filter(r => r.status === 'scheduled').length}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      )}

      {/* Room Availability Section - Full Replica */}
      {currentSection === 'availability' && (
        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card style={{ backgroundColor: 'var(--card)', border: `1px solid var(--border)` }}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: 'var(--muted-foreground)' }}>Available</p>
                    <p className="text-2xl font-bold" style={{ color: 'var(--success)' }}>{rooms.filter(r => r.status === 'available').length}</p>
                  </div>
                  <CheckCircle className="h-8 w-8" style={{ color: 'var(--success)' }} />
                </div>
              </CardContent>
            </Card>
            <Card style={{ backgroundColor: 'var(--card)', border: `1px solid var(--border)` }}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: 'var(--muted-foreground)' }}>Occupied</p>
                    <p className="text-2xl font-bold" style={{ color: 'var(--muted-foreground)' }}>{rooms.filter(r => r.status === 'occupied').length}</p>
                  </div>
                  <Bed className="h-8 w-8" style={{ color: 'var(--muted-foreground)' }} />
                </div>
              </CardContent>
            </Card>
            <Card style={{ backgroundColor: 'var(--card)', border: `1px solid var(--border)` }}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: 'var(--muted-foreground)' }}>Maintenance</p>
                    <p className="text-2xl font-bold" style={{ color: 'var(--warning)' }}>{rooms.filter(r => r.status === 'maintenance').length}</p>
                  </div>
                  <Wrench className="h-8 w-8" style={{ color: 'var(--warning)' }} />
                </div>
              </CardContent>
            </Card>
            <Card style={{ backgroundColor: 'var(--card)', border: `1px solid var(--border)` }}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: 'var(--muted-foreground)' }}>Blocked</p>
                    <p className="text-2xl font-bold" style={{ color: 'var(--error)' }}>{rooms.filter(r => r.status === 'blocked').length}</p>
                  </div>
                  <XCircle className="h-8 w-8" style={{ color: 'var(--error)' }} />
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="room-overview" className="space-y-6">
            <TabsList>
              <TabsTrigger value="room-overview">Room Overview</TabsTrigger>
              <TabsTrigger value="blocked-periods">Blocked Periods</TabsTrigger>
              <TabsTrigger value="ota-integration">OTA Integration</TabsTrigger>
            </TabsList>

            {/* Room Overview Tab */}
            <TabsContent value="room-overview" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Room Status Overview</CardTitle>
                      <CardDescription>Current status of all rooms for {new Date(selectedDate).toLocaleDateString()}</CardDescription>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-2">
                        <Label htmlFor="room-date">Date:</Label>
                        <Input
                          id="room-date"
                          type="date"
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                          className="w-40"
                        />
                      </div>
                      <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Sync OTAs
                      </Button>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button>
                            <Plus className="h-4 w-4 mr-2" />
                            Block Room
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Block Room for Maintenance</DialogTitle>
                            <DialogDescription>Block a room and update OTA availability</DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div>
                              <Label>Room Number</Label>
                              <Select>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select room" />
                                </SelectTrigger>
                                <SelectContent>
                                  {rooms.filter(r => !((r as any).blocked)).map(room => (
                                    <SelectItem key={room.number} value={room.number}>
                                      Room {room.number} - {room.type}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label>Start Date</Label>
                                <Input type="date" />
                              </div>
                              <div>
                                <Label>End Date</Label>
                                <Input type="date" />
                              </div>
                            </div>
                            <div>
                              <Label>Block Reason</Label>
                              <Select>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select reason" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="maintenance">Maintenance</SelectItem>
                                  <SelectItem value="renovation">Renovation</SelectItem>
                                  <SelectItem value="cleaning">Deep Cleaning</SelectItem>
                                  <SelectItem value="inspection">Inspection</SelectItem>
                                  <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label>Additional Notes</Label>
                              <Textarea placeholder="Enter any additional details..." rows={3} />
                            </div>
                            <div className="flex justify-end space-x-2">
                              <Button variant="outline">Cancel</Button>
                              <Button>Block Room & Update OTAs</Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <Select value={selectedRoomFilter} onValueChange={setSelectedRoomFilter}>
                      <SelectTrigger className="w-48">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Rooms</SelectItem>
                        {rooms.map(room => (
                          <SelectItem key={room.number} value={room.number}>
                            Room {room.number}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {selectedRoomFilter !== 'all' && (
                      <Button 
                        variant="outline"
                        onClick={() => {
                          setSelectedRoomHistory(selectedRoomFilter);
                          setRoomHistoryOpen(true);
                        }}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View Room History
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <RoomGrid rooms={(selectedRoomFilter === 'all' ? rooms : rooms.filter(room => room.number === selectedRoomFilter)) as any} />
                </CardContent>
              </Card>
            </TabsContent>

            {/* Blocked Periods Tab */}
            <TabsContent value="blocked-periods" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Room Blocked Periods</CardTitle>
                  <CardDescription>Active room blocks and maintenance schedules</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {blockedPeriods.map((period) => (
                      <div 
                        key={period.id} 
                        className="flex items-center justify-between p-4 border rounded-lg transition-all hover:shadow-soft"
                        style={{ 
                          borderColor: 'var(--border)', 
                          backgroundColor: 'var(--card)'
                        }}
                      >
                        <div className="flex-1">
                          <div className="flex items-center space-x-3">
                            <span className="font-semibold">Room {period.roomNumber}</span>
                            <Badge variant={period.status === 'active' ? 'default' : 'secondary'}>
                              {period.status}
                            </Badge>
                            <Badge style={{ 
                              backgroundColor: period.otaStatus === 'synced' ? 'var(--accent)' : (period.otaStatus === 'updated' ? 'var(--accent)' : 'var(--error)'),
                              color: period.otaStatus === 'synced' ? 'var(--accent-foreground)' : (period.otaStatus === 'updated' ? 'var(--accent-foreground)' : 'var(--error-foreground)')
                            }}>
                              OTA: {period.otaStatus}
                            </Badge>
                          </div>
                          <div className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>
                            <p>{new Date(period.startDate).toLocaleDateString()} - {new Date(period.endDate).toLocaleDateString()}</p>
                            <p>Reason: {period.reason}</p>
                            <p>Created by: {period.createdBy}</p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="destructive">
                            Remove Block
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* OTA Integration Tab */}
            <TabsContent value="ota-integration" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>OTA Channel Status</CardTitle>
                  <CardDescription>Integration status with online travel agencies</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {otaChannels.map((channel, index) => (
                      <div 
                        key={index} 
                        className="p-4 border rounded-lg transition-all hover:shadow-soft"
                        style={{ 
                          borderColor: 'var(--border)', 
                          backgroundColor: 'var(--card)'
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Globe className="h-6 w-6" style={{ color: 'var(--accent)' }} />
                            <div>
                              <h4 className="font-medium">{channel.name}</h4>
                              <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                                Last sync: {new Date(channel.lastSync).toLocaleString()}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge style={{ 
                              backgroundColor: channel.status === 'connected' ? 'var(--accent)' : 'var(--error)',
                              color: channel.status === 'connected' ? 'var(--accent-foreground)' : 'var(--error-foreground)'
                            }}>
                              {channel.status}
                            </Badge>
                            {channel.errors > 0 && (
                              <p className="text-sm mt-1" style={{ color: 'var(--error)' }}>
                                {channel.errors} errors
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="flex space-x-2 mt-4">
                          <Button size="sm" variant="outline" className="flex-1">
                            <RefreshCw className="h-4 w-4 mr-2" />
                            Sync Now
                          </Button>
                          <Button size="sm" variant="outline">
                            <Settings className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Sync History</CardTitle>
                  <CardDescription>Recent synchronization activities</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 rounded-lg" style={{ backgroundColor: 'var(--accent-light)' }}>
                      <CheckCircle className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                      <div className="flex-1">
                        <p className="text-sm font-medium">Room 103 blocked successfully</p>
                        <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Updated on Booking.com, Expedia - 5 mins ago</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 rounded-lg" style={{ backgroundColor: 'var(--accent-light)' }}>
                      <RefreshCw className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                      <div className="flex-1">
                        <p className="text-sm font-medium">Room availability synced</p>
                        <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>All channels updated - 15 mins ago</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 rounded-lg" style={{ backgroundColor: 'var(--error-light)' }}>
                      <AlertTriangle className="h-4 w-4" style={{ color: 'var(--error)' }} />
                      <div className="flex-1">
                        <p className="text-sm font-medium">Hotels.com sync failed</p>
                        <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Connection timeout - 25 mins ago</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Room History Dialog */}
          <Dialog open={roomHistoryOpen} onOpenChange={setRoomHistoryOpen}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Room {selectedRoomHistory} - History</DialogTitle>
                <DialogDescription>
                  Complete historical log of events, maintenance, and activities for this room
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4">
                {/* Time Period Filter */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <Label>Time Period</Label>
                    <Select value={historyTimePeriod} onValueChange={setHistoryTimePeriod}>
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All History</SelectItem>
                        <SelectItem value="month">Past Month</SelectItem>
                        <SelectItem value="6months">Past 6 Months</SelectItem>
                        <SelectItem value="year">Past Year</SelectItem>
                        <SelectItem value="custom">Custom Range</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {historyTimePeriod === 'custom' && (
                    <>
                      <div>
                        <Label>Start Date</Label>
                        <Input 
                          type="date" 
                          className="mt-2"
                          value={customHistoryStartDate}
                          onChange={(e) => setCustomHistoryStartDate(e.target.value)}
                        />
                      </div>
                      <div>
                        <Label>End Date</Label>
                        <Input 
                          type="date" 
                          className="mt-2"
                          value={customHistoryEndDate}
                          onChange={(e) => setCustomHistoryEndDate(e.target.value)}
                        />
                      </div>
                    </>
                  )}
                </div>

                {/* Summary Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <Card style={{ backgroundColor: 'var(--warning-light)', border: '1px solid var(--warning)' }}>
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs" style={{ color: 'var(--warning-foreground)' }}>Maintenance</p>
                          <p className="text-xl font-bold" style={{ color: 'var(--warning)' }}>
                            {getFilteredRoomHistory(selectedRoomHistory).filter(h => h.type === 'maintenance').length}
                          </p>
                        </div>
                        <Wrench className="h-5 w-5" style={{ color: 'var(--warning)' }} />
                      </div>
                    </CardContent>
                  </Card>
                  <Card style={{ backgroundColor: 'var(--error-light)', border: '1px solid var(--error)' }}>
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs" style={{ color: 'var(--error-foreground)' }}>Complaints</p>
                          <p className="text-xl font-bold" style={{ color: 'var(--error)' }}>
                            {getFilteredRoomHistory(selectedRoomHistory).filter(h => h.type === 'complaint').length}
                          </p>
                        </div>
                        <AlertTriangle className="h-5 w-5" style={{ color: 'var(--error)' }} />
                      </div>
                    </CardContent>
                  </Card>
                  <Card style={{ backgroundColor: 'var(--success-light)', border: '1px solid var(--success)' }}>
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs" style={{ color: 'var(--success-foreground)' }}>Services</p>
                          <p className="text-xl font-bold" style={{ color: 'var(--success)' }}>
                            {getFilteredRoomHistory(selectedRoomHistory).filter(h => h.type === 'service').length}
                          </p>
                        </div>
                        <CheckCircle className="h-5 w-5" style={{ color: 'var(--success)' }} />
                      </div>
                    </CardContent>
                  </Card>
                  <Card style={{ backgroundColor: 'var(--accent-light)', border: '1px solid var(--accent)' }}>
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs" style={{ color: 'var(--accent-foreground)' }}>Status Changes</p>
                          <p className="text-xl font-bold" style={{ color: 'var(--accent)' }}>
                            {getFilteredRoomHistory(selectedRoomHistory).filter(h => h.type === 'status-change').length}
                          </p>
                        </div>
                        <Settings className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* History Timeline */}
                <div className="space-y-3 mt-6">
                  <h4 className="font-semibold">Event Timeline</h4>
                  {getFilteredRoomHistory(selectedRoomHistory).length === 0 ? (
                    <div className="text-center py-8" style={{ color: 'var(--muted-foreground)' }}>
                      <Calendar className="h-12 w-12 mx-auto mb-3 opacity-50" />
                      <p>No history records found for the selected period</p>
                    </div>
                  ) : (
                    getFilteredRoomHistory(selectedRoomHistory).map((item, index) => {
                      const typeColors = getHistoryTypeColor(item.type);
                      const IconComponent = getHistoryTypeIcon(item.type);
                      
                      return (
                        <div 
                          key={item.id}
                          className="relative pl-8 pb-6"
                        >
                          {/* Timeline Line */}
                          {index < getFilteredRoomHistory(selectedRoomHistory).length - 1 && (
                            <div 
                              className="absolute left-3 top-8 bottom-0 w-0.5"
                              style={{ backgroundColor: 'var(--border)' }}
                            />
                          )}
                          
                          {/* Timeline Dot */}
                          <div 
                            className="absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: typeColors.bg }}
                          >
                            <IconComponent className="h-3 w-3" style={{ color: typeColors.fg }} />
                          </div>

                          {/* Event Card */}
                          <div 
                            className="p-4 rounded-lg border"
                            style={{ 
                              backgroundColor: 'var(--card)',
                              borderColor: 'var(--border)'
                            }}
                          >
                            <div className="flex justify-between items-start mb-2">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <Badge style={{ backgroundColor: typeColors.bg, color: typeColors.fg }}>
                                    {item.type.replace('-', ' ')}
                                  </Badge>
                                  <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                                    {new Date(item.date).toLocaleDateString('en-US', { 
                                      year: 'numeric', 
                                      month: 'long', 
                                      day: 'numeric' 
                                    })}
                                  </span>
                                </div>
                                <h5 className="font-semibold">{item.title}</h5>
                                <p className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>
                                  {item.description}
                                </p>
                              </div>
                            </div>

                            {/* Details Grid */}
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-3 text-sm">
                              {item.category && (
                                <div>
                                  <p style={{ color: 'var(--muted-foreground)' }}>Category</p>
                                  <p className="font-medium capitalize">{item.category}</p>
                                </div>
                              )}
                              {item.status && (
                                <div>
                                  <p style={{ color: 'var(--muted-foreground)' }}>Status</p>
                                  <p className="font-medium capitalize">{item.status}</p>
                                </div>
                              )}
                              {item.resolvedDate && (
                                <div>
                                  <p style={{ color: 'var(--muted-foreground)' }}>Resolved Date</p>
                                  <p className="font-medium">{new Date(item.resolvedDate).toLocaleDateString()}</p>
                                </div>
                              )}
                              {item.completedDate && (
                                <div>
                                  <p style={{ color: 'var(--muted-foreground)' }}>Completed Date</p>
                                  <p className="font-medium">{new Date(item.completedDate).toLocaleDateString()}</p>
                                </div>
                              )}
                              {item.technician && (
                                <div>
                                  <p style={{ color: 'var(--muted-foreground)' }}>Technician</p>
                                  <p className="font-medium">{item.technician}</p>
                                </div>
                              )}
                              {item.assignedTo && (
                                <div>
                                  <p style={{ color: 'var(--muted-foreground)' }}>Assigned To</p>
                                  <p className="font-medium">{item.assignedTo}</p>
                                </div>
                              )}
                              {item.cost && (
                                <div>
                                  <p style={{ color: 'var(--muted-foreground)' }}>Cost</p>
                                  <p className="font-medium">${item.cost.toFixed(2)}</p>
                                </div>
                              )}
                            </div>

                            {/* Notes */}
                            {item.notes && (
                              <div className="mt-3 p-3 rounded" style={{ backgroundColor: 'var(--accent-light)' }}>
                                <p className="text-xs font-medium mb-1" style={{ color: 'var(--accent)' }}>Notes</p>
                                <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                                  {item.notes}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="flex justify-end pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
                  <Button variant="outline" onClick={() => setRoomHistoryOpen(false)}>
                    Close
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      )}

      {/* CheckIn Flow Dialog */}
      {checkInFlowOpen && selectedRoom && (
        <CheckInFlow
          isOpen={checkInFlowOpen}
          onClose={() => {
            setCheckInFlowOpen(false);
            setSelectedRoom(null);
          }}
          selectedRoom={selectedRoom}
          onCheckInComplete={handleCheckInComplete}
        />
      )}
    </div>
  );
}