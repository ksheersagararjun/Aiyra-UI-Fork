import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface DashboardMetrics {
  totalRooms: number;
  occupiedRooms: number;
  availableRooms: number;
  maintenanceRooms: number;
  dirtyRooms: number;
  expectedCheckIns: number;
  expectedCheckOuts: number;
  currentRevenue: number;
  targetRevenue: number;
  averageDailyRate: number;
  occupancyRate: number;
  revenuePerAvailableRoom: number;
}

export interface RevenueData {
  month: string;
  revenue: number;
  target: number;
}

export interface BookingSource {
  name: string;
  percentage: number;
  bookings: number;
}

interface DashboardState {
  metrics: DashboardMetrics;
  revenueData: RevenueData[];
  bookingSources: BookingSource[];
}

const initialState: DashboardState = {
  metrics: {
    totalRooms: 30,
    occupiedRooms: 14,
    availableRooms: 16,
    maintenanceRooms: 0,
    dirtyRooms: 0,
    expectedCheckIns: 5,
    expectedCheckOuts: 3,
    currentRevenue: 1190, // 14 occupied rooms * $85 ADR
    targetRevenue: 1200,
    averageDailyRate: 85,
    occupancyRate: 46.67, // 14/30 * 100
    revenuePerAvailableRoom: 39.67, // 1190/30
  },
  revenueData: [
    { month: 'Jan', revenue: 28500, target: 30000 },
    { month: 'Feb', revenue: 31200, target: 30000 },
    { month: 'Mar', revenue: 26800, target: 30000 },
    { month: 'Apr', revenue: 33500, target: 30000 },
    { month: 'May', revenue: 29400, target: 30000 },
    { month: 'Jun', revenue: 34800, target: 30000 },
  ],
  bookingSources: [
    { name: 'Walk-in', percentage: 20, bookings: 3 },
    { name: 'Booking.com', percentage: 33, bookings: 5 },
    { name: 'Expedia', percentage: 27, bookings: 4 },
    { name: 'Airbnb', percentage: 13, bookings: 2 },
    { name: 'Direct', percentage: 7, bookings: 1 },
  ],
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    updateMetrics: (state, action: PayloadAction<Partial<DashboardMetrics>>) => {
      state.metrics = { ...state.metrics, ...action.payload };
    },
    incrementOccupancy: (state) => {
      state.metrics.occupiedRooms += 1;
      state.metrics.availableRooms -= 1;
      state.metrics.occupancyRate = (state.metrics.occupiedRooms / state.metrics.totalRooms) * 100;
    },
    decrementOccupancy: (state) => {
      state.metrics.occupiedRooms -= 1;
      state.metrics.availableRooms += 1;
      state.metrics.dirtyRooms += 1;
      state.metrics.occupancyRate = (state.metrics.occupiedRooms / state.metrics.totalRooms) * 100;
    },
    incrementMaintenance: (state) => {
      state.metrics.maintenanceRooms += 1;
      state.metrics.availableRooms -= 1;
    },
    decrementMaintenance: (state) => {
      state.metrics.maintenanceRooms -= 1;
      state.metrics.availableRooms += 1;
    },
    updateRevenue: (state, action: PayloadAction<number>) => {
      state.metrics.currentRevenue += action.payload;
      state.metrics.revenuePerAvailableRoom = state.metrics.currentRevenue / state.metrics.totalRooms;
    },
    updateADR: (state, action: PayloadAction<number>) => {
      state.metrics.averageDailyRate = action.payload;
    },
    addRevenueData: (state, action: PayloadAction<RevenueData>) => {
      state.revenueData.push(action.payload);
      if (state.revenueData.length > 12) {
        state.revenueData.shift();
      }
    },
    updateBookingSource: (state, action: PayloadAction<{ name: string; increment: number }>) => {
      const source = state.bookingSources.find(s => s.name === action.payload.name);
      if (source) {
        source.bookings += action.payload.increment;
      }
      // Recalculate percentages
      const total = state.bookingSources.reduce((sum, s) => sum + s.bookings, 0);
      state.bookingSources.forEach(s => {
        s.percentage = total > 0 ? Math.round((s.bookings / total) * 100) : 0;
      });
    },
  },
});

export const {
  updateMetrics,
  incrementOccupancy,
  decrementOccupancy,
  incrementMaintenance,
  decrementMaintenance,
  updateRevenue,
  updateADR,
  addRevenueData,
  updateBookingSource,
} = dashboardSlice.actions;

export default dashboardSlice.reducer;
