/**
 * Idempotency Handling Redux Slice
 * Prevents duplicate API requests and stores cached responses
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  IdempotencyRecord,
  IdempotencyConfig,
  IdempotencyStats,
} from '../../types/safety';

interface IdempotencyState {
  records: IdempotencyRecord[];
  config: IdempotencyConfig;
  stats: IdempotencyStats;
  // transient lookup results (for UI/selectors)
  lastLookup?: IdempotencyRecord | null;
  lastLookupKey?: string;
}

const initialState: IdempotencyState = {
  records: [],
  config: {
    enabled: true,
    ttlHours: 24,
    keyFormat: 'auto',
    strictMode: false, // Return cached response instead of rejecting
  },
  stats: {
    totalRequests: 0,
    duplicatePrevented: 0,
    cacheHits: 0,
    cacheMisses: 0,
    activeKeys: 0,
    expiredKeys: 0,
  },
};

/**
 * Generate idempotency key from request data
 */
function generateIdempotencyKey(
  operation: IdempotencyRecord['operation'],
  request: Record<string, any>
): string {
  const parts = [
    operation,
    request.hotelId || '',
    request.roomType || '',
    request.date || '',
    request.bookingId || '',
  ];

  return parts.filter(Boolean).join('_');
}

const idempotencySlice = createSlice({
  name: 'idempotency',
  initialState,
  reducers: {
    // Check if request is duplicate and return cached response if exists
    checkIdempotency: (
      state,
      action: PayloadAction<{
        operation: IdempotencyRecord['operation'];
        request: Record<string, any>;
        customKey?: string;
      }>
    ) => {
      const { operation, request, customKey } = action.payload;

      state.stats.totalRequests += 1;

      // Generate or use custom key
      const key =
        customKey || state.config.keyFormat === 'custom'
          ? customKey || generateIdempotencyKey(operation, request)
          : generateIdempotencyKey(operation, request);

      // Find existing record
      const existing = state.records.find((r) => r.key === key);

      if (existing) {
        // Check if expired
        if (new Date() > existing.expiresAt) {
          // Remove expired record
          state.records = state.records.filter((r) => r.key !== key);
          state.stats.expiredKeys += 1;
          state.stats.activeKeys = Math.max(0, state.stats.activeKeys - 1);
          state.stats.cacheMisses += 1;
          state.lastLookupKey = key;
          state.lastLookup = null;
          return; // Not a duplicate
        }

        // Update attempt count
        existing.lastAttemptAt = new Date();
        existing.attemptCount += 1;

        state.stats.duplicatePrevented += 1;
        state.stats.cacheHits += 1;

        state.lastLookupKey = key;
        state.lastLookup = existing; // Save cached response
        return;
      } else {
        state.stats.cacheMisses += 1;
        state.lastLookupKey = key;
        state.lastLookup = null;
        return; // Not a duplicate
      }
    },

    // Store idempotency record after successful request
    storeIdempotency: (
      state,
      action: PayloadAction<{
        operation: IdempotencyRecord['operation'];
        request: Record<string, any>;
        response: Record<string, any>;
        status: 'success' | 'failed';
        customKey?: string;
      }>
    ) => {
      const { operation, request, response, status, customKey } = action.payload;

      const key =
        customKey || state.config.keyFormat === 'custom'
          ? customKey || generateIdempotencyKey(operation, request)
          : generateIdempotencyKey(operation, request);

      const now = new Date();
      const expiresAt = new Date(now.getTime() + state.config.ttlHours * 3600000);

      // Check if record already exists
      const existingIndex = state.records.findIndex((r) => r.key === key);

      const record: IdempotencyRecord = {
        key,
        operation,
        request,
        response,
        status,
        createdAt: now,
        expiresAt,
        firstAttemptAt: now,
        lastAttemptAt: now,
        attemptCount: 1,
      };

      if (existingIndex !== -1) {
        // Update existing
        state.records[existingIndex] = {
          ...record,
          firstAttemptAt: state.records[existingIndex].firstAttemptAt,
          attemptCount: state.records[existingIndex].attemptCount + 1,
        };
      } else {
        // Add new
        state.records.push(record);
        state.stats.activeKeys += 1;
      }
    },

    // Remove specific idempotency record
    removeIdempotency: (state, action: PayloadAction<string>) => {
      const key = action.payload;
      const existed = state.records.some((r) => r.key === key);

      state.records = state.records.filter((r) => r.key !== key);

      if (existed) {
        state.stats.activeKeys = Math.max(0, state.stats.activeKeys - 1);
      }
    },

    // Clean up expired records
    cleanupExpiredRecords: (state) => {
      const now = new Date();
      const before = state.records.length;

      state.records = state.records.filter((r) => {
        if (now > r.expiresAt) {
          state.stats.expiredKeys += 1;
          return false;
        }
        return true;
      });

      const removed = before - state.records.length;
      state.stats.activeKeys = Math.max(0, state.stats.activeKeys - removed);
    },

    // Clear all records
    clearAllRecords: (state) => {
      state.records = [];
      state.stats.activeKeys = 0;
    },

    // Update configuration
    updateConfig: (state, action: PayloadAction<Partial<IdempotencyConfig>>) => {
      state.config = { ...state.config, ...action.payload };
    },

    // Get record by key
    getRecordByKey: (state, action: PayloadAction<string>) => {
      const key = action.payload;
      state.lastLookupKey = key;
      state.lastLookup = state.records.find((r) => r.key === key) || null;
    },

    // Initialize with sample data
    initializeSampleData: (state) => {
      const now = new Date();

      state.records = [
        {
          key: 'rate_update_prop-001_Deluxe_2025-10-25',
          operation: 'rate_update',
          request: {
            hotelId: 'prop-001',
            roomType: 'Deluxe',
            rate: 285,
            date: '2025-10-25',
          },
          response: {
            success: true,
            message: 'Rate updated successfully',
            timestamp: now.toISOString(),
          },
          status: 'success',
          createdAt: new Date(now.getTime() - 3600000),
          expiresAt: new Date(now.getTime() + 20 * 3600000),
          firstAttemptAt: new Date(now.getTime() - 3600000),
          lastAttemptAt: new Date(now.getTime() - 3600000),
          attemptCount: 1,
        },
        {
          key: 'inventory_update_prop-001_Suite_2025-10-26',
          operation: 'inventory_update',
          request: {
            hotelId: 'prop-001',
            roomType: 'Suite',
            available: 3,
            date: '2025-10-26',
          },
          response: {
            success: true,
            message: 'Inventory updated',
            timestamp: new Date(now.getTime() - 1800000).toISOString(),
          },
          status: 'success',
          createdAt: new Date(now.getTime() - 1800000),
          expiresAt: new Date(now.getTime() + 22.5 * 3600000),
          firstAttemptAt: new Date(now.getTime() - 1800000),
          lastAttemptAt: new Date(now.getTime() - 900000), // Duplicate attempt
          attemptCount: 2,
        },
        {
          key: 'booking_sync_prop-001_BK12345',
          operation: 'booking_sync',
          request: {
            hotelId: 'prop-001',
            bookingId: 'BK12345',
            guestName: 'John Doe',
          },
          response: {
            success: true,
            message: 'Booking synced',
            timestamp: new Date(now.getTime() - 600000).toISOString(),
          },
          status: 'success',
          createdAt: new Date(now.getTime() - 600000),
          expiresAt: new Date(now.getTime() + 23.4 * 3600000),
          firstAttemptAt: new Date(now.getTime() - 600000),
          lastAttemptAt: new Date(now.getTime() - 300000), // Duplicate attempt
          attemptCount: 3,
        },
      ];

      state.stats = {
        totalRequests: 156,
        duplicatePrevented: 8,
        cacheHits: 8,
        cacheMisses: 148,
        activeKeys: 3,
        expiredKeys: 12,
      };
    },
  },
});

export const {
  checkIdempotency,
  storeIdempotency,
  removeIdempotency,
  cleanupExpiredRecords,
  clearAllRecords,
  updateConfig,
  initializeSampleData,
} = idempotencySlice.actions;

export default idempotencySlice.reducer;
