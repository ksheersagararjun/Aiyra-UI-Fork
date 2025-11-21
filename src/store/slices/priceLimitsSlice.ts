/**
 * Price Limits + Undo Redux Slice
 * Manages min-max price limits and undo functionality for rate updates
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  PriceLimits,
  RateUpdate,
  PriceLimitConfig,
  PriceLimitStats,
} from '../../types/safety';

interface PriceLimitsState {
  limits: PriceLimits[];
  updates: RateUpdate[];
  config: PriceLimitConfig;
  stats: PriceLimitStats;
  lastRoomUpdates?: RateUpdate[];
}

const initialState: PriceLimitsState = {
  limits: [],
  updates: [],
  config: {
    enabled: true,
    autoClip: true,
    alertOnClip: true,
    allowUndo: true,
    undoWindowHours: 24,
  },
  stats: {
    totalUpdates: 0,
    clippedToMin: 0,
    clippedToMax: 0,
    rejected: 0,
    undone: 0,
  },
};

const priceLimitsSlice = createSlice({
  name: 'priceLimits',
  initialState,
  reducers: {
    // Set price limits for a room type
    setPriceLimits: (state, action: PayloadAction<PriceLimits>) => {
      const index = state.limits.findIndex(
        (l) => l.hotelId === action.payload.hotelId && l.roomType === action.payload.roomType
      );

      if (index !== -1) {
        state.limits[index] = action.payload;
      } else {
        state.limits.push(action.payload);
      }
    },

    // Remove price limits
    removePriceLimits: (
      state,
      action: PayloadAction<{ hotelId: string; roomType: string }>
    ) => {
      state.limits = state.limits.filter(
        (l) => !(l.hotelId === action.payload.hotelId && l.roomType === action.payload.roomType)
      );
    },

    // Apply price update with limit checking
    applyPriceUpdate: (
      state,
      action: PayloadAction<{
        hotelId: string;
        roomType: string;
        date: Date;
        requestedPrice: number;
        source: RateUpdate['source'];
        createdBy: string;
      }>
    ) => {
      const { hotelId, roomType, date, requestedPrice, source, createdBy } = action.payload;

      // Find limits for this room type
      const limits = state.limits.find(
        (l) => l.hotelId === hotelId && l.roomType === roomType
      );

      let finalPrice = requestedPrice;
      let wasClipped = false;
      let clipReason: 'min_limit' | 'max_limit' | undefined;

      // Apply limits if they exist and config is enabled
      if (limits && state.config.enabled) {
        if (requestedPrice < limits.minPricePerNight) {
          if (state.config.autoClip) {
            finalPrice = limits.minPricePerNight;
            wasClipped = true;
            clipReason = 'min_limit';
            state.stats.clippedToMin += 1;
          } else {
            state.stats.rejected += 1;
            return; // Reject the update
          }
        } else if (requestedPrice > limits.maxPricePerNight) {
          if (state.config.autoClip) {
            finalPrice = limits.maxPricePerNight;
            wasClipped = true;
            clipReason = 'max_limit';
            state.stats.clippedToMax += 1;
          } else {
            state.stats.rejected += 1;
            return; // Reject the update
          }
        }
      }

      // Find previous price (last update for this room/date)
      const previousUpdate = state.updates
        .filter(
          (u) =>
            u.hotelId === hotelId &&
            u.roomType === roomType &&
            u.date.toString() === date.toString() &&
            !u.isUndone
        )
        .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())[0];

      const previousPrice = previousUpdate?.newPrice || 0;

      // Create update record
      const update: RateUpdate = {
        id: `rate_update_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        hotelId,
        roomType,
        date,
        previousPrice,
        newPrice: finalPrice,
        requestedPrice,
        wasClipped,
        clipReason,
        source,
        createdAt: new Date(),
        createdBy,
        isUndone: false,
      };

      state.updates.unshift(update);
      state.stats.totalUpdates += 1;
    },

    // Undo a rate update
    undoRateUpdate: (
      state,
      action: PayloadAction<{ updateId: string; undoneBy: string }>
    ) => {
      const { updateId, undoneBy } = action.payload;
      const update = state.updates.find((u) => u.id === updateId);

      if (!update || update.isUndone) {
        return;
      }

      // Check if within undo window
      const hoursSinceUpdate =
        (Date.now() - update.createdAt.getTime()) / (1000 * 60 * 60);

      if (hoursSinceUpdate > state.config.undoWindowHours) {
        return; // Outside undo window
      }

      // Mark as undone
      update.isUndone = true;
      update.undoneAt = new Date();
      update.undoneBy = undoneBy;
      state.stats.undone += 1;

      // Create a new update to restore previous price
      const restoreUpdate: RateUpdate = {
        id: `rate_update_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        hotelId: update.hotelId,
        roomType: update.roomType,
        date: update.date,
        previousPrice: update.newPrice,
        newPrice: update.previousPrice,
        requestedPrice: update.previousPrice,
        wasClipped: false,
        source: 'manual',
        createdAt: new Date(),
        createdBy: undoneBy,
        isUndone: false,
      };

      state.updates.unshift(restoreUpdate);
      state.stats.totalUpdates += 1;
    },

    // Update configuration
    updateConfig: (state, action: PayloadAction<Partial<PriceLimitConfig>>) => {
      state.config = { ...state.config, ...action.payload };
    },

    // Clear old updates
    clearOldUpdates: (state, action: PayloadAction<number>) => {
      const daysToKeep = action.payload;
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);

      state.updates = state.updates.filter(
        (u) => u.createdAt.getTime() > cutoffDate.getTime()
      );
    },

    // Get updates for a specific room/date
    getUpdatesForRoom: (
      state,
      action: PayloadAction<{ hotelId: string; roomType: string; date: Date }>
    ) => {
      const { hotelId, roomType, date } = action.payload;
      state.lastRoomUpdates = state.updates.filter(
        (u) =>
          u.hotelId === hotelId &&
          u.roomType === roomType &&
          u.date.toString() === date.toString()
      );
    },

    // Initialize with sample data
    initializeSampleData: (state) => {
      const now = new Date();

      // Sample price limits
      state.limits = [
        {
          hotelId: 'prop-001',
          roomType: 'Standard',
          minPricePerNight: 80,
          maxPricePerNight: 200,
          currency: 'USD',
          updatedAt: now,
          updatedBy: 'admin@bluebird.com',
        },
        {
          hotelId: 'prop-001',
          roomType: 'Deluxe',
          minPricePerNight: 120,
          maxPricePerNight: 350,
          currency: 'USD',
          updatedAt: now,
          updatedBy: 'admin@bluebird.com',
        },
        {
          hotelId: 'prop-001',
          roomType: 'Suite',
          minPricePerNight: 200,
          maxPricePerNight: 600,
          currency: 'USD',
          updatedAt: now,
          updatedBy: 'admin@bluebird.com',
        },
      ];

      // Sample updates
      const tomorrow = new Date(now.getTime() + 86400000);

      state.updates = [
        {
          id: 'update_1',
          hotelId: 'prop-001',
          roomType: 'Deluxe',
          date: tomorrow,
          previousPrice: 250,
          newPrice: 285,
          requestedPrice: 285,
          wasClipped: false,
          source: 'manual',
          createdAt: new Date(now.getTime() - 3600000),
          createdBy: 'manager@bluebird.com',
          isUndone: false,
        },
        {
          id: 'update_2',
          hotelId: 'prop-001',
          roomType: 'Standard',
          date: tomorrow,
          previousPrice: 95,
          newPrice: 80,
          requestedPrice: 65,
          wasClipped: true,
          clipReason: 'min_limit',
          source: 'rule_engine',
          createdAt: new Date(now.getTime() - 7200000),
          createdBy: 'system',
          isUndone: false,
        },
        {
          id: 'update_3',
          hotelId: 'prop-001',
          roomType: 'Suite',
          date: tomorrow,
          previousPrice: 450,
          newPrice: 600,
          requestedPrice: 725,
          wasClipped: true,
          clipReason: 'max_limit',
          source: 'ml_logic',
          createdAt: new Date(now.getTime() - 10800000),
          createdBy: 'ml-engine',
          isUndone: false,
        },
      ];

      state.stats = {
        totalUpdates: 3,
        clippedToMin: 1,
        clippedToMax: 1,
        rejected: 0,
        undone: 0,
      };
    },
  },
});

export const {
  setPriceLimits,
  removePriceLimits,
  applyPriceUpdate,
  undoRateUpdate,
  updateConfig,
  clearOldUpdates,
  initializeSampleData,
} = priceLimitsSlice.actions;

export default priceLimitsSlice.reducer;
