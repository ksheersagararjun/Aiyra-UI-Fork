/**
 * Security Controls Redux Slice
 * Manages PII Encryption, RBAC, and Audit Logs
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  UserRole,
  RoleDefinition,
  PIIAccessLog,
  AuditLog,
  AuditAction,
  SecurityConfig,
  SecurityStats,
  UserPermissions,
} from '../../types/safety';

interface SecurityState {
  roles: RoleDefinition[];
  piiAccessLogs: PIIAccessLog[];
  auditLogs: AuditLog[];
  config: SecurityConfig;
  stats: SecurityStats;
  lastPermission?: {
    userRole: UserRole;
    permission: keyof UserPermissions;
    allowed: boolean;
  };
}

// Define role permissions
const ROLE_PERMISSIONS: Record<UserRole, UserPermissions> = {
  admin: {
    canViewReservations: true,
    canEditReservations: true,
    canViewRates: true,
    canChangeRates: true,
    canViewPII: true,
    canEditPII: true,
    canAccessReports: true,
    canManageUsers: true,
    canViewAuditLogs: true,
    canExportData: true,
  },
  manager: {
    canViewReservations: true,
    canEditReservations: true,
    canViewRates: true,
    canChangeRates: true,
    canViewPII: true,
    canEditPII: false,
    canAccessReports: true,
    canManageUsers: false,
    canViewAuditLogs: true,
    canExportData: true,
  },
  front_desk: {
    canViewReservations: true,
    canEditReservations: true,
    canViewRates: true,
    canChangeRates: false,
    canViewPII: true,
    canEditPII: false,
    canAccessReports: false,
    canManageUsers: false,
    canViewAuditLogs: false,
    canExportData: false,
  },
  housekeeping: {
    canViewReservations: true,
    canEditReservations: false,
    canViewRates: false,
    canChangeRates: false,
    canViewPII: false,
    canEditPII: false,
    canAccessReports: false,
    canManageUsers: false,
    canViewAuditLogs: false,
    canExportData: false,
  },
  readonly: {
    canViewReservations: true,
    canEditReservations: false,
    canViewRates: true,
    canChangeRates: false,
    canViewPII: false,
    canEditPII: false,
    canAccessReports: true,
    canManageUsers: false,
    canViewAuditLogs: false,
    canExportData: false,
  },
};

const initialState: SecurityState = {
  roles: [
    {
      role: 'admin',
      displayName: 'Administrator',
      permissions: ROLE_PERMISSIONS.admin,
      description: 'Full system access with all permissions',
    },
    {
      role: 'manager',
      displayName: 'Manager',
      permissions: ROLE_PERMISSIONS.manager,
      description: 'Can manage reservations, rates, and view reports',
    },
    {
      role: 'front_desk',
      displayName: 'Front Desk',
      permissions: ROLE_PERMISSIONS.front_desk,
      description: 'Can manage reservations and guest check-in/out',
    },
    {
      role: 'housekeeping',
      displayName: 'Housekeeping',
      permissions: ROLE_PERMISSIONS.housekeeping,
      description: 'Can view room assignments and update room status',
    },
    {
      role: 'readonly',
      displayName: 'Read Only',
      permissions: ROLE_PERMISSIONS.readonly,
      description: 'Can view data but cannot make changes',
    },
  ],
  piiAccessLogs: [],
  auditLogs: [],
  config: {
    piiEncryptionEnabled: true,
    rbacEnabled: true,
    auditLoggingEnabled: true,
    auditRetentionDays: 90,
    requireJustificationForPII: true,
    maskPIIByDefault: true,
  },
  stats: {
    totalAuditLogs: 0,
    criticalActions: 0,
    piiAccessCount: 0,
    unauthorizedAttempts: 0,
    activeUsers: 0,
    lastAuditAt: null,
  },
};

const securitySlice = createSlice({
  name: 'security',
  initialState,
  reducers: {
    // Log PII access
    logPIIAccess: (
      state,
      action: PayloadAction<{
        userId: string;
        userRole: UserRole;
        recordType: string;
        recordId: string;
        action: PIIAccessLog['action'];
        fieldsAccessed: string[];
        ipAddress?: string;
        justification?: string;
      }>
    ) => {
      const log: PIIAccessLog = {
        id: `pii_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        ...action.payload,
        timestamp: new Date(),
      };

      state.piiAccessLogs.unshift(log);
      state.stats.piiAccessCount += 1;
    },

    // Add audit log
    addAuditLog: (
      state,
      action: PayloadAction<{
        userId: string;
        userName: string;
        userRole: UserRole;
        hotelId: string;
        action: AuditAction;
        resourceType: string;
        resourceId: string;
        details: Record<string, unknown>;
        beforeValue?: unknown;
        afterValue?: unknown;
        ipAddress?: string;
        userAgent?: string;
        severity?: 'low' | 'medium' | 'high' | 'critical';
      }>
    ) => {
      const log: AuditLog = {
        id: `audit_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        timestamp: new Date(),
        severity: action.payload.severity || 'low',
        ...action.payload,
      };

      state.auditLogs.unshift(log);
      state.stats.totalAuditLogs += 1;
      state.stats.lastAuditAt = new Date();

      if (log.severity === 'critical' || log.severity === 'high') {
        state.stats.criticalActions += 1;
      }
    },

    // Check user permission
    checkPermission: (
      state,
      action: PayloadAction<{
        userRole: UserRole;
        permission: keyof UserPermissions;
      }>
    ) => {
      const { userRole, permission } = action.payload;
      const roleDefinition = state.roles.find((r) => r.role === userRole);

      if (!roleDefinition) {
        state.stats.unauthorizedAttempts += 1;
        state.lastPermission = { userRole, permission, allowed: false };
        return;
      }

      const hasPermission = roleDefinition.permissions[permission];

      if (!hasPermission) {
        state.stats.unauthorizedAttempts += 1;
      }

      state.lastPermission = { userRole, permission, allowed: !!hasPermission };
      return;
    },

    // Update configuration
    updateConfig: (state, action: PayloadAction<Partial<SecurityConfig>>) => {
      state.config = { ...state.config, ...action.payload };
    },

    // Clear old logs
    clearOldLogs: (state, action: PayloadAction<number>) => {
      const daysToKeep = action.payload;
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);

      state.auditLogs = state.auditLogs.filter(
        (log) => log.timestamp.getTime() > cutoffDate.getTime()
      );

      state.piiAccessLogs = state.piiAccessLogs.filter(
        (log) => log.timestamp.getTime() > cutoffDate.getTime()
      );
    },

    // Initialize with sample data
    initializeSampleData: (state) => {
      const now = new Date();

      // Sample PII access logs
      state.piiAccessLogs = [
        {
          id: 'pii_1',
          userId: 'user_front_desk_001',
          userRole: 'front_desk',
          recordType: 'guest',
          recordId: 'guest_12345',
          action: 'view',
          fieldsAccessed: ['name', 'email', 'phone'],
          timestamp: new Date(now.getTime() - 1800000),
          ipAddress: '192.168.1.50',
          justification: 'Guest check-in process',
        },
        {
          id: 'pii_2',
          userId: 'user_manager_001',
          userRole: 'manager',
          recordType: 'payment',
          recordId: 'payment_67890',
          action: 'decrypt',
          fieldsAccessed: ['card_number', 'cvv'],
          timestamp: new Date(now.getTime() - 3600000),
          ipAddress: '192.168.1.100',
          justification: 'Payment dispute investigation',
        },
      ];

      // Sample audit logs
      state.auditLogs = [
        {
          id: 'audit_1',
          userId: 'user_manager_001',
          userName: 'Sarah Manager',
          userRole: 'manager',
          hotelId: 'prop-001',
          action: 'rate_update',
          resourceType: 'rate',
          resourceId: 'rate_deluxe_2025-10-25',
          details: { roomType: 'Deluxe', date: '2025-10-25' },
          beforeValue: 250,
          afterValue: 285,
          timestamp: new Date(now.getTime() - 3600000),
          ipAddress: '192.168.1.100',
          severity: 'medium',
        },
        {
          id: 'audit_2',
          userId: 'user_front_desk_001',
          userName: 'John Receptionist',
          userRole: 'front_desk',
          hotelId: 'prop-001',
          action: 'booking_create',
          resourceType: 'reservation',
          resourceId: 'res_12345',
          details: { guestName: 'Jane Doe', roomNumber: '305' },
          timestamp: new Date(now.getTime() - 7200000),
          ipAddress: '192.168.1.50',
          severity: 'low',
        },
        {
          id: 'audit_3',
          userId: 'user_admin_001',
          userName: 'Admin User',
          userRole: 'admin',
          hotelId: 'prop-001',
          action: 'user_delete',
          resourceType: 'user',
          resourceId: 'user_old_001',
          details: { deletedUserName: 'Old User', reason: 'Employee left' },
          timestamp: new Date(now.getTime() - 86400000),
          ipAddress: '192.168.1.10',
          severity: 'critical',
        },
      ];

      state.stats = {
        totalAuditLogs: 3,
        criticalActions: 1,
        piiAccessCount: 2,
        unauthorizedAttempts: 0,
        activeUsers: 5,
        lastAuditAt: new Date(now.getTime() - 3600000),
      };
    },
  },
});

export const {
  logPIIAccess,
  addAuditLog,
  checkPermission,
  updateConfig,
  clearOldLogs,
  initializeSampleData,
} = securitySlice.actions;

export default securitySlice.reducer;

// Helper function to get role permissions
export const getRolePermissions = (role: UserRole): UserPermissions => {
  return ROLE_PERMISSIONS[role];
};
