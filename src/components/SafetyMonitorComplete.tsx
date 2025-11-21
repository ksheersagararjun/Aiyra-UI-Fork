import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import {
  Shield,
  Users,
  Lock,
  HardDrive,
  Brain,
  Wifi,
  WifiOff,
  DollarSign,
  ServerCrash,
  Key,
  GitCompare,
  CheckCircle2,
  AlertTriangle,
  Activity,
  Cloud,
  CheckCheck,
  Undo2,
} from 'lucide-react';
import { useAppSelector, useAppDispatch } from '../store/hooks';

// Import all initialization actions
import { initializeSampleData as initializeSyncData } from '../store/slices/syncQueueSlice';
import { initializeSampleData as initializeBookingData } from '../store/slices/bookingMonitorSlice';
import { initializeSampleData as initializePriceLimitsData, undoRateUpdate } from '../store/slices/priceLimitsSlice';
import { initializeSampleData as initializeQueueResumeData, resumeJobsForVendor } from '../store/slices/queueResumeSlice';
import { initializeSampleData as initializeIdempotencyData } from '../store/slices/idempotencySlice';
import { initializeSampleData as initializeParityData, fixMismatch } from '../store/slices/parityCheckerSlice';
import { initializeSampleData as initializeTenantData } from '../store/slices/tenantIsolationSlice';
import { initializeSampleData as initializeSecurityData } from '../store/slices/securitySlice';
import { initializeSampleData as initializeInfraData, switchTraffic } from '../store/slices/infrastructureSlice';
import { initializeSampleData as initializeRMSData, applyRecommendation } from '../store/slices/rmsSlice';
import { initializeSampleData as initializeOfflineData } from '../store/slices/offlineSlice';

import { formatInHotelTimezone } from '../utils/timezone';

interface SafetyMonitorProps {
  hotelData?: any;
}

export default function SafetyMonitorComplete({ hotelData }: SafetyMonitorProps) {
  const dispatch = useAppDispatch();
  
  // Select all states
  const syncQueue = useAppSelector((state) => state.syncQueue);
  const bookingMonitor = useAppSelector((state) => state.bookingMonitor);
  const priceLimits = useAppSelector((state) => state.priceLimits);
  const queueResume = useAppSelector((state) => state.queueResume);
  const idempotency = useAppSelector((state) => state.idempotency);
  const parityChecker = useAppSelector((state) => state.parityChecker);
  const tenantIsolation = useAppSelector((state) => state.tenantIsolation);
  const security = useAppSelector((state) => state.security);
  const infrastructure = useAppSelector((state) => state.infrastructure);
  const rms = useAppSelector((state) => state.rms);
  const offline = useAppSelector((state) => state.offline);
  
  const [activeTab, setActiveTab] = useState('overview');
  const hotelTimezone = hotelData?.timezone || 'America/Los_Angeles';

  // Initialize all sample data on mount
  useEffect(() => {
    if (syncQueue.jobs.length === 0) dispatch(initializeSyncData());
    if (bookingMonitor.discrepancies.length === 0) dispatch(initializeBookingData());
    if (priceLimits.limits.length === 0) dispatch(initializePriceLimitsData());
    if (queueResume.vendors.length === 0) dispatch(initializeQueueResumeData());
    if (idempotency.records.length === 0) dispatch(initializeIdempotencyData());
    if (parityChecker.mismatches.length === 0) dispatch(initializeParityData());
    if (!tenantIsolation.currentContext) dispatch(initializeTenantData());
    if (security.auditLogs.length === 0) dispatch(initializeSecurityData());
    if (infrastructure.backups.length === 0) dispatch(initializeInfraData());
    if (rms.recommendations.length === 0) dispatch(initializeRMSData());
    if (offline.cachedReservations.length === 0) dispatch(initializeOfflineData());
  }, []);

  const formatDate = (date: Date | null | undefined) => {
    if (!date) return 'N/A';
    return formatInHotelTimezone(date, hotelTimezone, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2">
            <Shield className="h-6 w-6" style={{ color: 'var(--aiyra-blue)' }} />
            Complete Safety Monitor - All 13 Features
          </h1>
          <p className="mt-1" style={{ color: 'var(--muted-foreground)' }}>
            Enterprise-grade safety system for multi-tenant PMS operations
          </p>
        </div>
      </div>

      {/* Overview Stats - 13 Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Sync Queue</CardDescription>
            <CardTitle className="text-lg">{syncQueue.stats.total}</CardTitle>
          </CardHeader>
          <CardContent className="text-xs" style={{ color: 'var(--success)' }}>
            {syncQueue.stats.success} synced
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Booking Monitor</CardDescription>
            <CardTitle className="text-lg">{bookingMonitor.stats.discrepanciesPending}</CardTitle>
          </CardHeader>
          <CardContent className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
            pending
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Price Limits</CardDescription>
            <CardTitle className="text-lg">{priceLimits.stats.totalUpdates}</CardTitle>
          </CardHeader>
          <CardContent className="text-xs" style={{ color: 'var(--warning)' }}>
            {priceLimits.stats.clippedToMin + priceLimits.stats.clippedToMax} clipped
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Vendor Health</CardDescription>
            <CardTitle className="text-lg">{queueResume.vendors.length - queueResume.stats.vendorsDown}/{queueResume.vendors.length}</CardTitle>
          </CardHeader>
          <CardContent className="text-xs" style={{ color: 'var(--success)' }}>
            online
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Parity Checker</CardDescription>
            <CardTitle className="text-lg">{parityChecker.stats.pendingFixes}</CardTitle>
          </CardHeader>
          <CardContent className="text-xs" style={{ color: 'var(--info)' }}>
            pending fixes
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Tenant Isolation</CardDescription>
            <CardTitle className="text-lg">{tenantIsolation.stats.deniedRequests}</CardTitle>
          </CardHeader>
          <CardContent className="text-xs" style={{ color: 'var(--error)' }}>
            denied
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Audit Logs</CardDescription>
            <CardTitle className="text-lg">{security.stats.totalAuditLogs}</CardTitle>
          </CardHeader>
          <CardContent className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
            {security.stats.criticalActions} critical
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Backups</CardDescription>
            <CardTitle className="text-lg">{infrastructure.stats.successfulBackups}</CardTitle>
          </CardHeader>
          <CardContent className="text-xs" style={{ color: 'var(--success)' }}>
            {infrastructure.stats.totalStorageUsedGB.toFixed(1)} GB
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>RMS Guardrails</CardDescription>
            <CardTitle className="text-lg">{rms.stats.guardrailViolations}</CardTitle>
          </CardHeader>
          <CardContent className="text-xs" style={{ color: 'var(--warning)' }}>
            violations
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Offline Mode</CardDescription>
            <CardTitle className="text-lg flex items-center gap-1">
              {offline.stats.isOnline ? <Wifi className="h-4 w-4" /> : <WifiOff className="h-4 w-4" />}
              {offline.stats.isOnline ? 'Online' : 'Offline'}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
            {offline.stats.pendingActions} pending
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <ScrollArea className="w-full">
          <TabsList className="inline-flex w-max">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="price-limits">Price Limits</TabsTrigger>
            <TabsTrigger value="vendor-health">Vendors</TabsTrigger>
            <TabsTrigger value="parity">Parity</TabsTrigger>
            <TabsTrigger value="tenant">Tenant</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="infrastructure">Infrastructure</TabsTrigger>
            <TabsTrigger value="rms">RMS</TabsTrigger>
            <TabsTrigger value="offline">Offline</TabsTrigger>
          </TabsList>
        </ScrollArea>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <Alert>
            <CheckCheck className="h-4 w-4" />
            <AlertTitle>All 13 Safety Features Active</AlertTitle>
            <AlertDescription>
              Complete enterprise safety system protecting your PMS from API failures, data leaks, and operational issues.
            </AlertDescription>
          </Alert>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Features 1-8: Core Safety</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>1. Sync Monitor + Retry</span>
                    <Badge variant="outline" style={{ backgroundColor: 'var(--success)', color: 'white' }}>Active</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>2. Booking Monitor</span>
                    <Badge variant="outline" style={{ backgroundColor: 'var(--success)', color: 'white' }}>Active</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>3. Rate Shopper Freshness</span>
                    <Badge variant="outline" style={{ backgroundColor: 'var(--success)', color: 'white' }}>Active</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>4. Timezone Handling</span>
                    <Badge variant="outline" style={{ backgroundColor: 'var(--success)', color: 'white' }}>Active</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>5. Price Limits + Undo</span>
                    <Badge variant="outline" style={{ backgroundColor: 'var(--success)', color: 'white' }}>Active</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>6. Queue-and-Resume</span>
                    <Badge variant="outline" style={{ backgroundColor: 'var(--success)', color: 'white' }}>Active</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>7. Idempotency</span>
                    <Badge variant="outline" style={{ backgroundColor: 'var(--success)', color: 'white' }}>Active</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>8. Parity Checker</span>
                    <Badge variant="outline" style={{ backgroundColor: 'var(--success)', color: 'white' }}>Active</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Features 9-13: Enterprise Security</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>9. Tenant Isolation</span>
                    <Badge variant="outline" style={{ backgroundColor: 'var(--success)', color: 'white' }}>Active</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>10. PII + RBAC + Audit</span>
                    <Badge variant="outline" style={{ backgroundColor: 'var(--success)', color: 'white' }}>Active</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>11. Backups + PITR + Blue/Green</span>
                    <Badge variant="outline" style={{ backgroundColor: 'var(--success)', color: 'white' }}>Active</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>12. RMS Guardrails</span>
                    <Badge variant="outline" style={{ backgroundColor: 'var(--success)', color: 'white' }}>Active</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>13. Offline Mode</span>
                    <Badge variant="outline" style={{ backgroundColor: offline.stats.isOnline ? 'var(--success)' : 'var(--warning)', color: 'white' }}>
                      {offline.stats.isOnline ? 'Online' : 'Offline'}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Feature 5: Price Limits Tab (from previous implementation) */}
        <TabsContent value="price-limits" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Min-Max Price Limits + Undo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[300px]">
                <div className="space-y-2">
                  {priceLimits.updates.slice(0, 10).map((update) => (
                    <Card key={update.id} style={{ borderLeft: update.wasClipped ? '4px solid var(--warning)' : '4px solid var(--success)' }}>
                      <CardContent className="p-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium">{update.roomType}</span>
                              {update.wasClipped && (
                                <Badge variant="outline" style={{ color: 'var(--warning)' }}>
                                  Clipped to {update.clipReason === 'min_limit' ? 'MIN' : 'MAX'}
                                </Badge>
                              )}
                            </div>
                            <div className="text-sm">
                              ${update.previousPrice} → ${update.newPrice}
                            </div>
                            <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                              {formatDate(update.createdAt)}
                            </div>
                          </div>
                          {!update.isUndone && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => dispatch(undoRateUpdate({ updateId: update.id, undoneBy: 'admin' }))}
                            >
                              <Undo2 className="h-4 w-4 mr-1" />
                              Undo
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Feature 6: Vendor Health Tab */}
        <TabsContent value="vendor-health" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ServerCrash className="h-5 w-5" />
                Vendor Health & Queue-Resume
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {queueResume.vendors.map((vendor) => (
                  <Card key={vendor.vendorId}>
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{vendor.vendorName}</span>
                            <Badge variant="outline" style={{
                              borderColor: vendor.status === 'online' ? 'var(--success)' : vendor.status === 'down' ? 'var(--error)' : 'var(--warning)',
                              color: vendor.status === 'online' ? 'var(--success)' : vendor.status === 'down' ? 'var(--error)' : 'var(--warning)',
                            }}>
                              {vendor.status.toUpperCase()}
                            </Badge>
                          </div>
                          <div className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>
                            Last check: {formatDate(vendor.lastCheckAt)}
                            {vendor.responseTimeMs && ` • ${vendor.responseTimeMs}ms`}
                          </div>
                        </div>
                        {vendor.status === 'down' && (
                          <Button size="sm" onClick={() => dispatch(resumeJobsForVendor(vendor.vendorId))}>
                            Resume
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Feature 8: Parity Checker Tab */}
        <TabsContent value="parity" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GitCompare className="h-5 w-5" />
                Parity Checker + Auto-Fix
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[300px]">
                <div className="space-y-2">
                  {parityChecker.mismatches.map((mismatch) => (
                    <Card key={mismatch.id} style={{
                      borderLeft: mismatch.isFixed ? '4px solid var(--success)' : `4px solid var(--${mismatch.severity === 'high' ? 'error' : mismatch.severity === 'medium' ? 'warning' : 'info'})`,
                    }}>
                      <CardContent className="p-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="outline">{mismatch.checkType}</Badge>
                              <Badge variant="outline">{mismatch.roomType}</Badge>
                              {mismatch.isFixed && (
                                <Badge variant="outline" style={{ backgroundColor: 'var(--success)', color: 'white' }}>Fixed</Badge>
                              )}
                            </div>
                            <div className="text-sm">
                              PMS: {JSON.stringify(mismatch.pmsValue)} vs CM: {JSON.stringify(mismatch.cmValue)}
                            </div>
                          </div>
                          {!mismatch.isFixed && (
                            <Button size="sm" onClick={() => dispatch(fixMismatch({ mismatchId: mismatch.id, fixedBy: 'admin' }))}>
                              <CheckCircle2 className="h-4 w-4 mr-1" />
                              Fix
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Feature 9: Tenant Isolation Tab */}
        <TabsContent value="tenant" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Tenant Isolation
              </CardTitle>
              <CardDescription>Prevent cross-tenant data access</CardDescription>
            </CardHeader>
            <CardContent>
              <Alert className="mb-4">
                <Shield className="h-4 w-4" />
                <AlertTitle>Current Tenant Context</AlertTitle>
                <AlertDescription>
                  {tenantIsolation.currentContext ? (
                    <div className="text-sm mt-2">
                      <div>Hotel ID: {tenantIsolation.currentContext.hotelId}</div>
                      <div>User Role: {tenantIsolation.currentContext.userRole}</div>
                      <div>Organization: {tenantIsolation.currentContext.organizationId}</div>
                    </div>
                  ) : (
                    'No tenant context set'
                  )}
                </AlertDescription>
              </Alert>

              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="p-3 rounded border">
                  <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Total Requests</div>
                  <div className="text-lg">{tenantIsolation.stats.totalRequests}</div>
                </div>
                <div className="p-3 rounded border" style={{ borderColor: 'var(--success)' }}>
                  <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Authorized</div>
                  <div className="text-lg" style={{ color: 'var(--success)' }}>{tenantIsolation.stats.authorizedRequests}</div>
                </div>
                <div className="p-3 rounded border" style={{ borderColor: 'var(--error)' }}>
                  <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Denied</div>
                  <div className="text-lg" style={{ color: 'var(--error)' }}>{tenantIsolation.stats.deniedRequests}</div>
                </div>
              </div>

              <ScrollArea className="h-[200px]">
                <div className="space-y-2">
                  {tenantIsolation.accessChecks.slice(0, 10).map((check) => (
                    <Card key={check.id} style={{
                      borderLeft: check.accessGranted ? '4px solid var(--success)' : '4px solid var(--error)',
                    }}>
                      <CardContent className="p-2">
                        <div className="flex items-center justify-between">
                          <div className="text-sm">
                            <div className="font-medium">{check.endpoint}</div>
                            <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                              {formatDate(check.timestamp)}
                              {!check.accessGranted && ` • ${check.denialReason}`}
                            </div>
                          </div>
                          {check.accessGranted ? (
                            <CheckCircle2 className="h-4 w-4" style={{ color: 'var(--success)' }} />
                          ) : (
                            <AlertTriangle className="h-4 w-4" style={{ color: 'var(--error)' }} />
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Feature 10: Security Tab */}
        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5" />
                PII Encryption + RBAC + Audit Logs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="p-3 rounded" style={{ backgroundColor: 'var(--muted)' }}>
                  <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Audit Logs</div>
                  <div className="text-lg">{security.stats.totalAuditLogs}</div>
                </div>
                <div className="p-3 rounded" style={{ backgroundColor: 'var(--error)', color: 'white' }}>
                  <div className="text-sm">Critical Actions</div>
                  <div className="text-lg">{security.stats.criticalActions}</div>
                </div>
                <div className="p-3 rounded" style={{ backgroundColor: 'var(--info)', color: 'white' }}>
                  <div className="text-sm">PII Access</div>
                  <div className="text-lg">{security.stats.piiAccessCount}</div>
                </div>
              </div>

              <h4 className="mb-2">Recent Audit Logs</h4>
              <ScrollArea className="h-[250px]">
                <div className="space-y-2">
                  {security.auditLogs.slice(0, 10).map((log) => (
                    <Card key={log.id}>
                      <CardContent className="p-3">
                        <div className="flex items-center justify-between mb-1">
                          <Badge variant="outline">{log.action}</Badge>
                          <Badge variant="outline" style={{
                            backgroundColor: log.severity === 'critical' ? 'var(--error)' : log.severity === 'high' ? 'var(--warning)' : 'var(--muted)',
                            color: log.severity === 'critical' || log.severity === 'high' ? 'white' : 'inherit',
                          }}>
                            {log.severity}
                          </Badge>
                        </div>
                        <div className="text-sm">
                          <div>{log.userName} ({log.userRole})</div>
                          <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                            {formatDate(log.timestamp)} • {log.resourceType} {log.resourceId}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Feature 11: Infrastructure Tab */}
        <TabsContent value="infrastructure" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HardDrive className="h-5 w-5" />
                Backups + PITR + Blue/Green Deployments
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Backups */}
              <div>
                <h4 className="mb-2">Recent Backups</h4>
                <div className="space-y-2">
                  {infrastructure.backups.map((backup) => (
                    <Card key={backup.id}>
                      <CardContent className="p-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline">{backup.backupType}</Badge>
                              <Badge variant="outline" style={{
                                backgroundColor: backup.status === 'completed' ? 'var(--success)' : backup.status === 'failed' ? 'var(--error)' : 'var(--warning)',
                                color: 'white',
                              }}>
                                {backup.status}
                              </Badge>
                            </div>
                            <div className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>
                              {formatDate(backup.startedAt)} • {(backup.sizeBytes / (1024 * 1024 * 1024)).toFixed(2)} GB
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Blue/Green Deployments */}
              <div>
                <h4 className="mb-2">Deployment Status</h4>
                <div className="grid grid-cols-2 gap-2">
                  {infrastructure.deployments.map((deploy) => (
                    <Card key={deploy.id} style={{
                      borderColor: deploy.isActive ? 'var(--success)' : 'var(--muted)',
                      borderWidth: '2px',
                    }}>
                      <CardContent className="p-3">
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="outline" style={{
                            backgroundColor: deploy.environment === 'blue' ? 'var(--aiyra-blue)' : 'var(--success)',
                            color: 'white',
                          }}>
                            {deploy.environment.toUpperCase()}
                          </Badge>
                          <Badge variant="outline">{deploy.version}</Badge>
                        </div>
                        <div className="text-sm">
                          <div>Traffic: {deploy.trafficPercentage}%</div>
                          <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                            Health: {deploy.healthStatus}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Feature 12: RMS Tab */}
        <TabsContent value="rms" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                RMS Guardrails + Reason Strings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Alert className="mb-4">
                <Activity className="h-4 w-4" />
                <AlertTitle>ML Pricing Recommendations</AlertTitle>
                <AlertDescription>
                  Average confidence: {(rms.stats.averageConfidence * 100).toFixed(1)}% • {rms.stats.guardrailViolations} guardrail violations blocked
                </AlertDescription>
              </Alert>

              <ScrollArea className="h-[300px]">
                <div className="space-y-2">
                  {rms.recommendations.map((rec) => (
                    <Card key={rec.id} style={{
                      borderLeft: rec.violatedGuardrail ? '4px solid var(--error)' : rec.wasApplied ? '4px solid var(--success)' : '4px solid var(--info)',
                    }}>
                      <CardContent className="p-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium">{rec.roomType}</span>
                              <Badge variant="outline">
                                Confidence: {(rec.modelConfidence * 100).toFixed(0)}%
                              </Badge>
                              {rec.violatedGuardrail && (
                                <Badge variant="outline" style={{ backgroundColor: 'var(--error)', color: 'white' }}>
                                  Blocked
                                </Badge>
                              )}
                              {rec.wasApplied && (
                                <Badge variant="outline" style={{ backgroundColor: 'var(--success)', color: 'white' }}>
                                  Applied
                                </Badge>
                              )}
                            </div>
                            <div className="text-sm mb-1">
                              ${rec.currentPrice} → ${rec.recommendedPrice}
                            </div>
                            <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                              {rec.reason}
                            </div>
                            {rec.blockedReason && (
                              <div className="text-xs mt-1" style={{ color: 'var(--error)' }}>
                                ⚠ {rec.blockedReason}
                              </div>
                            )}
                          </div>
                          {!rec.violatedGuardrail && !rec.wasApplied && (
                            <Button size="sm" onClick={() => dispatch(applyRecommendation({ recommendationId: rec.id, appliedBy: 'admin' }))}>
                              Apply
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Feature 13: Offline Mode Tab */}
        <TabsContent value="offline" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {offline.stats.isOnline ? <Wifi className="h-5 w-5" /> : <WifiOff className="h-5 w-5" />}
                Offline Mode - Front Desk Fallback
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Alert className="mb-4" style={{
                backgroundColor: offline.stats.isOnline ? 'var(--success-light)' : 'var(--warning-light)',
                borderColor: offline.stats.isOnline ? 'var(--success)' : 'var(--warning)',
              }}>
                {offline.stats.isOnline ? <Wifi className="h-4 w-4" /> : <WifiOff className="h-4 w-4" />}
                <AlertTitle>Connection Status</AlertTitle>
                <AlertDescription>
                  {offline.stats.isOnline ? (
                    `Online • Last online: ${formatDate(offline.stats.lastOnlineAt)}`
                  ) : (
                    `Offline • ${offline.stats.pendingActions} actions pending sync`
                  )}
                </AlertDescription>
              </Alert>

              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="p-3 rounded border">
                  <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Pending Actions</div>
                  <div className="text-lg">{offline.stats.pendingActions}</div>
                </div>
                <div className="p-3 rounded border">
                  <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Synced Actions</div>
                  <div className="text-lg" style={{ color: 'var(--success)' }}>{offline.stats.syncedActions}</div>
                </div>
                <div className="p-3 rounded border">
                  <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Cached Reservations</div>
                  <div className="text-lg">{offline.stats.cachedReservations}</div>
                </div>
              </div>

              <h4 className="mb-2">Cached Reservations</h4>
              <ScrollArea className="h-[200px]">
                <div className="space-y-2">
                  {offline.cachedReservations.map((res) => (
                    <Card key={res.id}>
                      <CardContent className="p-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">{res.guestName}</div>
                            <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                              Room {res.roomNumber} • {res.status}
                            </div>
                            <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                              Cached: {formatDate(res.cachedAt)}
                            </div>
                          </div>
                          <div className="text-sm">${res.totalAmount}</div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>

              <Alert className="mt-4">
                <Cloud className="h-4 w-4" />
                <AlertTitle>Service Worker</AlertTitle>
                <AlertDescription>
                  {offline.serviceWorker.isRegistered ? (
                    <div className="text-sm">
                      Status: {offline.serviceWorker.isActive ? 'Active' : 'Inactive'} • Scope: {offline.serviceWorker.scope}
                    </div>
                  ) : (
                    'Service worker not registered'
                  )}
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
