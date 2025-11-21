# PMS Integration Testing Guide

## How to Test Real-Time Data Sync

### Test 1: Check-In Updates Dashboard
1. Go to **Front Desk** module
2. Click **Check-In** on an available room
3. Complete check-in process
4. Navigate to **Dashboard**
5. **VERIFY:** Occupied rooms count increases, Available rooms decreases

### Test 2: Rate Update Changes Dashboard ADR
1. Go to **Rates** module  
2. Click **Edit** on any room type
3. Change rate for any channel
4. Save the rate
5. Navigate to **Dashboard**
6. **VERIFY:** Average Daily Rate (ADR) recalculates

### Test 3: Housekeeping Updates Room Status
1. Go to **Housekeeping** module
2. Mark a dirty room as **Clean**
3. Navigate to **Front Desk**
4. **VERIFY:** Room status shows as clean
5. Navigate to **Dashboard**
6. **VERIFY:** Dirty rooms count decreases

### Test 4: Check-Out Creates Housekeeping Task
1. Go to **Front Desk** module
2. Check out a guest
3. Navigate to **Housekeeping**
4. **VERIFY:** New cleaning task appears for that room
5. Navigate to **Dashboard**
6. **VERIFY:** Occupied rooms decreases, Dirty rooms increases

### Test 5: OTA Sync After Rate Change
1. Go to **Rates** module
2. Update any rate
3. **VERIFY:** Toast notification shows "Rate updated and synced to [channel]"
4. **VERIFY:** OTA sync status updates
5. Navigate to **Dashboard**
6. **VERIFY:** ADR reflects new rate

## Current Integration Status

✅ **PMSContext Created** - Centralized state management
✅ **Dashboard Connected** - Using dashboardMetrics from context
✅ **FrontDesk Connected** - Using rooms, guests, check-in/out functions
✅ **Rates Connected** - Using updateRate function with OTA sync
✅ **Housekeeping Connected** - Using rooms and housekeeping tasks

## Known Issues to Fix

⚠️ **Issue 1:** Local state still exists in some components alongside PMSContext
- **Impact:** Some components use local state instead of context
- **Fix Needed:** Remove all local useState for rooms, guests, rates and use only PMSContext

⚠️ **Issue 2:** FrontDesk still uses MOCK_ROOMS constant
- **Impact:** Room grid may not reflect real-time changes
- **Fix Needed:** Update RoomGrid component to use PMSContext rooms

⚠️ **Issue 3:** Rates component has dual state (local + context)
- **Impact:** UI may not update when rates change elsewhere
- **Fix Needed:** Remove roomRates local state, use only pmsRates

⚠️ **Issue 4:** Housekeeping generates mock data instead of using context
- **Impact:** Cleaning tasks may not sync with actual rooms
- **Fix Needed:** Remove mock data generation, use pmsTasks and pmsRooms

## Next Steps

1. **Remove ALL local state** - Components should only read from PMSContext
2. **Update RoomGrid** - Use PMSContext rooms instead of MOCK_ROOMS
3. **Simplify Rates** - Remove duplicate state management
4. **Connect CheckInFlow** - Pass PMSContext functions to child components
5. **Test end-to-end** - Verify all 5 test scenarios work correctly

## Expected Behavior After Full Integration

When you check in a guest:
1. ✅ Room status changes to "occupied" 
2. ✅ Guest added to active guests list
3. ✅ Dashboard occupied rooms +1
4. ✅ Dashboard available rooms -1
5. ✅ Reservation status updates to "confirmed"
6. ✅ Audit log entry created
7. ✅ Toast notification appears

When you update a rate:
1. ✅ Rate stored in PMSContext
2. ✅ OTA sync triggered (2 second delay)
3. ✅ Dashboard ADR recalculates
4. ✅ All OTA channels show "synced"
5. ✅ Audit log entry created
6. ✅ Toast notification appears

When you mark room as clean:
1. ✅ Room housekeeping status updates
2. ✅ Housekeeping task marked complete
3. ✅ Front Desk sees clean status
4. ✅ Dashboard dirty rooms -1
5. ✅ If vacant, dashboard available rooms +1
6. ✅ Audit log entry created
7. ✅ Toast notification appears
