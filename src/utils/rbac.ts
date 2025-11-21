import type { Permission } from '@/types/utils';
import type { UserRole } from '@/types/auth';

// Basic role to permissions mapping
const ROLE_PERMISSIONS: Record<UserRole | 'super_admin' | 'auditor', Permission[]> = {
  admin: [
    'dashboard.view',
    'frontdesk.view',
    'reservations.view',
    'reservations.create',
    'reservations.update',
    'reservations.cancel',
    'rates.view',
    'rates.update',
    'housekeeping.view',
    'maintenance.view',
    'reports.view',
    'reports.export',
    'admin.view',
    'admin.users',
    'admin.settings',
    'admin.integrations',
  ],
  super_admin: [
    'dashboard.view',
    'frontdesk.view',
    'frontdesk.checkin',
    'frontdesk.checkout',
    'reservations.view',
    'reservations.create',
    'reservations.update',
    'reservations.cancel',
    'rates.view',
    'rates.update',
    'housekeeping.view',
    'housekeeping.assign',
    'housekeeping.complete',
    'maintenance.view',
    'maintenance.create',
    'maintenance.resolve',
    'reports.view',
    'reports.export',
    'admin.view',
    'admin.users',
    'admin.settings',
    'admin.integrations',
  ],
  manager: [
    'dashboard.view',
    'frontdesk.view',
    'frontdesk.checkin',
    'frontdesk.checkout',
    'reservations.view',
    'reservations.create',
    'reservations.update',
    'rates.view',
    'rates.update',
    'housekeeping.view',
    'maintenance.view',
    'reports.view',
    'reports.export',
  ],
  receptionist: [
    'dashboard.view',
    'frontdesk.view',
    'frontdesk.checkin',
    'frontdesk.checkout',
    'reservations.view',
    'reservations.create',
  ],
  housekeeping: [
    'housekeeping.view',
    'housekeeping.complete',
  ],
  maintenance: [
    'maintenance.view',
    'maintenance.resolve',
  ],
  auditor: [
    'reports.view',
    'reports.export',
  ],
};

export function roleHasPermission(role: UserRole | 'super_admin' | 'auditor', permission: Permission): boolean {
  const list = ROLE_PERMISSIONS[role] || [];
  return list.includes(permission);
}

export function roleHasAnyPermission(role: UserRole | 'super_admin' | 'auditor', permissions: Permission[]): boolean {
  const list = ROLE_PERMISSIONS[role] || [];
  return permissions.some((p) => list.includes(p));
}

export function roleHasAllPermissions(role: UserRole | 'super_admin' | 'auditor', permissions: Permission[]): boolean {
  const list = ROLE_PERMISSIONS[role] || [];
  return permissions.every((p) => list.includes(p));
}

export function isRoleAllowed(userRole: UserRole | 'super_admin' | 'auditor', allowed: UserRole | UserRole[]): boolean {
  if (Array.isArray(allowed)) {
    return allowed.includes(userRole as UserRole);
  }
  return userRole === allowed;
}
