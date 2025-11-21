/**
 * Offline Mode Redux Slice
 * Manages offline-first capabilities for front desk operations
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  OfflineAction,
  OfflineActionType,
  CachedReservation,
  OfflineConfig,
  OfflineStats,
  ServiceWorkerStatus,
} from '../../types/safety';

interface OfflineState {
  pendingActions: OfflineAction[];
  cachedReservations: CachedReservation[];
  config: OfflineConfig;
  stats: OfflineStats;
  serviceWorker: ServiceWorkerStatus;
}

const initialState: OfflineState = {
  pendingActions: [],
  cachedReservations: [],
  config: {
    enabled: true,
    cacheDurationHours: 24,
    maxCachedReservations: 100,
    autoSync: true,
    syncIntervalMs: 30000, // 30 seconds
    allowOfflineCheckIn: true,
    allowOfflineCheckOut: true,
  },
  stats: {
    isOnline: navigator.onLine,
    lastOnlineAt: navigator.onLine ? new Date() : null,
    pendingActions: 0,
    syncedActions: 0,
    failedActions: 0,
    cachedReservations: 0,
    cacheHitRate: 0,
  },
  serviceWorker: {
    isRegistered: false,
    isActive: false,
    scope: '/',
    updateAvailable: false,
    lastUpdateCheck: null,
  },
};

const offlineSlice = createSlice({
  name: 'offline',
  initialState,
  reducers: {
    // Update online status
    setOnlineStatus: (state, action: PayloadAction<boolean>) => {
      const wasOffline = !state.stats.isOnline;
      state.stats.isOnline = action.payload;

      if (action.payload) {
        state.stats.lastOnlineAt = new Date();

        // If coming back online, trigger sync
        if (wasOffline && state.config.autoSync && state.pendingActions.length > 0) {
          // Sync will be handled by middleware/service
        }
      }
    },

    // Add offline action to queue
    addOfflineAction: (
      state,
      action: PayloadAction<{
        type: OfflineActionType;
        payload: Record<string, any>;
        userId: string;
        hotelId: string;
      }>
    ) => {
      const offlineAction: OfflineAction = {
        id: `offline_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        timestamp: new Date(),
        synced: false,
        retryCount: 0,
        ...action.payload,
      };

      state.pendingActions.push(offlineAction);
      state.stats.pendingActions += 1;
    },

    // Mark action as synced
    markActionSynced: (state, action: PayloadAction<string>) => {
      const actionId = action.payload;
      const offlineAction = state.pendingActions.find((a) => a.id === actionId);

      if (offlineAction && !offlineAction.synced) {
        offlineAction.synced = true;
        offlineAction.syncedAt = new Date();
        state.stats.syncedActions += 1;
        state.stats.pendingActions = Math.max(0, state.stats.pendingActions - 1);
      }
    },

    // Mark action as failed
    markActionFailed: (
      state,
      action: PayloadAction<{
        actionId: string;
        errorMessage: string;
      }>
    ) => {
      const { actionId, errorMessage } = action.payload;
      const offlineAction = state.pendingActions.find((a) => a.id === actionId);

      if (offlineAction) {
        offlineAction.syncError = errorMessage;
        offlineAction.retryCount += 1;

        if (offlineAction.retryCount >= 5) {
          // Max retries reached
          state.stats.failedActions += 1;
          state.stats.pendingActions = Math.max(0, state.stats.pendingActions - 1);
        }
      }
    },

    // Sync all pending actions
    syncPendingActions: (state) => {
      if (!state.stats.isOnline) {
        return; // Cannot sync when offline
      }

      // Filter actions to sync (not already synced, retry count < 5)
      const actionsToSync = state.pendingActions.filter(
        (a) => !a.synced && a.retryCount < 5
      );

      // Actual sync would be handled by middleware/service
      // This just prepares the state
    },

    // Remove synced actions
    clearSyncedActions: (state) => {
      state.pendingActions = state.pendingActions.filter((a) => !a.synced);
    },

    // Cache reservation
    cacheReservation: (
      state,
      action: PayloadAction<{
        id: string;
        guestName: string;
        roomNumber: string;
        checkInDate: Date;
        checkOutDate: Date;
        status: string;
        totalAmount: number;
      }>
    ) => {
      const expiresAt = new Date();
      expiresAt.setHours(expiresAt.getHours() + state.config.cacheDurationHours);

      const cached: CachedReservation = {
        cachedAt: new Date(),
        expiresAt,
        ...action.payload,
      };

      // Check if already cached
      const existingIndex = state.cachedReservations.findIndex((r) => r.id === cached.id);

      if (existingIndex !== -1) {
        state.cachedReservations[existingIndex] = cached;
      } else {
        // Check max cache size
        if (state.cachedReservations.length >= state.config.maxCachedReservations) {
          // Remove oldest
          state.cachedReservations.sort((a, b) => a.cachedAt.getTime() - b.cachedAt.getTime());
          state.cachedReservations.shift();
        }

        state.cachedReservations.push(cached);
        state.stats.cachedReservations += 1;
      }
    },

    // Clear expired cache
    clearExpiredCache: (state) => {
      const now = new Date();
      const before = state.cachedReservations.length;

      state.cachedReservations = state.cachedReservations.filter((r) => now < r.expiresAt);

      const removed = before - state.cachedReservations.length;
      state.stats.cachedReservations = Math.max(0, state.stats.cachedReservations - removed);
    },

    // Update service worker status
    updateServiceWorkerStatus: (
      state,
      action: PayloadAction<Partial<ServiceWorkerStatus>>
    ) => {
      state.serviceWorker = { ...state.serviceWorker, ...action.payload };
    },

    // Update configuration
    updateConfig: (state, action: PayloadAction<Partial<OfflineConfig>>) => {
      state.config = { ...state.config, ...action.payload };
    },

    // Initialize with sample data
    initializeSampleData: (state) => {
      const now = new Date();
      const tomorrow = new Date(now.getTime() + 86400000);

      // Sample pending offline actions
      state.pendingActions = [
        {
          id: 'offline_1',
          type: 'check_in',
          payload: {
            reservationId: 'res_12345',
            guestName: 'John Doe',
            roomNumber: '305',
          },
          timestamp: new Date(now.getTime() - 300000),
          userId: 'user_front_desk_001',
          hotelId: 'prop-001',
          synced: false,
          retryCount: 0,
        },
        {
          id: 'offline_2',
          type: 'add_charge',
          payload: {
            reservationId: 'res_67890',
            description: 'Room service',
            amount: 45.0,
          },
          timestamp: new Date(now.getTime() - 600000),
          userId: 'user_front_desk_001',
          hotelId: 'prop-001',
          synced: true,
          syncedAt: new Date(now.getTime() - 120000),
          retryCount: 0,
        },
      ];

      // Sample cached reservations
      state.cachedReservations = [
        {
          id: 'res_12345',
          guestName: 'John Doe',
          roomNumber: '305',
          checkInDate: now,
          checkOutDate: tomorrow,
          status: 'confirmed',
          totalAmount: 285,
          cachedAt: new Date(now.getTime() - 1800000),
          expiresAt: new Date(now.getTime() + 22.5 * 3600000),
        },
        {
          id: 'res_67890',
          guestName: 'Jane Smith',
          roomNumber: '402',
          checkInDate: new Date(now.getTime() - 86400000),
          checkOutDate: tomorrow,
          status: 'checked_in',
          totalAmount: 450,
          cachedAt: new Date(now.getTime() - 3600000),
          expiresAt: new Date(now.getTime() + 20 * 3600000),
        },
        {
          id: 'res_11111',
          guestName: 'Bob Johnson',
          roomNumber: '201',
          checkInDate: tomorrow,
          checkOutDate: new Date(tomorrow.getTime() + 2 * 86400000),
          status: 'confirmed',
          totalAmount: 570,
          cachedAt: new Date(now.getTime() - 7200000),
          expiresAt: new Date(now.getTime() + 16.8 * 3600000),
        },
      ];

      state.stats = {
        isOnline: true,
        lastOnlineAt: now,
        pendingActions: 1,
        syncedActions: 1,
        failedActions: 0,
        cachedReservations: 3,
        cacheHitRate: 0.85,
      };

      state.serviceWorker = {
        isRegistered: true,
        isActive: true,
        scope: '/',
        updateAvailable: false,
        lastUpdateCheck: new Date(now.getTime() - 3600000),
      };
    },
  },
});

export const {
  setOnlineStatus,
  addOfflineAction,
  markActionSynced,
  markActionFailed,
  syncPendingActions,
  clearSyncedActions,
  cacheReservation,
  clearExpiredCache,
  updateServiceWorkerStatus,
  updateConfig,
  initializeSampleData,
} = offlineSlice.actions;

export default offlineSlice.reducer;

// Listener for online/offline events (would be set up in main app)
import type { AppDispatch } from '../index';

export const setupOnlineListeners = (dispatch: AppDispatch) => {
  window.addEventListener('online', () => {
    dispatch(setOnlineStatus(true));
    dispatch(syncPendingActions());
  });

  window.addEventListener('offline', () => {
    dispatch(setOnlineStatus(false));
  });
};
