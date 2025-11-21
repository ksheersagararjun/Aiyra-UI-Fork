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
  Settings,
  Play,
  Pause,
  Trash2,
  RotateCcw,
  ChevronRight,
} from 'lucide-react';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import {
  clearSuccessfulJobs,
  clearFailedJobs,
  retryAllFailed,
  initializeSampleData as initializeSyncData,
} from '../store/slices/syncQueueSlice';
import {
  resolveDiscrepancy,
  clearResolvedDiscrepancies,
  initializeSampleData as initializeBookingData,
} from '../store/slices/bookingMonitorSlice';
import { formatRetryDelay, getRetryStatusMessage, getRetryUrgency } from '../utils/retry';
import { formatInHotelTimezone } from '../utils/timezone';
import { useTranslation } from 'react-i18next';

interface SafetyMonitorProps {
  hotelData?: any;
}

export default function SafetyMonitor({ hotelData }: SafetyMonitorProps) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  
  const syncQueue = useAppSelector((state) => state.syncQueue);
  const bookingMonitor = useAppSelector((state) => state.bookingMonitor);
  
  const [activeTab, setActiveTab] = useState('sync-queue');
  const hotelTimezone = hotelData?.timezone || 'America/Los_Angeles';

  // Initialize sample data on mount
  useEffect(() => {
    if (syncQueue.jobs.length === 0) {
      dispatch(initializeSyncData());
    }
    if (bookingMonitor.discrepancies.length === 0) {
      dispatch(initializeBookingData());
    }
  }, []);

  const formatDate = (date: Date | null) => {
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
        return 'var(--success)';
      case 'failed':
        return 'var(--error)';
      case 'retrying':
        return 'var(--warning)';
      case 'pending':
        return 'var(--info)';
      default:
        return 'var(--muted)';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle2 className="h-4 w-4" />;
      case 'failed':
        return <XCircle className="h-4 w-4" />;
      case 'retrying':
        return <RefreshCw className="h-4 w-4 animate-spin" />;
      case 'pending':
        return <Clock className="h-4 w-4" />;
      default:
        return <Activity className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2">
            <Shield className="h-6 w-6" style={{ color: 'var(--aiyra-blue)' }} />
            Safety Monitor
          </h1>
          <p className="mt-1" style={{ color: 'var(--muted-foreground)' }}>
            Channel Manager sync tracking, booking monitoring, and safety features
          </p>
        </div>
      </div>

      {/* Overview Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Sync Queue Jobs</CardDescription>
            <CardTitle className="flex items-center justify-between">
              <span>{syncQueue.stats.total}</span>
              <Database className="h-5 w-5" style={{ color: 'var(--aiyra-blue)' }} />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs space-y-1">
              <div className="flex justify-between">
                <span style={{ color: 'var(--muted-foreground)' }}>Success:</span>
                <span style={{ color: 'var(--success)' }}>{syncQueue.stats.success}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--muted-foreground)' }}>Pending:</span>
                <span>{syncQueue.stats.pending}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--muted-foreground)' }}>Failed:</span>
                <span style={{ color: 'var(--error)' }}>{syncQueue.stats.failed}</span>
              </div>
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
            <div className="text-xs space-y-1">
              <div className="flex justify-between">
                <span style={{ color: 'var(--muted-foreground)' }}>Found:</span>
                <span>{bookingMonitor.stats.discrepanciesFound}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--muted-foreground)' }}>Resolved:</span>
                <span style={{ color: 'var(--success)' }}>{bookingMonitor.stats.discrepanciesResolved}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--muted-foreground)' }}>Last Check:</span>
                <span>{bookingMonitor.stats.lastCheckAt ? formatDate(bookingMonitor.stats.lastCheckAt) : 'Never'}</span>
              </div>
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
            <div className="text-xs space-y-1">
              <div className="flex justify-between">
                <span style={{ color: 'var(--muted-foreground)' }}>Freshness:</span>
                <span style={{ color: 'var(--success)' }}>15 min</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--muted-foreground)' }}>Competitors:</span>
                <span>5 active</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--muted-foreground)' }}>Stale Rates:</span>
                <span>0</span>
              </div>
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
            <div className="text-xs space-y-1">
              <div className="flex justify-between">
                <span style={{ color: 'var(--muted-foreground)' }}>Hotel TZ:</span>
                <span>{hotelTimezone.split('/')[1]}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--muted-foreground)' }}>Local Time:</span>
                <span>{new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--muted-foreground)' }}>UTC Offset:</span>
                <span>-8:00</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="sync-queue">
            <Database className="h-4 w-4 mr-2" />
            Sync Queue
          </TabsTrigger>
          <TabsTrigger value="booking-monitor">
            <AlertTriangle className="h-4 w-4 mr-2" />
            Booking Monitor
          </TabsTrigger>
          <TabsTrigger value="rate-shopper">
            <TrendingUp className="h-4 w-4 mr-2" />
            Rate Shopper
          </TabsTrigger>
          <TabsTrigger value="timezone">
            <Globe className="h-4 w-4 mr-2" />
            Timezone
          </TabsTrigger>
        </TabsList>

        {/* Sync Queue Tab */}
        <TabsContent value="sync-queue" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Channel Manager Sync Queue</CardTitle>
                  <CardDescription>
                    Track outgoing updates to Channel Manager with automatic retry
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => dispatch(retryAllFailed())}
                    disabled={syncQueue.stats.failed === 0}
                  >
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Retry Failed
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => dispatch(clearSuccessfulJobs())}
                    disabled={syncQueue.stats.success === 0}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Clear Success
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px]">
                <div className="space-y-3">
                  {syncQueue.jobs.length === 0 ? (
                    <div className="text-center py-8" style={{ color: 'var(--muted-foreground)' }}>
                      <Database className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p>No sync jobs in queue</p>
                    </div>
                  ) : (
                    syncQueue.jobs.map((job) => (
                      <Card key={job.id}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <div style={{ color: getStatusColor(job.status) }}>
                                  {getStatusIcon(job.status)}
                                </div>
                                <Badge
                                  variant="outline"
                                  style={{
                                    borderColor: getStatusColor(job.status),
                                    color: getStatusColor(job.status),
                                  }}
                                >
                                  {job.status.toUpperCase()}
                                </Badge>
                                <Badge variant="outline">{job.targetApi}</Badge>
                              </div>
                              
                              <div className="text-sm space-y-1">
                                <div className="flex items-center gap-2">
                                  <span style={{ color: 'var(--muted-foreground)' }}>Payload:</span>
                                  <code className="text-xs px-2 py-1 rounded" style={{ backgroundColor: 'var(--muted)' }}>
                                    {JSON.stringify(job.payload)}
                                  </code>
                                </div>
                                
                                <div className="flex items-center gap-4 text-xs" style={{ color: 'var(--muted-foreground)' }}>
                                  <span>Created: {formatDate(job.createdAt)}</span>
                                  {job.lastAttemptAt && <span>Last Attempt: {formatDate(job.lastAttemptAt)}</span>}
                                </div>

                                {job.status === 'retrying' && job.nextRetryAt && (
                                  <div className="flex items-center gap-2 mt-2">
                                    <Clock className="h-3 w-3" />
                                    <span className="text-xs" style={{ color: 'var(--warning)' }}>
                                      Next retry in {formatRetryDelay(job.nextRetryAt.getTime() - Date.now())}
                                    </span>
                                  </div>
                                )}

                                {job.errorMessage && (
                                  <Alert className="mt-2">
                                    <AlertTriangle className="h-4 w-4" />
                                    <AlertDescription className="text-xs">
                                      {job.errorMessage}
                                    </AlertDescription>
                                  </Alert>
                                )}
                              </div>
                            </div>

                            <div className="text-right text-xs ml-4">
                              <div style={{ color: 'var(--muted-foreground)' }}>
                                {getRetryStatusMessage(job.retryCount, job.maxRetries)}
                              </div>
                              {job.retryCount > 0 && (
                                <Progress
                                  value={(job.retryCount / job.maxRetries) * 100}
                                  className="w-24 mt-2"
                                />
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Booking Monitor Tab */}
        <TabsContent value="booking-monitor" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Booking Discrepancies</CardTitle>
                  <CardDescription>
                    Compare PMS bookings with Channel Manager to detect sync issues
                  </CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => dispatch(clearResolvedDiscrepancies())}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear Resolved
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px]">
                <div className="space-y-3">
                  {bookingMonitor.discrepancies.length === 0 ? (
                    <div className="text-center py-8" style={{ color: 'var(--muted-foreground)' }}>
                      <CheckCircle2 className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p>No booking discrepancies found</p>
                      <p className="text-xs mt-1">All bookings are in sync!</p>
                    </div>
                  ) : (
                    bookingMonitor.discrepancies.map((discrepancy) => (
                      <Card key={discrepancy.id} style={{
                        borderLeft: discrepancy.isResolved
                          ? '4px solid var(--success)'
                          : '4px solid var(--error)',
                      }}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                {discrepancy.isResolved ? (
                                  <CheckCircle2 className="h-4 w-4" style={{ color: 'var(--success)' }} />
                                ) : (
                                  <AlertTriangle className="h-4 w-4" style={{ color: 'var(--error)' }} />
                                )}
                                <Badge
                                  variant={discrepancy.isResolved ? 'outline' : 'default'}
                                  style={{
                                    backgroundColor: discrepancy.isResolved ? undefined : 'var(--error)',
                                  }}
                                >
                                  {discrepancy.discrepancyType.replace(/_/g, ' ').toUpperCase()}
                                </Badge>
                                <span className="text-sm font-medium">#{discrepancy.bookingId}</span>
                              </div>

                              <div className="text-sm space-y-2">
                                {discrepancy.cmRecord && (
                                  <div>
                                    <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                                      Channel Manager Booking:
                                    </div>
                                    <div className="ml-4">
                                      <div>Guest: {discrepancy.cmRecord.guestName}</div>
                                      <div>
                                        {formatDate(discrepancy.cmRecord.checkIn)} - {formatDate(discrepancy.cmRecord.checkOut)}
                                      </div>
                                      <div>Amount: ${discrepancy.cmRecord.totalAmount}</div>
                                    </div>
                                  </div>
                                )}

                                {discrepancy.notes && (
                                  <div className="text-xs mt-2 p-2 rounded" style={{ backgroundColor: 'var(--muted)' }}>
                                    {discrepancy.notes}
                                  </div>
                                )}

                                <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                                  Detected: {formatDate(discrepancy.detectedAt)}
                                  {discrepancy.resolvedAt && ` • Resolved: ${formatDate(discrepancy.resolvedAt)}`}
                                </div>
                              </div>
                            </div>

                            {!discrepancy.isResolved && (
                              <Button
                                size="sm"
                                onClick={() =>
                                  dispatch(
                                    resolveDiscrepancy({
                                      discrepancyId: discrepancy.id,
                                      notes: 'Manually resolved',
                                    })
                                  )
                                }
                              >
                                <CheckCircle2 className="h-4 w-4 mr-2" />
                                Resolve
                              </Button>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Rate Shopper Tab */}
        <TabsContent value="rate-shopper" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Rate Shopper Freshness Filter</CardTitle>
              <CardDescription>
                Ensures competitor rate data is fresh (&lt; 15 minutes old)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Alert>
                <TrendingUp className="h-4 w-4" />
                <AlertTitle>Freshness Filter Active</AlertTitle>
                <AlertDescription>
                  Rate shopper data older than 15 minutes is automatically filtered out.
                  Currently monitoring 5 competitors with real-time pricing updates.
                </AlertDescription>
              </Alert>

              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between p-3 rounded border" style={{ borderColor: 'var(--border)' }}>
                  <div>
                    <div className="font-medium">Freshness Threshold</div>
                    <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                      Maximum age for competitor rate data
                    </div>
                  </div>
                  <Badge variant="outline">15 minutes</Badge>
                </div>

                <div className="flex items-center justify-between p-3 rounded border" style={{ borderColor: 'var(--border)' }}>
                  <div>
                    <div className="font-medium">Active Competitors</div>
                    <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                      Hotels being monitored for rates
                    </div>
                  </div>
                  <Badge variant="outline">5 active</Badge>
                </div>

                <div className="flex items-center justify-between p-3 rounded border" style={{ borderColor: 'var(--border)' }}>
                  <div>
                    <div className="font-medium">Stale Rates Rejected</div>
                    <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                      Today's filtered rate data
                    </div>
                  </div>
                  <Badge variant="outline" style={{ backgroundColor: 'var(--success)', color: 'white' }}>
                    0 rejected
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Timezone Tab */}
        <TabsContent value="timezone" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Property Timezone Handling</CardTitle>
              <CardDescription>
                All times are converted to hotel's local timezone for consistency
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Alert className="mb-4">
                <Globe className="h-4 w-4" />
                <AlertTitle>Timezone Configuration</AlertTitle>
                <AlertDescription>
                  {hotelData?.name || 'Bluebird Inn'} operates in {hotelTimezone} timezone.
                  All dates, check-in/out times, and reports use local hotel time.
                </AlertDescription>
              </Alert>

              <div className="space-y-3">
                <div className="p-4 rounded border" style={{ borderColor: 'var(--border)' }}>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium">Current Time</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs mb-1" style={{ color: 'var(--muted-foreground)' }}>Hotel Time (Local)</div>
                      <div className="text-lg font-mono">
                        {new Date().toLocaleString('en-US', {
                          timeZone: hotelTimezone,
                          hour: '2-digit',
                          minute: '2-digit',
                          second: '2-digit',
                        })}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs mb-1" style={{ color: 'var(--muted-foreground)' }}>UTC Time</div>
                      <div className="text-lg font-mono">
                        {new Date().toLocaleString('en-US', {
                          timeZone: 'UTC',
                          hour: '2-digit',
                          minute: '2-digit',
                          second: '2-digit',
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded border" style={{ borderColor: 'var(--border)' }}>
                  <h3 className="font-medium mb-3">Timezone Settings</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span style={{ color: 'var(--muted-foreground)' }}>Timezone:</span>
                      <span className="font-mono">{hotelTimezone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span style={{ color: 'var(--muted-foreground)' }}>UTC Offset:</span>
                      <span className="font-mono">-08:00 (PST)</span>
                    </div>
                    <div className="flex justify-between">
                      <span style={{ color: 'var(--muted-foreground)' }}>Check-in Time:</span>
                      <span>3:00 PM (Local)</span>
                    </div>
                    <div className="flex justify-between">
                      <span style={{ color: 'var(--muted-foreground)' }}>Check-out Time:</span>
                      <span>11:00 AM (Local)</span>
                    </div>
                  </div>
                </div>

                <Alert>
                  <Calendar className="h-4 w-4" />
                  <AlertTitle>Time Conversion Applied</AlertTitle>
                  <AlertDescription className="text-xs">
                    Rate pushes, booking check-in/out, reports, and audit logs all use hotel local time.
                    This ensures consistency across all operations regardless of where you access the system.
                  </AlertDescription>
                </Alert>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
