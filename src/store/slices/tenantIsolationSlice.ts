/**
 * Tenant Isolation Redux Slice
 * Ensures multi-tenant security and prevents cross-contamination between hotels
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  TenantContext,
  TenantAccessCheck,
  TenantIsolationConfig,
  TenantIsolationStats,
} from '../../types/safety';

interface TenantIsolationState {
  currentContext: TenantContext | null;
  accessChecks: TenantAccessCheck[];
  config: TenantIsolationConfig;
  stats: TenantIsolationStats;
}

const initialState: TenantIsolationState = {
  currentContext: null,
  accessChecks: [],
  config: {
    enabled: true,
    strictMode: true,
    logAllAccess: false,
    allowCrossOrgAccess: false,
  },
  stats: {
    totalRequests: 0,
    authorizedRequests: 0,
    deniedRequests: 0,
    crossTenantAttempts: 0,
    lastViolation: null,
  },
};

const tenantIsolationSlice = createSlice({
  name: 'tenantIsolation',
  initialState,
  reducers: {
    // Set current tenant context (on login)
    setTenantContext: (state, action: PayloadAction<TenantContext>) => {
      state.currentContext = action.payload;
    },

    // Clear tenant context (on logout)
    clearTenantContext: (state) => {
      state.currentContext = null;
    },

    // Check tenant access for an operation
    checkTenantAccess: (
      state,
      action: PayloadAction<{
        userId: string;
        requestedHotelId: string;
        endpoint: string;
        ipAddress?: string;
      }>
    ) => {
      const { userId, requestedHotelId, endpoint, ipAddress } = action.payload;

      state.stats.totalRequests += 1;

      if (!state.currentContext) {
        // No context - deny
        const check: TenantAccessCheck = {
          id: `check_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          userId,
          requestedHotelId,
          userTenantId: 'unknown',
          accessGranted: false,
          denialReason: 'No tenant context',
          timestamp: new Date(),
          ipAddress,
          endpoint,
        };

        state.accessChecks.unshift(check);
        state.stats.deniedRequests += 1;
        state.stats.lastViolation = new Date();
        return;
      }

      const userTenantId = state.currentContext.hotelId;
      const isAuthorized = requestedHotelId === userTenantId || 
        (state.config.allowCrossOrgAccess && state.currentContext.userRole === 'admin');

      const check: TenantAccessCheck = {
        id: `check_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        userId,
        requestedHotelId,
        userTenantId,
        accessGranted: isAuthorized,
        denialReason: !isAuthorized ? 'Cross-tenant access denied' : undefined,
        timestamp: new Date(),
        ipAddress,
        endpoint,
      };

      if (state.config.logAllAccess || !isAuthorized) {
        state.accessChecks.unshift(check);
      }

      if (isAuthorized) {
        state.stats.authorizedRequests += 1;
      } else {
        state.stats.deniedRequests += 1;
        state.stats.crossTenantAttempts += 1;
        state.stats.lastViolation = new Date();
      }
    },

    // Update configuration
    updateConfig: (state, action: PayloadAction<Partial<TenantIsolationConfig>>) => {
      state.config = { ...state.config, ...action.payload };
    },

    // Clear old access checks
    clearOldAccessChecks: (state, action: PayloadAction<number>) => {
      const daysToKeep = action.payload;
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);

      state.accessChecks = state.accessChecks.filter(
        (check) => check.timestamp.getTime() > cutoffDate.getTime()
      );
    },

    // Initialize with sample data
    initializeSampleData: (state) => {
      const now = new Date();

      state.currentContext = {
        tenantId: 'tenant_bluebird',
        hotelId: 'prop-001',
        organizationId: 'org_luxury_hotels',
        userId: 'user_manager_001',
        userRole: 'manager',
      };

      state.accessChecks = [
        {
          id: 'check_1',
          userId: 'user_manager_001',
          requestedHotelId: 'prop-001',
          userTenantId: 'prop-001',
          accessGranted: true,
          timestamp: new Date(now.getTime() - 300000),
          endpoint: '/api/reservations',
        },
        {
          id: 'check_2',
          userId: 'user_manager_001',
          requestedHotelId: 'prop-002',
          userTenantId: 'prop-001',
          accessGranted: false,
          denialReason: 'Cross-tenant access denied',
          timestamp: new Date(now.getTime() - 600000),
          ipAddress: '192.168.1.100',
          endpoint: '/api/rates',
        },
        {
          id: 'check_3',
          userId: 'user_admin_001',
          requestedHotelId: 'prop-002',
          userTenantId: 'prop-001',
          accessGranted: true,
          timestamp: new Date(now.getTime() - 900000),
          endpoint: '/api/reports',
        },
      ];

      state.stats = {
        totalRequests: 1247,
        authorizedRequests: 1244,
        deniedRequests: 3,
        crossTenantAttempts: 2,
        lastViolation: new Date(now.getTime() - 600000),
      };
    },
  },
});

export const {
  setTenantContext,
  clearTenantContext,
  checkTenantAccess,
  updateConfig,
  clearOldAccessChecks,
  initializeSampleData,
} = tenantIsolationSlice.actions;

export default tenantIsolationSlice.reducer;
