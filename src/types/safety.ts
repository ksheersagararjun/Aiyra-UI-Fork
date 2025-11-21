/**
 * Safety Features Type Definitions
 * Implements types for: Sync Monitor, Booking Monitor, Rate Shopper, Timezone Handling
 */

// ============================================================================
// 1. SYNC MONITOR + RETRY QUEUE TYPES
// ============================================================================

export type SyncStatus = 'pending' | 'sent' | 'success' | 'failed' | 'retrying';

export type SyncTargetAPI = 
  | 'channel_manager_rates'
  | 'channel_manager_inventory'
  | 'channel_manager_restrictions'
  | 'ota_booking_com'
  | 'ota_expedia'
  | 'ota_airbnb';

export interface ChannelSyncJob {
  id: string;
  hotelId: string;
  payload: Record<string, any>;
  targetApi: SyncTargetAPI;
  status: SyncStatus;
  retryCount: number;
  maxRetries: number;
  lastAttemptAt: Date | null;
  nextRetryAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  errorMessage?: string;
  responseData?: Record<string, any>;
}

export interface SyncQueueStats {
  total: number;
  pending: number;
  sent: number;
  success: number;
  failed: number;
  retrying: number;
}

export interface RetryConfig {
  maxRetries: number;
  initialDelayMs: number;
  maxDelayMs: number;
  backoffMultiplier: number;
}

// ============================================================================
// 2. BOOKING MONITOR TYPES
// ============================================================================

export type BookingSource = 'pms' | 'channel_manager' | 'ota';

export type BookingDiscrepancyType = 
  | 'missing_in_pms'
  | 'missing_in_cm'
  | 'status_mismatch'
  | 'amount_mismatch'
  | 'date_mismatch';

export interface BookingRecord {
  id: string;
  bookingId: string;
  hotelId: string;
  source: BookingSource;
  guestName: string;
  checkIn: Date;
  checkOut: Date;
  roomType: string;
  roomNumber?: string;
  totalAmount: number;
  status: string;
  fetchedAt: Date;
  metadata?: Record<string, any>;
}

export interface BookingDiscrepancy {
  id: string;
  hotelId: string;
  bookingId: string;
  discrepancyType: BookingDiscrepancyType;
  pmsRecord?: BookingRecord;
  cmRecord?: BookingRecord;
  detectedAt: Date;
  resolvedAt?: Date;
  isResolved: boolean;
  notes?: string;
}

export interface BookingMonitorConfig {
  enabled: boolean;
  checkIntervalMinutes: number;
  lookbackHours: number;
  autoResolve: boolean;
  alertOnDiscrepancy: boolean;
}

export interface BookingMonitorStats {
  lastCheckAt: Date | null;
  totalBookingsChecked: number;
  discrepanciesFound: number;
  discrepanciesResolved: number;
  discrepanciesPending: number;
}

// ============================================================================
// 3. RATE SHOPPER FRESHNESS FILTER TYPES
// ============================================================================

export interface RateShopperData {
  id: string;
  hotelId: string;
  competitorHotelId: string;
  competitorName: string;
  checkInDate: Date;
  checkOutDate: Date;
  roomType: string;
  price: number;
  currency: string;
  collectedAt: Date;
  source: string;
  metadata?: Record<string, any>;
}

export interface RateShopperConfig {
  enabled: boolean;
  freshnessThresholdMinutes: number;
  competitors: CompetitorConfig[];
  alertOnStaleData: boolean;
}

export interface CompetitorConfig {
  id: string;
  name: string;
  enabled: boolean;
  priority: number;
}

export interface RateFreshnessCheck {
  rateId: string;
  isFresh: boolean;
  age: number; // in minutes
  collectedAt: Date;
  checkedAt: Date;
}

export interface RateShopperStats {
  totalRatesCollected: number;
  freshRates: number;
  staleRates: number;
  rejectedRates: number;
  averageAgeMinutes: number;
  lastUpdateAt: Date | null;
}

// ============================================================================
// 4. PROPERTY TIMEZONE HANDLING TYPES
// ============================================================================

export interface PropertyTimezone {
  hotelId: string;
  timezone: string; // IANA timezone string (e.g., "America/Los_Angeles")
  utcOffset: number; // in minutes
  displayName: string;
  updatedAt: Date;
}

export interface TimezoneConversion {
  utcTime: Date;
  localTime: Date;
  timezone: string;
  offset: number;
}

// Common timezone options for hotels
export const HOTEL_TIMEZONES = [
  { value: 'America/New_York', label: 'Eastern Time (ET)', utcOffset: -300 },
  { value: 'America/Chicago', label: 'Central Time (CT)', utcOffset: -360 },
  { value: 'America/Denver', label: 'Mountain Time (MT)', utcOffset: -420 },
  { value: 'America/Phoenix', label: 'Arizona (MST)', utcOffset: -420 },
  { value: 'America/Los_Angeles', label: 'Pacific Time (PT)', utcOffset: -480 },
  { value: 'America/Anchorage', label: 'Alaska Time (AKT)', utcOffset: -540 },
  { value: 'Pacific/Honolulu', label: 'Hawaii Time (HST)', utcOffset: -600 },
  { value: 'Europe/London', label: 'London (GMT/BST)', utcOffset: 0 },
  { value: 'Europe/Paris', label: 'Paris (CET/CEST)', utcOffset: 60 },
  { value: 'Europe/Berlin', label: 'Berlin (CET/CEST)', utcOffset: 60 },
  { value: 'Asia/Dubai', label: 'Dubai (GST)', utcOffset: 240 },
  { value: 'Asia/Singapore', label: 'Singapore (SGT)', utcOffset: 480 },
  { value: 'Asia/Tokyo', label: 'Tokyo (JST)', utcOffset: 540 },
  { value: 'Australia/Sydney', label: 'Sydney (AEDT/AEST)', utcOffset: 600 },
] as const;

// ============================================================================
// COMBINED SAFETY SYSTEM TYPES
// ============================================================================

export interface SafetySystemConfig {
  syncMonitor: {
    enabled: boolean;
    retryConfig: RetryConfig;
    workerIntervalMs: number;
  };
  bookingMonitor: BookingMonitorConfig;
  rateShopperFilter: RateShopperConfig;
  timezoneHandling: {
    enabled: boolean;
    defaultTimezone: string;
  };
}

export interface SafetySystemStats {
  syncQueue: SyncQueueStats;
  bookingMonitor: BookingMonitorStats;
  rateShopper: RateShopperStats;
  lastUpdatedAt: Date;
}

export interface SafetyAlert {
  id: string;
  type: 'sync_failed' | 'booking_discrepancy' | 'stale_rates' | 'timezone_warning' | 'price_limit_exceeded' | 'vendor_down' | 'parity_mismatch' | 'duplicate_request';
  severity: 'info' | 'warning' | 'error' | 'critical';
  title: string;
  message: string;
  metadata?: Record<string, any>;
  createdAt: Date;
  dismissedAt?: Date;
  isDismissed: boolean;
}

// ============================================================================
// 5. MIN-MAX PRICE LIMITS + UNDO TYPES
// ============================================================================

export interface PriceLimits {
  hotelId: string;
  roomType: string;
  minPricePerNight: number;
  maxPricePerNight: number;
  currency: string;
  updatedAt: Date;
  updatedBy: string;
}

export interface RateUpdate {
  id: string;
  hotelId: string;
  roomType: string;
  date: Date;
  previousPrice: number;
  newPrice: number;
  requestedPrice: number; // Original price before limits
  wasClipped: boolean;
  clipReason?: 'min_limit' | 'max_limit';
  source: 'manual' | 'rule_engine' | 'ml_logic' | 'channel_manager';
  createdAt: Date;
  createdBy: string;
  undoneAt?: Date;
  undoneBy?: string;
  isUndone: boolean;
}

export interface PriceLimitConfig {
  enabled: boolean;
  autoClip: boolean; // Auto-clip prices or reject them
  alertOnClip: boolean;
  allowUndo: boolean;
  undoWindowHours: number; // How long undo is allowed
}

export interface PriceLimitStats {
  totalUpdates: number;
  clippedToMin: number;
  clippedToMax: number;
  rejected: number;
  undone: number;
}

// ============================================================================
// 6. QUEUE-AND-RESUME MODE (VENDOR DOWN) TYPES
// ============================================================================

export type VendorStatus = 'online' | 'down' | 'degraded' | 'unknown';

export interface VendorHealth {
  vendorId: string;
  vendorName: string;
  status: VendorStatus;
  lastCheckAt: Date;
  lastSuccessAt: Date | null;
  consecutiveFailures: number;
  responseTimeMs: number | null;
  errorMessage?: string;
  nextCheckAt: Date;
}

export interface PausedJob extends ChannelSyncJob {
  pauseReason: 'vendor_down' | 'rate_limit' | 'manual';
  pausedAt: Date;
  resumeAt?: Date;
  vendorId?: string;
}

export interface QueueResumeConfig {
  enabled: boolean;
  healthCheckIntervalMs: number;
  resumeDelayMs: number; // Delay before resuming after vendor recovery
  maxPausedJobs: number;
  alertOnPause: boolean;
}

export interface QueueResumeStats {
  pausedJobs: number;
  resumedJobs: number;
  failedResumes: number;
  vendorsDown: number;
  lastHealthCheckAt: Date | null;
}

// ============================================================================
// 7. IDEMPOTENCY HANDLING TYPES
// ============================================================================

export interface IdempotencyRecord {
  key: string;
  operation: 'rate_update' | 'inventory_update' | 'booking_sync' | 'restriction_update';
  request: Record<string, any>;
  response: Record<string, any>;
  status: 'success' | 'failed';
  createdAt: Date;
  expiresAt: Date;
  firstAttemptAt: Date;
  lastAttemptAt: Date;
  attemptCount: number;
}

export interface IdempotencyConfig {
  enabled: boolean;
  ttlHours: number; // How long to keep idempotency records
  keyFormat: 'auto' | 'custom'; // Auto-generate or use custom keys
  strictMode: boolean; // Reject duplicate requests or return cached response
}

export interface IdempotencyStats {
  totalRequests: number;
  duplicatePrevented: number;
  cacheHits: number;
  cacheMisses: number;
  activeKeys: number;
  expiredKeys: number;
}

// ============================================================================
// 8. PARITY CHECKER + AUTO-FIX TYPES
// ============================================================================

export type ParityCheckType = 'rates' | 'inventory' | 'restrictions' | 'bookings';

export interface ParityMismatch {
  id: string;
  hotelId: string;
  checkType: ParityCheckType;
  date: Date;
  roomType: string;
  pmsValue: number | string | boolean;
  cmValue: number | string | boolean;
  variance: number | null;
  severity: 'low' | 'medium' | 'high';
  detectedAt: Date;
  fixedAt?: Date;
  fixedBy?: 'auto' | 'manual';
  isFixed: boolean;
  notes?: string;
}

export interface ParityCheckResult {
  id: string;
  hotelId: string;
  checkType: ParityCheckType;
  startDate: Date;
  endDate: Date;
  totalChecked: number;
  mismatchesFound: number;
  autoFixed: number;
  manualFixRequired: number;
  checkedAt: Date;
  duration: number; // in milliseconds
}

export interface ParityCheckerConfig {
  enabled: boolean;
  checkIntervalHours: number;
  checkRangeDays: number; // How many days ahead to check
  autoFix: boolean;
  autoFixThreshold: number; // Max variance for auto-fix (e.g., $5)
  alertOnMismatch: boolean;
  checkTypes: ParityCheckType[];
}

export interface ParityCheckerStats {
  totalChecks: number;
  totalMismatches: number;
  autoFixed: number;
  manualFixed: number;
  pendingFixes: number;
  lastCheckAt: Date | null;
  averageMismatchRate: number; // percentage
}

// ============================================================================
// UTILITY TYPES
// ============================================================================

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

export interface FilterOptions {
  status?: SyncStatus;
  targetApi?: SyncTargetAPI;
  dateFrom?: Date;
  dateTo?: Date;
  hotelId?: string;
}

// ============================================================================
// 9. TENANT ISOLATION TYPES
// ============================================================================

export interface TenantContext {
  tenantId: string;
  hotelId: string;
  organizationId?: string;
  userId: string;
  userRole: string;
}

export interface TenantAccessCheck {
  id: string;
  userId: string;
  requestedHotelId: string;
  userTenantId: string;
  accessGranted: boolean;
  denialReason?: string;
  timestamp: Date;
  ipAddress?: string;
  endpoint: string;
}

export interface TenantIsolationConfig {
  enabled: boolean;
  strictMode: boolean; // Reject vs log unauthorized access
  logAllAccess: boolean;
  allowCrossOrgAccess: boolean; // For admin users
}

export interface TenantIsolationStats {
  totalRequests: number;
  authorizedRequests: number;
  deniedRequests: number;
  crossTenantAttempts: number;
  lastViolation: Date | null;
}

// ============================================================================
// 10. PII ENCRYPTION + RBAC + AUDIT LOGS TYPES
// ============================================================================

export type UserRole = 'admin' | 'manager' | 'front_desk' | 'readonly' | 'housekeeping';

export interface UserPermissions {
  canViewReservations: boolean;
  canEditReservations: boolean;
  canViewRates: boolean;
  canChangeRates: boolean;
  canViewPII: boolean;
  canEditPII: boolean;
  canAccessReports: boolean;
  canManageUsers: boolean;
  canViewAuditLogs: boolean;
  canExportData: boolean;
}

export interface RoleDefinition {
  role: UserRole;
  displayName: string;
  permissions: UserPermissions;
  description: string;
}

export interface EncryptedField {
  fieldName: string;
  encryptionAlgorithm: 'AES-256' | 'PGP';
  isEncrypted: boolean;
  lastEncryptedAt: Date;
  encryptedBy: string;
}

export interface PIIDataRecord {
  id: string;
  recordType: 'guest' | 'booking' | 'payment';
  recordId: string;
  encryptedFields: string[]; // Array of field names that are encrypted
  accessLog: PIIAccessLog[];
}

export interface PIIAccessLog {
  id: string;
  userId: string;
  userRole: UserRole;
  recordType: string;
  recordId: string;
  action: 'view' | 'edit' | 'export' | 'decrypt';
  fieldsAccessed: string[];
  timestamp: Date;
  ipAddress?: string;
  justification?: string;
}

export type AuditAction =
  | 'login'
  | 'logout'
  | 'rate_update'
  | 'booking_create'
  | 'booking_modify'
  | 'booking_cancel'
  | 'guest_create'
  | 'guest_edit'
  | 'payment_process'
  | 'report_export'
  | 'user_create'
  | 'user_delete'
  | 'role_change'
  | 'pii_access';

export interface AuditLog {
  id: string;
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
  timestamp: Date;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export interface SecurityConfig {
  piiEncryptionEnabled: boolean;
  rbacEnabled: boolean;
  auditLoggingEnabled: boolean;
  auditRetentionDays: number;
  requireJustificationForPII: boolean;
  maskPIIByDefault: boolean;
}

export interface SecurityStats {
  totalAuditLogs: number;
  criticalActions: number;
  piiAccessCount: number;
  unauthorizedAttempts: number;
  activeUsers: number;
  lastAuditAt: Date | null;
}

// ============================================================================
// 11. BACKUPS + PITR + BLUE/GREEN DEPLOYMENT TYPES
// ============================================================================

export interface BackupRecord {
  id: string;
  backupType: 'full' | 'incremental' | 'differential';
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  startedAt: Date;
  completedAt?: Date;
  sizeBytes: number;
  location: string; // S3 URL or storage path
  retentionDays: number;
  expiresAt: Date;
  encryptionEnabled: boolean;
  hotelIds?: string[]; // For tenant-specific backups
  errorMessage?: string;
}

export interface PITRSnapshot {
  id: string;
  timestamp: Date;
  walPosition: string; // Write-ahead log position
  description: string;
  sizeBytes: number;
  canRestoreTo: boolean;
}

export interface RestoreOperation {
  id: string;
  backupId?: string;
  pitrTimestamp?: Date;
  status: 'pending' | 'in_progress' | 'completed' | 'failed' | 'rolled_back';
  requestedBy: string;
  requestedAt: Date;
  completedAt?: Date;
  targetEnvironment: 'production' | 'staging' | 'dev';
  affectedTables: string[];
  recordsRestored: number;
  errorMessage?: string;
}

export type DeploymentEnvironment = 'blue' | 'green';

export interface DeploymentStatus {
  id: string;
  environment: DeploymentEnvironment;
  version: string;
  isActive: boolean;
  trafficPercentage: number; // 0-100
  deployedAt: Date;
  deployedBy: string;
  healthStatus: 'healthy' | 'degraded' | 'unhealthy';
  lastHealthCheck: Date;
  errorRate: number;
  responseTimeMs: number;
}

export interface DeploymentConfig {
  autoBackupBeforeDeploy: boolean;
  canaryPercentage: number; // Gradual rollout percentage
  healthCheckIntervalMs: number;
  rollbackOnErrorThreshold: number; // Error rate percentage
  allowManualSwitch: boolean;
}

export interface InfrastructureStats {
  totalBackups: number;
  successfulBackups: number;
  failedBackups: number;
  totalStorageUsedGB: number;
  lastBackupAt: Date | null;
  pitrEnabled: boolean;
  activeEnvironment: DeploymentEnvironment;
  lastDeploymentAt: Date | null;
}

// ============================================================================
// 12. RMS GUARDRAILS + REASON STRINGS TYPES
// ============================================================================

export interface RMSGuardrails {
  hotelId: string;
  roomType: string;
  minPrice: number;
  maxPrice: number;
  maxPercentageChange: number; // Max % change from current price
  blackoutDates: Date[]; // Dates where RMS cannot change prices
  seasonalOverrides?: Record<string, { min: number; max: number }>;
  updatedAt: Date;
  updatedBy: string;
}

export interface RMSRecommendation {
  id: string;
  hotelId: string;
  roomType: string;
  date: Date;
  currentPrice: number;
  recommendedPrice: number;
  reason: string;
  factors: RMSFactor[];
  modelConfidence: number; // 0-1
  violatedGuardrail: boolean;
  blockedReason?: string;
  createdAt: Date;
  appliedAt?: Date;
  appliedBy?: string;
  wasApplied: boolean;
}

export interface RMSFactor {
  name: string;
  value: string | number | boolean;
  weight: number;
  impact: 'increase' | 'decrease' | 'neutral';
}

export interface RMSConfig {
  enabled: boolean;
  autoApply: boolean;
  confidenceThreshold: number; // Only apply if confidence >= threshold
  requireApproval: boolean;
  notifyOnViolation: boolean;
  explainabilityRequired: boolean;
}

export interface RMSStats {
  totalRecommendations: number;
  appliedRecommendations: number;
  rejectedRecommendations: number;
  guardrailViolations: number;
  averageConfidence: number;
  lastRecommendationAt: Date | null;
}

// ============================================================================
// 13. OFFLINE MODE (FRONT DESK FALLBACK) TYPES
// ============================================================================

export type OfflineActionType =
  | 'check_in'
  | 'check_out'
  | 'add_charge'
  | 'update_room_status'
  | 'create_reservation'
  | 'update_guest';

export interface OfflineAction {
  id: string;
  type: OfflineActionType;
  payload: Record<string, any>;
  timestamp: Date;
  userId: string;
  hotelId: string;
  synced: boolean;
  syncedAt?: Date;
  syncError?: string;
  retryCount: number;
}

export interface CachedReservation {
  id: string;
  guestName: string;
  roomNumber: string;
  checkInDate: Date;
  checkOutDate: Date;
  status: string;
  totalAmount: number;
  cachedAt: Date;
  expiresAt: Date;
}

export interface OfflineConfig {
  enabled: boolean;
  cacheDurationHours: number;
  maxCachedReservations: number;
  autoSync: boolean;
  syncIntervalMs: number;
  allowOfflineCheckIn: boolean;
  allowOfflineCheckOut: boolean;
}

export interface OfflineStats {
  isOnline: boolean;
  lastOnlineAt: Date | null;
  pendingActions: number;
  syncedActions: number;
  failedActions: number;
  cachedReservations: number;
  cacheHitRate: number;
}

export interface ServiceWorkerStatus {
  isRegistered: boolean;
  isActive: boolean;
  scope: string;
  updateAvailable: boolean;
  lastUpdateCheck: Date | null;
}
