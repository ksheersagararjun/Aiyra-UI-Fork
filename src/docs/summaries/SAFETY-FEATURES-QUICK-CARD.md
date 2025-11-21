# Safety Features Quick Reference Card

**Aiyra PMS - All 13 Safety Features**  
**Last Updated**: January 25, 2025

---

## ⚡ Quick Access

| Feature | Tab | Key Action | Quick Stat |
|---------|-----|------------|------------|
| 1. Sync Queue | Overview | `retryAllFailed()` | Success rate |
| 2. Booking Monitor | Overview | `resolveDiscrepancy()` | Pending count |
| 3. Rate Freshness | Overview | - | 15 min threshold |
| 4. Timezone | Overview | `formatInHotelTimezone()` | PST (-8:00) |
| 5. Price Limits | Price Limits | `undoRateUpdate()` | Clipped count |
| 6. Vendor Health | Vendors | `resumeJobsForVendor()` | Down count |
| 7. Idempotency | Overview | - | Duplicates blocked |
| 8. Parity Checker | Parity | `fixMismatch()` | Pending fixes |
| 9. Tenant Isolation | Tenant | `checkTenantAccess()` | Denied requests |
| 10. Security | Security | `addAuditLog()` | Critical actions |
| 11. Infrastructure | Infrastructure | `switchTraffic()` | Active env |
| 12. RMS | RMS | `applyRecommendation()` | Violations |
| 13. Offline | Offline | `syncPendingActions()` | Pending actions |

---

## 🚀 Common Commands

### Initialize All Features
```typescript
// Add to useEffect in app initialization
dispatch(initializeSyncData());
dispatch(initializeBookingData());
dispatch(initializePriceLimitsData());
dispatch(initializeQueueResumeData());
dispatch(initializeIdempotencyData());
dispatch(initializeParityData());
dispatch(initializeTenantData());
dispatch(initializeSecurityData());
dispatch(initializeInfraData());
dispatch(initializeRMSData());
dispatch(initializeOfflineData());
```

### Check User Permission
```typescript
import { getRolePermissions } from '../store/slices/securitySlice';

const permissions = getRolePermissions(currentUser.role);
if (permissions.canChangeRates) {
  // Allow rate editing
}
```

### Apply Price Update
```typescript
dispatch(applyPriceUpdate({
  hotelId: 'prop-001',
  roomType: 'Deluxe',
  date: new Date(),
  requestedPrice: 285,
  source: 'manual',
  createdBy: 'admin@hotel.com',
}));
```

### Log Audit Action
```typescript
dispatch(addAuditLog({
  userId: currentUser.id,
  userName: currentUser.name,
  userRole: currentUser.role,
  hotelId: currentHotel.id,
  action: 'rate_update',
  resourceType: 'rate',
  resourceId: 'rate_123',
  beforeValue: 250,
  afterValue: 285,
  severity: 'medium',
}));
```

### Offline Check-In
```typescript
if (!navigator.onLine) {
  dispatch(addOfflineAction({
    type: 'check_in',
    payload: { reservationId, guestName, roomNumber },
    userId: currentUser.id,
    hotelId: currentHotel.id,
  }));
}
```

---

## 📊 Key Metrics Dashboard

```
┌─────────────────────────────────────────────────────────┐
│ Sync Success Rate:     95%  ✅                          │
│ Booking Discrepancies: 1    ⚠️                          │
│ Price Limits Active:   3 rooms                          │
│ Vendors Online:        2/3  ⚠️                          │
│ Parity Mismatches:     2    ⚠️                          │
│ Tenant Violations:     0    ✅                          │
│ Critical Audits:       1    ⚠️                          │
│ Backups Success:       100% ✅                          │
│ RMS Confidence:        85%  ✅                          │
│ Offline Status:        Online ✅                        │
└─────────────────────────────────────────────────────────┘
```

---

## 🔧 Configuration Defaults

```typescript
// All features with default values
const CONFIG = {
  syncQueue: { maxRetries: 5, backoffMultiplier: 2 },
  bookingMonitor: { checkIntervalMinutes: 30 },
  rateShopper: { freshnessThresholdMinutes: 15 },
  priceLimits: { autoClip: true, undoWindowHours: 24 },
  queueResume: { healthCheckIntervalMs: 60000 },
  idempotency: { ttlHours: 24, keyFormat: 'auto' },
  parityChecker: { checkIntervalHours: 6, autoFixThreshold: 5 },
  tenantIsolation: { strictMode: true },
  security: { piiEncryptionEnabled: true, rbacEnabled: true },
  infrastructure: { autoBackupBeforeDeploy: true, canaryPercentage: 10 },
  rms: { autoApply: false, confidenceThreshold: 0.75 },
  offline: { cacheDurationHours: 24, autoSync: true },
};
```

---

## 🛡️ Safety Levels

### Level 1: Basic (Features 1-4) ✅
- Sync monitoring
- Booking comparison
- Rate validation
- Time handling

### Level 2: Advanced (Features 5-8) ✅
- Price protection
- Vendor resilience
- Deduplication
- Auto-fix sync

### Level 3: Enterprise (Features 9-13) ✅
- Multi-tenant security
- Full audit trail
- Infrastructure resilience
- ML guardrails
- Offline support

---

## 🎯 Alert Thresholds

| Metric | Warning | Critical | Action |
|--------|---------|----------|--------|
| Sync failure rate | > 5% | > 10% | Retry all |
| Booking discrepancies | > 1 | > 3 | Investigate |
| Vendor down time | > 5 min | > 15 min | Alert ops |
| Parity mismatches | > 5 | > 10 | Manual review |
| Cross-tenant attempts | > 0 | - | Security review |
| Backup failures | > 0 | - | Immediate fix |
| RMS violations | > 5/day | > 20/day | Adjust guardrails |
| Offline sync lag | > 5 min | > 15 min | Check connection |

---

## 📱 UI Navigation

```
Safety Monitor
├── Overview (13 feature status cards)
├── Price Limits (Feature 5)
│   └── Recent updates, Undo buttons
├── Vendors (Feature 6)
│   └── Health status, Resume actions
├── Parity (Feature 8)
│   └── Mismatches, Fix buttons
├── Tenant (Feature 9)
│   └── Access logs, Context info
├── Security (Feature 10)
│   └── Audit logs, Roles, PII access
├── Infrastructure (Feature 11)
│   └── Backups, PITR, Blue/Green
├── RMS (Feature 12)
│   └── Recommendations, Apply/Reject
└── Offline (Feature 13)
    └── Pending actions, Cached data
```

---

## 🔑 Role Permissions Matrix

| Action | Admin | Manager | Front Desk | Housekeeping | Readonly |
|--------|:-----:|:-------:|:----------:|:------------:|:--------:|
| View Data | ✅ | ✅ | ✅ | ✅ | ✅ |
| Edit Reservations | ✅ | ✅ | ✅ | ❌ | ❌ |
| Change Rates | ✅ | ✅ | ❌ | ❌ | ❌ |
| View PII | ✅ | ✅ | ✅ | ❌ | ❌ |
| Edit PII | ✅ | ❌ | ❌ | ❌ | ❌ |
| Manage Users | ✅ | ❌ | ❌ | ❌ | ❌ |
| View Audit Logs | ✅ | ✅ | ❌ | ❌ | ❌ |
| Export Data | ✅ | ✅ | ❌ | ❌ | ❌ |

---

## 🚨 Emergency Procedures

### Vendor Down
```typescript
// 1. Check vendor health
vendors.find(v => v.vendorId === 'airbnb').status; // 'down'

// 2. Jobs are auto-paused
pausedJobs.filter(j => j.vendorId === 'airbnb'); // [job1, job2]

// 3. Wait for recovery or manual resume
dispatch(resumeJobsForVendor('airbnb'));
```

### Cross-Tenant Access Attempt
```typescript
// 1. Alert triggered
if (tenantIsolation.stats.crossTenantAttempts > 0) {
  // 2. Review access logs
  const violations = accessChecks.filter(c => !c.accessGranted);
  
  // 3. Block user if malicious
  // 4. Notify security team
}
```

### Offline Emergency Check-In
```typescript
// 1. Verify cached reservation
const cached = offline.cachedReservations.find(r => r.id === resId);

// 2. Queue check-in action
dispatch(addOfflineAction({
  type: 'check_in',
  payload: checkInData,
}));

// 3. Will auto-sync when online
// 4. Show user confirmation
toast.success('Check-in queued for sync');
```

---

## 📦 State Selectors

```typescript
// Get all state
const syncQueue = useAppSelector(state => state.syncQueue);
const bookingMonitor = useAppSelector(state => state.bookingMonitor);
const priceLimits = useAppSelector(state => state.priceLimits);
const queueResume = useAppSelector(state => state.queueResume);
const idempotency = useAppSelector(state => state.idempotency);
const parityChecker = useAppSelector(state => state.parityChecker);
const tenantIsolation = useAppSelector(state => state.tenantIsolation);
const security = useAppSelector(state => state.security);
const infrastructure = useAppSelector(state => state.infrastructure);
const rms = useAppSelector(state => state.rms);
const offline = useAppSelector(state => state.offline);

// Get specific stats
const syncSuccessRate = (syncQueue.stats.success / syncQueue.stats.total) * 100;
const pendingDiscrepancies = bookingMonitor.stats.discrepanciesPending;
const vendorsDown = queueResume.stats.vendorsDown;
const pendingFixes = parityChecker.stats.pendingFixes;
```

---

## 🔄 Typical Workflow

```
1. User Login
   ├→ Set tenant context (Feature 9)
   ├→ Check permissions (Feature 10)
   └→ Cache today's data (Feature 13)

2. Rate Update
   ├→ Check price limits (Feature 5)
   ├→ Validate via RMS (Feature 12)
   ├→ Log audit (Feature 10)
   ├→ Sync to CM (Feature 1)
   └→ Allow undo (Feature 5)

3. Sync to Channel Manager
   ├→ Check idempotency (Feature 7)
   ├→ Verify vendor health (Feature 6)
   ├→ Send with retry (Feature 1)
   └→ Run parity check (Feature 8)

4. Offline Operation
   ├→ Detect offline (Feature 13)
   ├→ Use cached data (Feature 13)
   ├→ Queue action (Feature 13)
   └→ Auto-sync online (Feature 13)
```

---

## 📚 Documentation Quick Links

- **Features 1-4**: `/docs/SAFETY-FEATURES-GUIDE.md`
- **Features 5-8**: `/docs/SAFETY-FEATURES-5-8-GUIDE.md`
- **Features 9-13**: `/docs/SAFETY-FEATURES-9-13-GUIDE.md`
- **Complete Summary**: `/docs/summaries/SAFETY-FEATURES-ALL-13-COMPLETE.md`
- **This Card**: `/docs/summaries/SAFETY-FEATURES-QUICK-CARD.md`

---

## 🎓 Learn More

```bash
# View specific feature implementation
cat /store/slices/priceLimitsSlice.ts      # Feature 5
cat /store/slices/tenantIsolationSlice.ts  # Feature 9
cat /store/slices/offlineSlice.ts          # Feature 13

# View UI component
cat /components/SafetyMonitorComplete.tsx  # All 13 features

# View types
cat /types/safety.ts                       # All type definitions
```

---

**Status**: ✅ All 13 Features Implemented  
**Access**: Safety Monitor (top navigation)  
**Support**: See full documentation guides  
**Version**: 1.0 (January 25, 2025)
