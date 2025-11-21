import { configureStore } from '@reduxjs/toolkit';
import { loggerMiddleware } from './middleware/logger';
import dashboardReducer from './slices/dashboardSlice';
import guestsReducer from './slices/guestsSlice';
import roomsReducer from './slices/roomsSlice';
import reservationsReducer from './slices/reservationsSlice';
import ratesReducer from './slices/ratesSlice';
import housekeepingReducer from './slices/housekeepingSlice';
import auditReducer from './slices/auditSlice';
import syncQueueReducer from './slices/syncQueueSlice';
import bookingMonitorReducer from './slices/bookingMonitorSlice';
import priceLimitsReducer from './slices/priceLimitsSlice';
import queueResumeReducer from './slices/queueResumeSlice';
import idempotencyReducer from './slices/idempotencySlice';
import parityCheckerReducer from './slices/parityCheckerSlice';
import tenantIsolationReducer from './slices/tenantIsolationSlice';
import securityReducer from './slices/securitySlice';
import infrastructureReducer from './slices/infrastructureSlice';
import rmsReducer from './slices/rmsSlice';
import offlineReducer from './slices/offlineSlice';

export const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
    guests: guestsReducer,
    rooms: roomsReducer,
    reservations: reservationsReducer,
    rates: ratesReducer,
    housekeeping: housekeepingReducer,
    audit: auditReducer,
    syncQueue: syncQueueReducer,
    bookingMonitor: bookingMonitorReducer,
    priceLimits: priceLimitsReducer,
    queueResume: queueResumeReducer,
    idempotency: idempotencyReducer,
    parityChecker: parityCheckerReducer,
    tenantIsolation: tenantIsolationReducer,
    security: securityReducer,
    infrastructure: infrastructureReducer,
    rms: rmsReducer,
    offline: offlineReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types for Date serialization
        ignoredActions: [
          'syncQueue/addSyncJob',
          'syncQueue/initializeSampleData',
          'bookingMonitor/initializeSampleData',
          'priceLimits/initializeSampleData',
          'queueResume/initializeSampleData',
          'idempotency/initializeSampleData',
          'parityChecker/initializeSampleData',
          'tenantIsolation/initializeSampleData',
          'security/initializeSampleData',
          'infrastructure/initializeSampleData',
          'rms/initializeSampleData',
          'offline/initializeSampleData',
        ],
        // Ignore these field paths in all actions
        ignoredActionPaths: [
          'payload.createdAt',
          'payload.updatedAt',
          'payload.lastAttemptAt',
          'payload.nextRetryAt',
          'payload.date',
          'payload.pausedAt',
          'payload.resumeAt',
          'payload.timestamp',
          'payload.checkInDate',
          'payload.checkOutDate',
        ],
        // Ignore these paths in the state
        ignoredPaths: [
          'syncQueue.jobs',
          'bookingMonitor.pmsBookings',
          'bookingMonitor.cmBookings',
          'bookingMonitor.discrepancies',
          'priceLimits.updates',
          'priceLimits.limits',
          'queueResume.pausedJobs',
          'queueResume.vendors',
          'idempotency.records',
          'parityChecker.mismatches',
          'parityChecker.checkResults',
          'tenantIsolation.accessChecks',
          'security.piiAccessLogs',
          'security.auditLogs',
          'infrastructure.backups',
          'infrastructure.pitrSnapshots',
          'infrastructure.restoreOperations',
          'infrastructure.deployments',
          'rms.guardrails',
          'rms.recommendations',
          'offline.pendingActions',
          'offline.cachedReservations',
        ],
      },
    }).concat(loggerMiddleware),
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
