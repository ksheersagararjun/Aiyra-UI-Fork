/**
 * Booking Monitor Redux Slice
 * Manages booking synchronization monitoring and discrepancy detection
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  BookingRecord,
  BookingDiscrepancy,
  BookingMonitorConfig,
  BookingMonitorStats,
  BookingDiscrepancyType,
} from '../../types/safety';

interface BookingMonitorState {
  pmsBookings: BookingRecord[];
  cmBookings: BookingRecord[];
  discrepancies: BookingDiscrepancy[];
  config: BookingMonitorConfig;
  stats: BookingMonitorStats;
  isMonitoring: boolean;
}

const initialState: BookingMonitorState = {
  pmsBookings: [],
  cmBookings: [],
  discrepancies: [],
  config: {
    enabled: true,
    checkIntervalMinutes: 30,
    lookbackHours: 48,
    autoResolve: false,
    alertOnDiscrepancy: true,
  },
  stats: {
    lastCheckAt: null,
    totalBookingsChecked: 0,
    discrepanciesFound: 0,
    discrepanciesResolved: 0,
    discrepanciesPending: 0,
  },
  isMonitoring: false,
};

const bookingMonitorSlice = createSlice({
  name: 'bookingMonitor',
  initialState,
  reducers: {
    // Update PMS bookings
    updatePMSBookings: (state, action: PayloadAction<BookingRecord[]>) => {
      state.pmsBookings = action.payload;
    },

    // Update Channel Manager bookings
    updateCMBookings: (state, action: PayloadAction<BookingRecord[]>) => {
      state.cmBookings = action.payload;
    },

    // Add a discrepancy
    addDiscrepancy: (
      state,
      action: PayloadAction<{
        bookingId: string;
        hotelId: string;
        discrepancyType: BookingDiscrepancyType;
        pmsRecord?: BookingRecord;
        cmRecord?: BookingRecord;
        notes?: string;
      }>
    ) => {
      const { bookingId, hotelId, discrepancyType, pmsRecord, cmRecord, notes } = action.payload;

      // Check if discrepancy already exists
      const existingIndex = state.discrepancies.findIndex(
        (d) => d.bookingId === bookingId && d.discrepancyType === discrepancyType && !d.isResolved
      );

      if (existingIndex === -1) {
        const newDiscrepancy: BookingDiscrepancy = {
          id: `disc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          hotelId,
          bookingId,
          discrepancyType,
          pmsRecord,
          cmRecord,
          detectedAt: new Date(),
          isResolved: false,
          notes,
        };

        state.discrepancies.unshift(newDiscrepancy);
        state.stats.discrepanciesFound += 1;
        state.stats.discrepanciesPending += 1;
      }
    },

    // Resolve a discrepancy
    resolveDiscrepancy: (
      state,
      action: PayloadAction<{ discrepancyId: string; notes?: string }>
    ) => {
      const { discrepancyId, notes } = action.payload;
      const discrepancy = state.discrepancies.find((d) => d.id === discrepancyId);

      if (discrepancy && !discrepancy.isResolved) {
        discrepancy.isResolved = true;
        discrepancy.resolvedAt = new Date();
        if (notes) {
          discrepancy.notes = notes;
        }

        state.stats.discrepanciesResolved += 1;
        state.stats.discrepanciesPending = Math.max(0, state.stats.discrepanciesPending - 1);
      }
    },

    // Resolve all discrepancies
    resolveAllDiscrepancies: (state) => {
      state.discrepancies.forEach((d) => {
        if (!d.isResolved) {
          d.isResolved = true;
          d.resolvedAt = new Date();
          state.stats.discrepanciesResolved += 1;
          state.stats.discrepanciesPending = Math.max(0, state.stats.discrepanciesPending - 1);
        }
      });
    },

    // Clear resolved discrepancies
    clearResolvedDiscrepancies: (state) => {
      state.discrepancies = state.discrepancies.filter((d) => !d.isResolved);
    },

    // Update monitoring config
    updateMonitorConfig: (state, action: PayloadAction<Partial<BookingMonitorConfig>>) => {
      state.config = { ...state.config, ...action.payload };
    },

    // Start monitoring
    startMonitoring: (state) => {
      state.isMonitoring = true;
    },

    // Stop monitoring
    stopMonitoring: (state) => {
      state.isMonitoring = false;
    },

    // Update stats after check
    updateMonitorStats: (
      state,
      action: PayloadAction<{
        totalBookingsChecked: number;
      }>
    ) => {
      state.stats.lastCheckAt = new Date();
      state.stats.totalBookingsChecked += action.payload.totalBookingsChecked;
    },

    // Run booking comparison
    runBookingComparison: (state) => {
      // Compare PMS and CM bookings
      const pmsBookingIds = new Set(state.pmsBookings.map((b) => b.bookingId));
      const cmBookingIds = new Set(state.cmBookings.map((b) => b.bookingId));

      // Find bookings missing in PMS
      state.cmBookings.forEach((cmBooking) => {
        if (!pmsBookingIds.has(cmBooking.bookingId)) {
          const existingDiscrepancy = state.discrepancies.find(
            (d) =>
              d.bookingId === cmBooking.bookingId &&
              d.discrepancyType === 'missing_in_pms' &&
              !d.isResolved
          );

          if (!existingDiscrepancy) {
            const newDiscrepancy: BookingDiscrepancy = {
              id: `disc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
              hotelId: cmBooking.hotelId,
              bookingId: cmBooking.bookingId,
              discrepancyType: 'missing_in_pms',
              cmRecord: cmBooking,
              detectedAt: new Date(),
              isResolved: false,
              notes: 'Booking exists in Channel Manager but not in PMS',
            };

            state.discrepancies.unshift(newDiscrepancy);
            state.stats.discrepanciesFound += 1;
            state.stats.discrepanciesPending += 1;
          }
        }
      });

      // Find bookings missing in CM
      state.pmsBookings.forEach((pmsBooking) => {
        if (!cmBookingIds.has(pmsBooking.bookingId)) {
          const existingDiscrepancy = state.discrepancies.find(
            (d) =>
              d.bookingId === pmsBooking.bookingId &&
              d.discrepancyType === 'missing_in_cm' &&
              !d.isResolved
          );

          if (!existingDiscrepancy) {
            const newDiscrepancy: BookingDiscrepancy = {
              id: `disc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
              hotelId: pmsBooking.hotelId,
              bookingId: pmsBooking.bookingId,
              discrepancyType: 'missing_in_cm',
              pmsRecord: pmsBooking,
              detectedAt: new Date(),
              isResolved: false,
              notes: 'Booking exists in PMS but not in Channel Manager',
            };

            state.discrepancies.unshift(newDiscrepancy);
            state.stats.discrepanciesFound += 1;
            state.stats.discrepanciesPending += 1;
          }
        }
      });

      // Update stats
      state.stats.lastCheckAt = new Date();
      state.stats.totalBookingsChecked += state.pmsBookings.length + state.cmBookings.length;
    },

    // Initialize with sample data (for demo)
    initializeSampleData: (state) => {
      const now = new Date();
      const tomorrow = new Date(now.getTime() + 86400000);
      const nextWeek = new Date(now.getTime() + 7 * 86400000);

      // Sample PMS bookings
      state.pmsBookings = [
        {
          id: 'pms_1',
          bookingId: 'BK001',
          hotelId: 'prop-001',
          source: 'pms',
          guestName: 'John Smith',
          checkIn: tomorrow,
          checkOut: nextWeek,
          roomType: 'Deluxe',
          roomNumber: '201',
          totalAmount: 1425,
          status: 'confirmed',
          fetchedAt: now,
        },
        {
          id: 'pms_2',
          bookingId: 'BK002',
          hotelId: 'prop-001',
          source: 'pms',
          guestName: 'Sarah Johnson',
          checkIn: tomorrow,
          checkOut: new Date(tomorrow.getTime() + 2 * 86400000),
          roomType: 'Suite',
          roomNumber: '305',
          totalAmount: 750,
          status: 'confirmed',
          fetchedAt: now,
        },
      ];

      // Sample CM bookings (includes one discrepancy)
      state.cmBookings = [
        {
          id: 'cm_1',
          bookingId: 'BK001',
          hotelId: 'prop-001',
          source: 'channel_manager',
          guestName: 'John Smith',
          checkIn: tomorrow,
          checkOut: nextWeek,
          roomType: 'Deluxe',
          totalAmount: 1425,
          status: 'confirmed',
          fetchedAt: now,
        },
        {
          id: 'cm_2',
          bookingId: 'BK002',
          hotelId: 'prop-001',
          source: 'channel_manager',
          guestName: 'Sarah Johnson',
          checkIn: tomorrow,
          checkOut: new Date(tomorrow.getTime() + 2 * 86400000),
          roomType: 'Suite',
          totalAmount: 750,
          status: 'confirmed',
          fetchedAt: now,
        },
        {
          id: 'cm_3',
          bookingId: 'BK003',
          hotelId: 'prop-001',
          source: 'channel_manager',
          guestName: 'Mike Chen',
          checkIn: new Date(now.getTime() + 2 * 86400000),
          checkOut: new Date(now.getTime() + 5 * 86400000),
          roomType: 'Standard',
          totalAmount: 540,
          status: 'confirmed',
          fetchedAt: now,
        },
      ];

      // Sample discrepancy
      state.discrepancies = [
        {
          id: 'disc_sample_1',
          hotelId: 'prop-001',
          bookingId: 'BK003',
          discrepancyType: 'missing_in_pms',
          cmRecord: state.cmBookings[2],
          detectedAt: new Date(now.getTime() - 3600000),
          isResolved: false,
          notes: 'Booking from Booking.com not synced to PMS',
        },
      ];

      state.stats = {
        lastCheckAt: now,
        totalBookingsChecked: 125,
        discrepanciesFound: 1,
        discrepanciesResolved: 0,
        discrepanciesPending: 1,
      };
    },
  },
});

export const {
  updatePMSBookings,
  updateCMBookings,
  addDiscrepancy,
  resolveDiscrepancy,
  resolveAllDiscrepancies,
  clearResolvedDiscrepancies,
  updateMonitorConfig,
  startMonitoring,
  stopMonitoring,
  updateMonitorStats,
  runBookingComparison,
  initializeSampleData,
} = bookingMonitorSlice.actions;

export default bookingMonitorSlice.reducer;
