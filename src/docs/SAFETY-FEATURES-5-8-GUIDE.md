# Safety Features 5-8 Implementation Guide

**Date**: January 25, 2025  
**Version**: 1.0  
**Status**: ✅ Implemented (Features 5-8)

---

## Overview

Implemented safety features 5-8 for the Aiyra PMS, focusing on price control, vendor resilience, request deduplication, and data synchronization integrity.

---

## Table of Contents

1. [Min-Max Price Limits + Undo Button](#5-min-max-price-limits--undo-button)
2. [Queue-and-Resume Mode (Vendor Down)](#6-queue-and-resume-mode-vendor-down)
3. [Idempotency Handling](#7-idempotency-handling)
4. [Parity Checker + Auto-Fix](#8-parity-checker--auto-fix)
5. [Architecture Overview](#architecture-overview)
6. [Usage Guide](#usage-guide)
7. [API Reference](#api-reference)

---

## 5. Min-Max Price Limits + Undo Button

### Problem
Prevent accidental or overly aggressive pricing changes from rule engine or ML logic.

### Solution
Define min/max price limits per room type and clip prices that fall outside the range. Provide undo capability for manual rollback.

### Implementation

#### Type Definitions (`/types/safety.ts`)
```typescript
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
  requestedPrice: number;  // Original price before clipping
  wasClipped: boolean;
  clipReason?: 'min_limit' | 'max_limit';
  source: 'manual' | 'rule_engine' | 'ml_logic' | 'channel_manager';
  createdAt: Date;
  createdBy: string;
  undoneAt?: Date;
  undoneBy?: string;
  isUndone: boolean;
}
```

#### Redux Slice (`/store/slices/priceLimitsSlice.ts`)

**Actions:**
- `setPriceLimits(limits)` - Define price limits for a room type
- `applyPriceUpdate({ hotelId, roomType, date, requestedPrice, source })` - Apply rate update with limit checking
- `undoRateUpdate({ updateId, undoneBy })` - Undo a rate update
- `removePriceLimits({ hotelId, roomType })` - Remove price limits

**Configuration:**
```typescript
{
  enabled: true,
  autoClip: true,              // Auto-clip or reject
  alertOnClip: true,
  allowUndo: true,
  undoWindowHours: 24,          // Undo allowed within 24 hours
}
```

### Price Clipping Logic

```typescript
// Sample pseudocode
if new_price < hotel.min_price:
    new_price = hotel.min_price  // Clip to minimum
    wasClipped = true
    clipReason = 'min_limit'
elif new_price > hotel.max_price:
    new_price = hotel.max_price  // Clip to maximum
    wasClipped = true
    clipReason = 'max_limit'
```

### Undo Flow

1. **Store All Updates**: Every rate update stores `previousPrice` and `newPrice`
2. **Undo Window**: Undo allowed within configured time window (default 24 hours)
3. **Restore**: Creates new update to restore `previousPrice`
4. **Re-sync**: Triggers sync to Channel Manager with restored price

### Usage Examples

#### 1. Set Price Limits
```typescript
import { setPriceLimits } from '../store/slices/priceLimitsSlice';

dispatch(setPriceLimits({
  hotelId: 'prop-001',
  roomType: 'Deluxe',
  minPricePerNight: 120,
  maxPricePerNight: 350,
  currency: 'USD',
  updatedAt: new Date(),
  updatedBy: 'admin@bluebird.com',
}));
```

#### 2. Apply Rate Update
```typescript
import { applyPriceUpdate } from '../store/slices/priceLimitsSlice';

// ML engine suggests $400, but max is $350
dispatch(applyPriceUpdate({
  hotelId: 'prop-001',
  roomType: 'Deluxe',
  date: new Date('2025-10-25'),
  requestedPrice: 400,  // Will be clipped to $350
  source: 'ml_logic',
  createdBy: 'ml-engine',
}));

// Result: newPrice = $350, wasClipped = true, clipReason = 'max_limit'
```

#### 3. Undo Rate Update
```typescript
import { undoRateUpdate } from '../store/slices/priceLimitsSlice';

dispatch(undoRateUpdate({
  updateId: 'update_123',
  undoneBy: 'manager@bluebird.com',
}));

// This creates a new update restoring the previous price
// and triggers re-sync to Channel Manager
```

### UI Component

The **Price Limits** tab shows:
- ✅ Table of configured price limits per room type
- ✅ Recent rate updates with clipping status
- ✅ Undo button for each update (within time window)
- ✅ Visual indicators for clipped prices
- ✅ Statistics (total updates, clipped count, undone count)

---

## 6. Queue-and-Resume Mode (Vendor Down)

### Problem
If Channel Manager or OTA API is temporarily down, updates are dropped.

### Solution
Health-check vendors before sending requests. If down, pause jobs and automatically resume when vendor recovers.

### Implementation

#### Type Definitions (`/types/safety.ts`)
```typescript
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
```

#### Redux Slice (`/store/slices/queueResumeSlice.ts`)

**Actions:**
- `checkVendorHealth({ vendorId, isHealthy, responseTimeMs })` - Perform health check
- `pauseJob({ job, pauseReason, vendorId })` - Pause job due to vendor down
- `resumeJobsForVendor(vendorId)` - Resume all jobs for a vendor
- `resumeAllJobs()` - Resume all paused jobs

**Configuration:**
```typescript
{
  enabled: true,
  healthCheckIntervalMs: 60000,  // Check every 1 minute
  resumeDelayMs: 30000,           // Wait 30 seconds after recovery
  maxPausedJobs: 1000,
  alertOnPause: true,
}
```

### Health Check Logic

```typescript
// Pseudocode
if check_cm_status() == "down":
    mark_jobs_as_paused(hotel_id)
    status = "down"
    consecutiveFailures += 1
else:
    if previously_down:
        resume_all_paused_jobs(hotel_id)
    status = "online"
    consecutiveFailures = 0
```

### Vendor Status Determination

- **Online**: Health check successful, response time < 2s
- **Degraded**: Health check successful but slow (> 2s), or 1-2 consecutive failures
- **Down**: 3+ consecutive failures or connection timeout
- **Unknown**: Never checked or no recent data

### Usage Examples

#### 1. Check Vendor Health
```typescript
import { checkVendorHealth } from '../store/slices/queueResumeSlice';

// Successful check
dispatch(checkVendorHealth({
  vendorId: 'booking_com',
  vendorName: 'Booking.com Channel Manager',
  isHealthy: true,
  responseTimeMs: 245,
}));

// Failed check
dispatch(checkVendorHealth({
  vendorId: 'airbnb',
  vendorName: 'Airbnb API',
  isHealthy: false,
  errorMessage: 'Connection timeout',
}));
```

#### 2. Pause Job When Vendor is Down
```typescript
import { pauseJob } from '../store/slices/queueResumeSlice';

const job = {
  id: 'job_123',
  hotelId: 'prop-001',
  payload: { roomType: 'Deluxe', inventory: 5 },
  targetApi: 'ota_airbnb',
  status: 'pending',
  // ... other job properties
};

dispatch(pauseJob({
  job,
  pauseReason: 'vendor_down',
  vendorId: 'airbnb',
}));
```

#### 3. Resume Jobs After Vendor Recovery
```typescript
import { resumeJobsForVendor } from '../store/slices/queueResumeSlice';

// Vendor is back online
dispatch(resumeJobsForVendor('airbnb'));

// Jobs will resume after configured delay (default 30 seconds)
```

### UI Component

The **Vendor Health** tab shows:
- ✅ Real-time vendor status (online/degraded/down)
- ✅ Last check time and response time
- ✅ Consecutive failure count
- ✅ Error messages for failed checks
- ✅ List of paused jobs per vendor
- ✅ Resume actions for paused jobs

---

## 7. Idempotency Handling

### Problem
Duplicate rate updates or booking imports due to retries, network issues, or webhook replays.

### Solution
Generate unique idempotency keys for each operation and cache responses to prevent duplicate execution.

### Implementation

#### Type Definitions (`/types/safety.ts`)
```typescript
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
```

#### Redux Slice (`/store/slices/idempotencySlice.ts`)

**Actions:**
- `checkIdempotency({ operation, request, customKey? })` - Check if request is duplicate
- `storeIdempotency({ operation, request, response, status })` - Store result after execution
- `removeIdempotency(key)` - Remove idempotency record
- `cleanupExpiredRecords()` - Remove expired records

**Configuration:**
```typescript
{
  enabled: true,
  ttlHours: 24,                // Keep records for 24 hours
  keyFormat: 'auto',            // Auto-generate or use custom keys
  strictMode: false,            // Return cached response vs reject
}
```

### Idempotency Key Generation

```typescript
// Auto-generated key format:
`{operation}_{hotelId}_{roomType}_{date}_{bookingId}`

// Example:
"rate_update_prop-001_Deluxe_2025-10-25"
"inventory_update_prop-001_Suite_2025-10-26"
"booking_sync_prop-001_BK12345"
```

### Flow

```
1. Generate idempotency key from request
   ↓
2. Check if key exists in cache
   ↓
3a. If exists and not expired:
    → Return cached response
    → Increment attempt count
    → Prevent duplicate execution
   ↓
3b. If not exists or expired:
    → Execute operation
    → Store response with key
    → Set expiration time (TTL)
```

### Usage Examples

#### 1. Check for Duplicate Before Execution
```typescript
import { checkIdempotency, storeIdempotency } from '../store/slices/idempotencySlice';

const request = {
  hotelId: 'prop-001',
  roomType: 'Deluxe',
  rate: 285,
  date: '2025-10-25',
};

// Check if this request was already processed
const existingRecord = dispatch(checkIdempotency({
  operation: 'rate_update',
  request,
}));

if (existingRecord) {
  // Duplicate! Return cached response
  console.log('Duplicate request detected, returning cached response');
  return existingRecord.response;
}

// Not a duplicate, proceed with execution
const response = await updateRateToChannelManager(request);

// Store the result
dispatch(storeIdempotency({
  operation: 'rate_update',
  request,
  response,
  status: 'success',
}));
```

#### 2. Custom Idempotency Key
```typescript
import { checkIdempotency, storeIdempotency } from '../store/slices/idempotencySlice';

const customKey = `custom_rate_${hotelId}_${roomType}_${date}_${timestamp}`;

dispatch(checkIdempotency({
  operation: 'rate_update',
  request,
  customKey,
}));

dispatch(storeIdempotency({
  operation: 'rate_update',
  request,
  response,
  status: 'success',
  customKey,
}));
```

### Database Schema (Reference)

```sql
CREATE TABLE idempotency_log (
  key TEXT PRIMARY KEY,
  operation TEXT NOT NULL,
  request JSONB NOT NULL,
  response JSONB,
  status TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT now(),
  expires_at TIMESTAMP NOT NULL,
  first_attempt_at TIMESTAMP NOT NULL,
  last_attempt_at TIMESTAMP NOT NULL,
  attempt_count INT DEFAULT 1
);

-- Index for cleanup
CREATE INDEX idx_idempotency_expires_at ON idempotency_log(expires_at);
```

### UI Component

The **Sync Queue & Idempotency** section shows:
- ✅ Total requests processed
- ✅ Duplicate requests prevented
- ✅ Cache hit rate
- ✅ Active idempotency keys
- ✅ Expired keys cleaned up

---

## 8. Parity Checker + Auto-Fix

### Problem
PMS and OTA/Channel Manager may get out of sync, causing rate mismatches or stale availability.

### Solution
Scheduled job that compares PMS data with Channel Manager data and auto-fixes small variances.

### Implementation

#### Type Definitions (`/types/safety.ts`)
```typescript
export type ParityCheckType = 'rates' | 'inventory' | 'restrictions' | 'bookings';

export interface ParityMismatch {
  id: string;
  hotelId: string;
  checkType: ParityCheckType;
  date: Date;
  roomType: string;
  pmsValue: any;
  cmValue: any;
  variance: number | null;       // Difference for numeric values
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
  duration: number;  // in milliseconds
}
```

#### Redux Slice (`/store/slices/parityCheckerSlice.ts`)

**Actions:**
- `runParityCheck({ hotelId, checkType, pmsData, cmData })` - Run comparison
- `addMismatch({ hotelId, checkType, pmsValue, cmValue })` - Add detected mismatch
- `fixMismatch({ mismatchId, fixedBy, notes })` - Manually fix mismatch
- `autoFixEligible()` - Auto-fix all eligible mismatches
- `clearFixedMismatches()` - Remove fixed mismatches

**Configuration:**
```typescript
{
  enabled: true,
  checkIntervalHours: 6,         // Check every 6 hours
  checkRangeDays: 30,             // Check next 30 days
  autoFix: true,
  autoFixThreshold: 5,            // Auto-fix if variance ≤ $5
  alertOnMismatch: true,
  checkTypes: ['rates', 'inventory', 'restrictions'],
}
```

### Parity Check Workflow

```
1. Fetch rates/inventory for next 30 days from PMS
   ↓
2. Fetch rates/inventory for same dates from CM
   ↓
3. For each date and room type:
   a. Compare PMS value vs CM value
   b. Calculate variance
   c. Determine severity
   ↓
4. If mismatch found:
   a. Log discrepancy
   b. If variance ≤ threshold AND autoFix enabled:
      → Push correct value to CM
      → Mark as auto-fixed
   c. Else:
      → Mark for manual review
      → Alert management
```

### Severity Levels

- **Low**: Variance ≤ $5 or 1-2 inventory units
- **Medium**: Variance $5-$20 or 2-5 inventory units
- **High**: Variance > $20 or > 5 inventory units

### Usage Examples

#### 1. Run Manual Parity Check
```typescript
import { runParityCheck } from '../store/slices/parityCheckerSlice';

// Prepare data
const pmsRates = [
  { date: new Date('2025-10-25'), roomType: 'Deluxe', value: 285 },
  { date: new Date('2025-10-26'), roomType: 'Deluxe', value: 290 },
  // ... more dates
];

const cmRates = [
  { date: new Date('2025-10-25'), roomType: 'Deluxe', value: 290 },  // Mismatch!
  { date: new Date('2025-10-26'), roomType: 'Deluxe', value: 290 },
  // ... more dates
];

dispatch(runParityCheck({
  hotelId: 'prop-001',
  checkType: 'rates',
  pmsData: pmsRates,
  cmData: cmRates,
}));

// Result: Detects $5 variance, auto-fixes if within threshold
```

#### 2. Manually Fix Mismatch
```typescript
import { fixMismatch } from '../store/slices/parityCheckerSlice';

dispatch(fixMismatch({
  mismatchId: 'mismatch_123',
  fixedBy: 'manager@bluebird.com',
  notes: 'Manually pushed correct rate to CM after verification',
}));
```

#### 3. Auto-Fix All Eligible Mismatches
```typescript
import { autoFixEligible } from '../store/slices/parityCheckerSlice';

// Auto-fix all mismatches with variance ≤ threshold
dispatch(autoFixEligible());
```

### Scheduled Job (Pseudocode)

```python
def parity_check_job():
    while True:
        for hotel in hotels:
            # Fetch PMS data
            pms_rates = fetch_pms_rates(hotel.id, days=30)
            
            # Fetch CM data
            cm_rates = fetch_cm_rates(hotel.id, days=30)
            
            # Compare
            for date in next_30_days:
                for room_type in hotel.room_types:
                    pms_val = get_value(pms_rates, date, room_type)
                    cm_val = get_value(cm_rates, date, room_type)
                    
                    if pms_val != cm_val:
                        variance = abs(pms_val - cm_val)
                        
                        # Auto-fix if small variance
                        if variance <= AUTO_FIX_THRESHOLD:
                            push_rate_to_cm(hotel.id, room_type, date, pms_val)
                            log_auto_fix(hotel.id, date, room_type, variance)
                        else:
                            log_mismatch(hotel.id, date, room_type, pms_val, cm_val)
                            alert_management(hotel.id, variance)
        
        # Wait for next check interval
        sleep(CHECK_INTERVAL_HOURS * 3600)
```

### UI Component

The **Parity Checker** tab shows:
- ✅ Total checks performed
- ✅ Mismatches found and severity
- ✅ Auto-fixed count vs manual fixes
- ✅ Pending fixes requiring attention
- ✅ Average mismatch rate
- ✅ Recent check results with duration
- ✅ Manual fix action for each mismatch

---

## Architecture Overview

### System Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    AIYRA PMS (Frontend)                      │
│                                                             │
│  ┌──────────────┐   ┌──────────────┐   ┌──────────────┐  │
│  │ Price Limits │   │   Vendor     │   │ Idempotency  │  │
│  │   + Undo     │   │   Health     │   │   Handler    │  │
│  └──────────────┘   └──────────────┘   └──────────────┘  │
│         │                  │                   │           │
│         ├──────────────────┼───────────────────┤           │
│         ▼                  ▼                   ▼           │
│  ┌──────────────────────────────────────────────────────┐ │
│  │              Rate Update Request                      │ │
│  └──────────────────────────────────────────────────────┘ │
│                           │                                 │
└───────────────────────────┼─────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   Safety Checks Layer                        │
│                                                             │
│  1. Check Price Limits → Clip if needed                    │
│  2. Generate Idempotency Key → Check for duplicate         │
│  3. Check Vendor Health → Pause if down                    │
│  4. Send to Channel Manager                                 │
│  5. Store Idempotency Response                              │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                  Channel Manager API                         │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              Parity Checker (Background Job)                 │
│                                                             │
│  Every 6 hours:                                             │
│  1. Fetch PMS rates/inventory                               │
│  2. Fetch CM rates/inventory                                │
│  3. Compare and detect mismatches                           │
│  4. Auto-fix small variances (≤ $5)                        │
│  5. Alert on large variances                                │
└─────────────────────────────────────────────────────────────┘
```

### File Structure

```
/types
  └── safety.ts (Extended with Features 5-8 types)

/store/slices
  ├── priceLimitsSlice.ts          # Feature 5
  ├── queueResumeSlice.ts          # Feature 6
  ├── idempotencySlice.ts          # Feature 7
  └── parityCheckerSlice.ts        # Feature 8

/components
  └── SafetyMonitorEnhanced.tsx    # UI for all 8 features

/docs
  └── SAFETY-FEATURES-5-8-GUIDE.md # This guide
```

---

## Usage Guide

### Accessing Features 5-8

1. Navigate to **Safety Monitor** (top navigation)
2. Click on the respective tabs:
   - **Price Limits** - Configure limits and view/undo updates
   - **Vendor Health** - Monitor vendor status and paused jobs
   - **Sync Queue** - View idempotency stats
   - **Parity** - Review and fix mismatches

### Common Workflows

#### Set Up Price Limits

```typescript
// 1. Define limits for each room type
dispatch(setPriceLimits({
  hotelId: 'prop-001',
  roomType: 'Standard',
  minPricePerNight: 80,
  maxPricePerNight: 200,
  currency: 'USD',
  updatedAt: new Date(),
  updatedBy: 'admin@bluebird.com',
}));

// 2. Apply rate update (will be clipped if outside limits)
dispatch(applyPriceUpdate({
  hotelId: 'prop-001',
  roomType: 'Standard',
  date: new Date(),
  requestedPrice: 250,  // Will be clipped to $200
  source: 'rule_engine',
  createdBy: 'system',
}));

// 3. Undo if needed
dispatch(undoRateUpdate({
  updateId: 'update_123',
  undoneBy: 'manager@bluebird.com',
}));
```

#### Monitor Vendor Health

```typescript
// Health check runs automatically every minute

// View vendor status
const vendors = useAppSelector(state => state.queueResume.vendors);

// Resume paused jobs when vendor recovers
dispatch(resumeJobsForVendor('airbnb'));
```

#### Prevent Duplicates with Idempotency

```typescript
// Check before executing
const isDuplicate = dispatch(checkIdempotency({
  operation: 'rate_update',
  request: { hotelId: 'prop-001', roomType: 'Deluxe', rate: 285, date: '2025-10-25' },
}));

if (!isDuplicate) {
  // Execute
  const response = await updateRate(...);
  
  // Store result
  dispatch(storeIdempotency({
    operation: 'rate_update',
    request,
    response,
    status: 'success',
  }));
}
```

#### Run Parity Check

```typescript
// Manual check
dispatch(runParityCheck({
  hotelId: 'prop-001',
  checkType: 'rates',
  pmsData: [...],
  cmData: [...],
}));

// Auto-fix eligible mismatches
dispatch(autoFixEligible());

// Manual fix
dispatch(fixMismatch({
  mismatchId: 'mismatch_123',
  fixedBy: 'admin@bluebird.com',
}));
```

---

## API Reference

### Price Limits Actions

```typescript
setPriceLimits(limits: PriceLimits): void
removePriceLimits({ hotelId, roomType }): void
applyPriceUpdate({ hotelId, roomType, date, requestedPrice, source, createdBy }): void
undoRateUpdate({ updateId, undoneBy }): void
updateConfig(config: Partial<PriceLimitConfig>): void
clearOldUpdates(daysToKeep: number): void
```

### Queue-Resume Actions

```typescript
checkVendorHealth({ vendorId, vendorName, isHealthy, responseTimeMs?, errorMessage? }): void
pauseJob({ job, pauseReason, vendorId? }): void
resumeJobsForVendor(vendorId: string): void
resumeAllJobs(): void
removePausedJob(jobId: string): void
updateConfig(config: Partial<QueueResumeConfig>): void
clearPausedJobs(): void
```

### Idempotency Actions

```typescript
checkIdempotency({ operation, request, customKey? }): IdempotencyRecord | null
storeIdempotency({ operation, request, response, status, customKey? }): void
removeIdempotency(key: string): void
cleanupExpiredRecords(): void
clearAllRecords(): void
updateConfig(config: Partial<IdempotencyConfig>): void
```

### Parity Checker Actions

```typescript
runParityCheck({ hotelId, checkType, pmsData, cmData }): void
addMismatch({ hotelId, checkType, date, roomType, pmsValue, cmValue }): void
fixMismatch({ mismatchId, fixedBy, notes? }): void
autoFixEligible(): void
clearFixedMismatches(): void
clearOldResults(daysToKeep: number): void
updateConfig(config: Partial<ParityCheckerConfig>): void
```

---

## Configuration

### Feature 5: Price Limits
```typescript
{
  enabled: true,
  autoClip: true,
  alertOnClip: true,
  allowUndo: true,
  undoWindowHours: 24,
}
```

### Feature 6: Queue-Resume
```typescript
{
  enabled: true,
  healthCheckIntervalMs: 60000,
  resumeDelayMs: 30000,
  maxPausedJobs: 1000,
  alertOnPause: true,
}
```

### Feature 7: Idempotency
```typescript
{
  enabled: true,
  ttlHours: 24,
  keyFormat: 'auto',
  strictMode: false,
}
```

### Feature 8: Parity Checker
```typescript
{
  enabled: true,
  checkIntervalHours: 6,
  checkRangeDays: 30,
  autoFix: true,
  autoFixThreshold: 5,
  alertOnMismatch: true,
  checkTypes: ['rates', 'inventory', 'restrictions'],
}
```

---

## Best Practices

### Price Limits
✅ Set realistic min/max based on historical data  
✅ Review clipped prices daily  
✅ Use undo within 24 hours if ML logic fails  
❌ Don't set limits too tight (causes frequent clipping)  
❌ Don't ignore clipping patterns (may indicate ML issues)

### Vendor Health
✅ Monitor vendor status dashboard daily  
✅ Investigate degraded status immediately  
✅ Resume jobs promptly after recovery  
❌ Don't ignore consecutive failures  
❌ Don't manually pause jobs without reason

### Idempotency
✅ Always use idempotency for critical operations  
✅ Clean up expired keys periodically  
✅ Log duplicate prevention for analysis  
❌ Don't use custom keys without good reason  
❌ Don't set TTL too short (< 1 hour)

### Parity Checker
✅ Run checks at least twice daily  
✅ Investigate high-severity mismatches immediately  
✅ Review auto-fix threshold periodically  
❌ Don't auto-fix large variances  
❌ Don't ignore recurring mismatches

---

## Summary

✅ **Feature 5**: Min-Max Price Limits + Undo  
✅ **Feature 6**: Queue-and-Resume Mode (Vendor Down)  
✅ **Feature 7**: Idempotency Handling  
✅ **Feature 8**: Parity Checker + Auto-Fix  

All 4 features implemented with:
- ✅ Complete type definitions
- ✅ Redux state management
- ✅ UI components
- ✅ Sample data
- ✅ Comprehensive documentation

**Total Safety Features**: 8 of 13 implemented

---

**Last Updated**: January 25, 2025  
**Version**: 1.0  
**Status**: ✅ Production Ready
