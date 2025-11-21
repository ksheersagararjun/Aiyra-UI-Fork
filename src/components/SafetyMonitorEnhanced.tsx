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
  RefreshCw,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Activity,
  Database,
  Calendar,
  Globe,
  TrendingUp,
  DollarSign,
  Undo2,
  ServerCrash,
  Key,
  GitCompare,
  Settings,
  Trash2,
  RotateCcw,
  Zap,
  CheckCheck,
} from 'lucide-react';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import {
  clearSuccessfulJobs,
  retryAllFailed,
  initializeSampleData as initializeSyncData,
} from '../store/slices/syncQueueSlice';
import {
  resolveDiscrepancy,
  clearResolvedDiscrepancies,
  initializeSampleData as initializeBookingData,
} from '../store/slices/bookingMonitorSlice';
import {
  undoRateUpdate,
  initializeSampleData as initializePriceLimitsData,
} from '../store/slices/priceLimitsSlice';
import {
  resumeJobsForVendor,
  resumeAllJobs,
  initializeSampleData as initializeQueueResumeData,
} from '../store/slices/queueResumeSlice';
import {
  initializeSampleData as initializeIdempotencyData,
} from '../store/slices/idempotencySlice';
import {
  fixMismatch,
  clearFixedMismatches,
  initializeSampleData as initializeParityData,
} from '../store/slices/parityCheckerSlice';
import { formatRetryDelay } from '../utils/retry';
import { formatInHotelTimezone } from '../utils/timezone';

interface SafetyMonitorProps {
  hotelData?: any;
}

export default function SafetyMonitorEnhanced({ hotelData }: SafetyMonitorProps) {
  const dispatch = useAppDispatch();
  
  const syncQueue = useAppSelector((state) => state.syncQueue);
  const bookingMonitor = useAppSelector((state) => state.bookingMonitor);
  const priceLimits = useAppSelector((state) => state.priceLimits);
  const queueResume = useAppSelector((state) => state.queueResume);
  const idempotency = useAppSelector((state) => state.idempotency);
  const parityChecker = useAppSelector((state) => state.parityChecker);
  
  const [activeTab, setActiveTab] = useState('overview');
  const hotelTimezone = hotelData?.timezone || 'America/Los_Angeles';

  // Initialize sample data on mount
  useEffect(() => {
    if (syncQueue.jobs.length === 0) dispatch(initializeSyncData());
    if (bookingMonitor.discrepancies.length === 0) dispatch(initializeBookingData());
    if (priceLimits.limits.length === 0) dispatch(initializePriceLimitsData());
    if (queueResume.vendors.length === 0) dispatch(initializeQueueResumeData());
    if (idempotency.records.length === 0) dispatch(initializeIdempotencyData());
    if (parityChecker.mismatches.length === 0) dispatch(initializeParityData());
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
      case 'online':
        return 'var(--success)';
      case 'failed':
      case 'down':
        return 'var(--error)';
      case 'retrying':
      case 'degraded':
        return 'var(--warning)';
      case 'pending':
        return 'var(--info)';
      default:
        return 'var(--muted)';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2">
            <Shield className="h-6 w-6" style={{ color: 'var(--aiyra-blue)' }} />
            Safety Monitor - All Features
          </h1>
          <p className="mt-1" style={{ color: 'var(--muted-foreground)' }}>
            Comprehensive safety system for Channel Manager integration (Features 1-8)
          </p>
        </div>
      </div>

      {/* Overview Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Sync Queue</CardDescription>
            <CardTitle className="flex items-center justify-between">
              <span>{syncQueue.stats.total}</span>
              <Database className="h-5 w-5" style={{ color: 'var(--aiyra-blue)' }} />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs">
              <span style={{ color: 'var(--success)' }}>{syncQueue.stats.success} Success</span>
              {' • '}
              <span style={{ color: 'var(--error)' }}>{syncQueue.stats.failed} Failed</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Booking Monitor</CardDescription>
            <CardTitle className="flex items-center justify-between">
              <span>{bookingMonitor.stats.discrepanciesPending}</span>
              <AlertTriangle className="h-5 w-5" style={{ color: 'var(--warning)' }} />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
              {bookingMonitor.stats.discrepanciesResolved} resolved
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Price Limits</CardDescription>
            <CardTitle className="flex items-center justify-between">
              <span>{priceLimits.stats.clippedToMin + priceLimits.stats.clippedToMax}</span>
              <DollarSign className="h-5 w-5" style={{ color: 'var(--gold-primary)' }} />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
              {priceLimits.stats.totalUpdates} total updates
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Vendor Health</CardDescription>
            <CardTitle className="flex items-center justify-between">
              <span>{queueResume.stats.vendorsDown}</span>
              <ServerCrash className="h-5 w-5" style={{ color: 'var(--error)' }} />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
              {queueResume.stats.pausedJobs} jobs paused
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Idempotency</CardDescription>
            <CardTitle className="flex items-center justify-between">
              <span>{idempotency.stats.duplicatePrevented}</span>
              <Key className="h-5 w-5" style={{ color: 'var(--info)' }} />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
              {idempotency.stats.activeKeys} active keys
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Parity Checker</CardDescription>
            <CardTitle className="flex items-center justify-between">
              <span>{parityChecker.stats.pendingFixes}</span>
              <GitCompare className="h-5 w-5" style={{ color: 'var(--warning)' }} />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
              {parityChecker.stats.autoFixed} auto-fixed
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Rate Shopper</CardDescription>
            <CardTitle className="flex items-center justify-between">
              <span>Active</span>
              <TrendingUp className="h-5 w-5" style={{ color: 'var(--gold-primary)' }} />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs" style={{ color: 'var(--success)' }}>
              15 min freshness
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Timezone</CardDescription>
            <CardTitle className="flex items-center justify-between">
              <span className="text-sm">PST</span>
              <Globe className="h-5 w-5" style={{ color: 'var(--info)' }} />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
              {hotelTimezone.split('/')[1]}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sync-queue">Sync Queue</TabsTrigger>
          <TabsTrigger value="booking-monitor">Bookings</TabsTrigger>
          <TabsTrigger value="rate-shopper">Rates</TabsTrigger>
          <TabsTrigger value="timezone">Timezone</TabsTrigger>
          <TabsTrigger value="price-limits">Price Limits</TabsTrigger>
          <TabsTrigger value="vendor-health">Vendors</TabsTrigger>
          <TabsTrigger value="parity">Parity</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCheck className="h-5 w-5" />
                  Feature Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {[
                    { name: 'Sync Monitor + Retry', status: 'Active', icon: Database },
                    { name: 'Booking Monitor', status: 'Active', icon: AlertTriangle },
                    { name: 'Rate Shopper Filter', status: 'Active', icon: TrendingUp },
                    { name: 'Timezone Handling', status: 'Active', icon: Globe },
                    { name: 'Price Limits + Undo', status: 'Active', icon: DollarSign },
                    { name: 'Queue-and-Resume', status: 'Active', icon: ServerCrash },
                    { name: 'Idempotency', status: 'Active', icon: Key },
                    { name: 'Parity Checker', status: 'Active', icon: GitCompare },
                  ].map((feature) => (
                    <div key={feature.name} className="flex items-center justify-between p-2 rounded" style={{ backgroundColor: 'var(--muted)' }}>
                      <div className="flex items-center gap-2">
                        <feature.icon className="h-4 w-4" />
                        <span className="text-sm">{feature.name}</span>
                      </div>
                      <Badge variant="outline" style={{ backgroundColor: 'var(--success)', color: 'white' }}>
                        {feature.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  System Health
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Sync Success Rate</span>
                      <span>{syncQueue.stats.total > 0 ? Math.round((syncQueue.stats.success / syncQueue.stats.total) * 100) : 0}%</span>
                    </div>
                    <Progress value={syncQueue.stats.total > 0 ? (syncQueue.stats.success / syncQueue.stats.total) * 100 : 0} />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Parity Match Rate</span>
                      <span>{(100 - parityChecker.stats.averageMismatchRate).toFixed(1)}%</span>
                    </div>
                    <Progress value={100 - parityChecker.stats.averageMismatchRate} />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Vendor Availability</span>
                      <span>{queueResume.vendors.length > 0 ? Math.round(((queueResume.vendors.length - queueResume.stats.vendorsDown) / queueResume.vendors.length) * 100) : 100}%</span>
                    </div>
                    <Progress value={queueResume.vendors.length > 0 ? ((queueResume.vendors.length - queueResume.stats.vendorsDown) / queueResume.vendors.length) * 100 : 100} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Feature 5: Price Limits + Undo Tab */}
        <TabsContent value="price-limits" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    Price Limits + Undo
                  </CardTitle>
                  <CardDescription>
                    Min-max price enforcement with undo capability for rate updates
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Price Limits Table */}
                <div>
                  <h3 className="mb-2">Configured Price Limits</h3>
                  <div className="border rounded" style={{ borderColor: 'var(--border)' }}>
                    <table className="w-full">
                      <thead className="border-b" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--muted)' }}>
                        <tr>
                          <th className="text-left p-2">Room Type</th>
                          <th className="text-left p-2">Min Price</th>
                          <th className="text-left p-2">Max Price</th>
                          <th className="text-left p-2">Currency</th>
                        </tr>
                      </thead>
                      <tbody>
                        {priceLimits.limits.map((limit) => (
                          <tr key={`${limit.hotelId}-${limit.roomType}`} className="border-b" style={{ borderColor: 'var(--border)' }}>
                            <td className="p-2">{limit.roomType}</td>
                            <td className="p-2">${limit.minPricePerNight}</td>
                            <td className="p-2">${limit.maxPricePerNight}</td>
                            <td className="p-2">{limit.currency}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Recent Updates with Undo */}
                <div>
                  <h3 className="mb-2">Recent Rate Updates</h3>
                  <ScrollArea className="h-[300px]">
                    <div className="space-y-2">
                      {priceLimits.updates.slice(0, 10).map((update) => (
                        <Card key={update.id} style={{
                          borderLeft: update.wasClipped ? '4px solid var(--warning)' : '4px solid var(--success)',
                        }}>
                          <CardContent className="p-3">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="font-medium">{update.roomType}</span>
                                  <Badge variant="outline">{update.source}</Badge>
                                  {update.wasClipped && (
                                    <Badge variant="outline" style={{ borderColor: 'var(--warning)', color: 'var(--warning)' }}>
                                      Clipped to {update.clipReason === 'min_limit' ? 'MIN' : 'MAX'}
                                    </Badge>
                                  )}
                                  {update.isUndone && (
                                    <Badge variant="outline" style={{ backgroundColor: 'var(--muted)' }}>
                                      Undone
                                    </Badge>
                                  )}
                                </div>
                                <div className="text-sm">
                                  <span style={{ color: 'var(--muted-foreground)' }}>
                                    ${update.previousPrice} → ${update.newPrice}
                                  </span>
                                  {update.requestedPrice !== update.newPrice && (
                                    <span className="ml-2" style={{ color: 'var(--warning)' }}>
                                      (requested: ${update.requestedPrice})
                                    </span>
                                  )}
                                </div>
                                <div className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>
                                  {formatDate(update.createdAt)} • By {update.createdBy}
                                </div>
                              </div>
                              {!update.isUndone && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => dispatch(undoRateUpdate({ updateId: update.id, undoneBy: 'admin@bluebird.com' }))}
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
                </div>

                {/* Stats */}
                <Alert>
                  <DollarSign className="h-4 w-4" />
                  <AlertTitle>Price Limit Statistics</AlertTitle>
                  <AlertDescription>
                    <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
                      <div>Total Updates: {priceLimits.stats.totalUpdates}</div>
                      <div>Clipped to Min: {priceLimits.stats.clippedToMin}</div>
                      <div>Clipped to Max: {priceLimits.stats.clippedToMax}</div>
                      <div>Undone: {priceLimits.stats.undone}</div>
                    </div>
                  </AlertDescription>
                </Alert>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Feature 6: Queue-and-Resume (Vendor Down) Tab */}
        <TabsContent value="vendor-health" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <ServerCrash className="h-5 w-5" />
                    Queue-and-Resume Mode
                  </CardTitle>
                  <CardDescription>
                    Monitor vendor health and manage paused jobs during downtime
                  </CardDescription>
                </div>
                <Button
                  size="sm"
                  onClick={() => dispatch(resumeAllJobs())}
                  disabled={queueResume.pausedJobs.length === 0}
                >
                  Resume All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Vendor Health Status */}
                <div>
                  <h3 className="mb-2">Vendor Health Status</h3>
                  <div className="space-y-2">
                    {queueResume.vendors.map((vendor) => (
                      <Card key={vendor.vendorId} style={{
                        borderLeft: `4px solid ${getStatusColor(vendor.status)}`,
                      }}>
                        <CardContent className="p-3">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-medium">{vendor.vendorName}</span>
                                <Badge
                                  variant="outline"
                                  style={{
                                    borderColor: getStatusColor(vendor.status),
                                    color: getStatusColor(vendor.status),
                                  }}
                                >
                                  {vendor.status.toUpperCase()}
                                </Badge>
                              </div>
                              <div className="text-xs space-y-1">
                                <div style={{ color: 'var(--muted-foreground)' }}>
                                  Last Check: {formatDate(vendor.lastCheckAt)}
                                  {vendor.responseTimeMs && ` • Response: ${vendor.responseTimeMs}ms`}
                                </div>
                                {vendor.errorMessage && (
                                  <div style={{ color: 'var(--error)' }}>
                                    Error: {vendor.errorMessage}
                                  </div>
                                )}
                                {vendor.consecutiveFailures > 0 && (
                                  <div style={{ color: 'var(--warning)' }}>
                                    Consecutive Failures: {vendor.consecutiveFailures}
                                  </div>
                                )}
                              </div>
                            </div>
                            {vendor.status === 'down' && queueResume.pausedJobs.some(j => j.vendorId === vendor.vendorId) && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => dispatch(resumeJobsForVendor(vendor.vendorId))}
                              >
                                Resume Jobs
                              </Button>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Paused Jobs */}
                {queueResume.pausedJobs.length > 0 && (
                  <div>
                    <h3 className="mb-2">Paused Jobs ({queueResume.pausedJobs.length})</h3>
                    <ScrollArea className="h-[200px]">
                      <div className="space-y-2">
                        {queueResume.pausedJobs.map((job) => (
                          <Card key={job.id}>
                            <CardContent className="p-3">
                              <div className="flex items-center gap-2 mb-1">
                                <Clock className="h-4 w-4" />
                                <Badge variant="outline">{job.targetApi}</Badge>
                                <Badge variant="outline" style={{ borderColor: 'var(--warning)', color: 'var(--warning)' }}>
                                  {job.pauseReason}
                                </Badge>
                              </div>
                              <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                                Paused: {formatDate(job.pausedAt)}
                                {job.resumeAt && ` • Resumes: ${formatDate(job.resumeAt)}`}
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </ScrollArea>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Feature 7: Idempotency Tab - Continued in next message due to length */}
        <TabsContent value="sync-queue" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Sync Queue & Idempotency</CardTitle>
              <CardDescription>Track sync jobs with automatic deduplication</CardDescription>
            </CardHeader>
            <CardContent>
              <Alert className="mb-4">
                <Key className="h-4 w-4" />
                <AlertTitle>Idempotency Protection Active</AlertTitle>
                <AlertDescription>
                  {idempotency.stats.duplicatePrevented} duplicate requests prevented • {idempotency.stats.activeKeys} active keys
                </AlertDescription>
              </Alert>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="p-3 rounded border" style={{ borderColor: 'var(--border)' }}>
                  <div style={{ color: 'var(--muted-foreground)' }}>Total Requests</div>
                  <div className="text-lg">{idempotency.stats.totalRequests}</div>
                </div>
                <div className="p-3 rounded border" style={{ borderColor: 'var(--border)' }}>
                  <div style={{ color: 'var(--muted-foreground)' }}>Cache Hit Rate</div>
                  <div className="text-lg">
                    {idempotency.stats.totalRequests > 0
                      ? ((idempotency.stats.cacheHits / idempotency.stats.totalRequests) * 100).toFixed(1)
                      : 0}%
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Feature 8: Parity Checker Tab */}
        <TabsContent value="parity" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <GitCompare className="h-5 w-5" />
                    Parity Checker + Auto-Fix
                  </CardTitle>
                  <CardDescription>
                    Compare PMS and Channel Manager data, auto-fix small variances
                  </CardDescription>
                </div>
                <Button size="sm" onClick={() => dispatch(clearFixedMismatches())}>
                  Clear Fixed
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Stats */}
                <div className="grid grid-cols-4 gap-2 text-sm">
                  <div className="p-2 rounded" style={{ backgroundColor: 'var(--muted)' }}>
                    <div style={{ color: 'var(--muted-foreground)' }}>Total Checks</div>
                    <div className="text-lg">{parityChecker.stats.totalChecks}</div>
                  </div>
                  <div className="p-2 rounded" style={{ backgroundColor: 'var(--muted)' }}>
                    <div style={{ color: 'var(--muted-foreground)' }}>Mismatches</div>
                    <div className="text-lg">{parityChecker.stats.totalMismatches}</div>
                  </div>
                  <div className="p-2 rounded" style={{ backgroundColor: 'var(--success)', color: 'white' }}>
                    <div>Auto-Fixed</div>
                    <div className="text-lg">{parityChecker.stats.autoFixed}</div>
                  </div>
                  <div className="p-2 rounded" style={{ backgroundColor: 'var(--warning)', color: 'white' }}>
                    <div>Pending</div>
                    <div className="text-lg">{parityChecker.stats.pendingFixes}</div>
                  </div>
                </div>

                {/* Mismatches */}
                <ScrollArea className="h-[300px]">
                  <div className="space-y-2">
                    {parityChecker.mismatches.map((mismatch) => (
                      <Card key={mismatch.id} style={{
                        borderLeft: mismatch.isFixed
                          ? '4px solid var(--success)'
                          : `4px solid ${mismatch.severity === 'high' ? 'var(--error)' : mismatch.severity === 'medium' ? 'var(--warning)' : 'var(--info)'}`,
                      }}>
                        <CardContent className="p-3">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <Badge variant="outline">{mismatch.checkType}</Badge>
                                <Badge variant="outline">{mismatch.roomType}</Badge>
                                <Badge
                                  variant="outline"
                                  style={{
                                    borderColor: mismatch.severity === 'high' ? 'var(--error)' : mismatch.severity === 'medium' ? 'var(--warning)' : 'var(--info)',
                                    color: mismatch.severity === 'high' ? 'var(--error)' : mismatch.severity === 'medium' ? 'var(--warning)' : 'var(--info)',
                                  }}
                                >
                                  {mismatch.severity.toUpperCase()}
                                </Badge>
                                {mismatch.isFixed && (
                                  <Badge variant="outline" style={{ backgroundColor: 'var(--success)', color: 'white' }}>
                                    Fixed by {mismatch.fixedBy}
                                  </Badge>
                                )}
                              </div>
                              <div className="text-sm space-y-1">
                                <div>
                                  PMS: <span className="font-mono">{JSON.stringify(mismatch.pmsValue)}</span>
                                  {' vs '}
                                  CM: <span className="font-mono">{JSON.stringify(mismatch.cmValue)}</span>
                                </div>
                                {mismatch.variance !== null && (
                                  <div style={{ color: 'var(--warning)' }}>
                                    Variance: ${mismatch.variance}
                                  </div>
                                )}
                                <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                                  Detected: {formatDate(mismatch.detectedAt)}
                                </div>
                              </div>
                            </div>
                            {!mismatch.isFixed && (
                              <Button
                                size="sm"
                                onClick={() => dispatch(fixMismatch({ mismatchId: mismatch.id, fixedBy: 'admin@bluebird.com', notes: 'Manually fixed' }))}
                              >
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
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Other existing tabs (Booking Monitor, Rate Shopper, Timezone) can remain the same */}
      </Tabs>
    </div>
  );
}
