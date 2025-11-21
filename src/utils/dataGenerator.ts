// Utility to generate realistic hotel data for a full year
type GenRoom = { number: string; type: string; floor: number; baseRate: number; status: 'occupied' | 'available' };

export const generateYearlyHotelData = (hotelId: string, totalRooms: number = 30) => {
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();
  
  // Guest names pool
  const guestNames = [
    'John Smith', 'Sarah Johnson', 'Mike Wilson', 'Emily Davis', 'Robert Brown',
    'Lisa Anderson', 'David Miller', 'Jennifer Garcia', 'Christopher Martinez', 'Amanda Taylor',
    'Matthew Thomas', 'Ashley Rodriguez', 'Daniel Jackson', 'Jessica White', 'James Lee',
    'Nicole Thompson', 'Ryan Adams', 'Stephanie Clark', 'Kevin Turner', 'Michelle Hall',
    'Brian Walker', 'Kimberly Young', 'Jason Allen', 'Melissa King', 'Andrew Wright',
    'Laura Hill', 'Mark Green', 'Rachel Evans', 'Steven Baker', 'Amy Scott'
  ];

  // Booking sources with realistic distribution
  const bookingSources = [
    { name: 'Booking.com', weight: 35, color: 'blue' },
    { name: 'Expedia', weight: 25, color: 'orange' },
    { name: 'Direct Website', weight: 20, color: 'green' },
    { name: 'Walk-ins', weight: 12, color: 'purple' },
    { name: 'Hotels.com', weight: 8, color: 'red' }
  ];

  // Room types for 30-room hotel
  const roomTypes = [
    { type: 'Standard King', count: 10, baseRate: 120 },
    { type: 'Standard Queen', count: 8, baseRate: 110 },
    { type: 'Deluxe Double', count: 6, baseRate: 150 },
    { type: 'Family Suite', count: 4, baseRate: 280 },
    { type: 'Pet-Friendly', count: 2, baseRate: 135 }
  ];

  // Generate rooms
  const rooms: GenRoom[] = [];
  let roomNumber = 101;
  
  roomTypes.forEach(roomType => {
    for (let i = 0; i < roomType.count; i++) {
      rooms.push({
        number: roomNumber.toString(),
        type: roomType.type,
        floor: Math.floor(roomNumber / 100),
        baseRate: roomType.baseRate,
        status: Math.random() < 0.6 ? 'occupied' : 'available'
      });
      roomNumber++;
      if (roomNumber % 100 > 30) {
        roomNumber = Math.floor(roomNumber / 100 + 1) * 100 + 1;
      }
    }
  });

  // Generate monthly data for the year
  const monthlyData = [];
  for (let month = 0; month < 12; month++) {
    const daysInMonth = new Date(currentYear, month + 1, 0).getDate();
    const isCurrentMonth = month === currentMonth;
    
    // Seasonal occupancy patterns
    let occupancyMultiplier = 1.0;
    if (month >= 5 && month <= 8) occupancyMultiplier = 1.3; // Summer high season
    if (month === 11 || month === 0) occupancyMultiplier = 1.5; // Winter holidays
    if (month >= 1 && month <= 3) occupancyMultiplier = 0.7; // Low season
    
    const baseOccupancy = 0.65;
    const monthOccupancy = Math.min(0.95, baseOccupancy * occupancyMultiplier);
    
    const roomsSold = Math.floor(totalRooms * daysInMonth * monthOccupancy);
    const averageRate = 180 + (Math.random() - 0.5) * 60; // $150-210 average
    const revenue = roomsSold * averageRate;
    
    // Generate booking source distribution
    const sourceBreakdown: Record<string, number> = {};
    bookingSources.forEach(source => {
      const bookings = Math.floor(roomsSold * (source.weight / 100) * (0.8 + Math.random() * 0.4));
      sourceBreakdown[source.name] = bookings;
    });
    
    monthlyData.push({
      month: month,
      year: currentYear,
      monthName: new Date(currentYear, month).toLocaleDateString('en-US', { month: 'long' }),
      roomsSold,
      revenue: Math.round(revenue),
      occupancyRate: Math.round(monthOccupancy * 100 * 10) / 10,
      averageRate: Math.round(averageRate),
      sourceBreakdown,
      walkIns: sourceBreakdown['Walk-ins'] || 0,
      onlineReservations:
        Object.values(sourceBreakdown).reduce((a: number, b: number) => a + b, 0) -
        (sourceBreakdown['Walk-ins'] || 0),
      groupBookings: Math.floor(Math.random() * 15) + 5,
      corporateBookings: Math.floor(Math.random() * 25) + 10
    });
  }

  // Generate current day data
  const today = new Date().toISOString().split('T')[0];
  const currentMonthData = monthlyData[currentMonth];
  
  const todaysOccupancy = Math.floor(totalRooms * 0.6); // 60% occupied
  const expectedCheckins = Math.floor(Math.random() * 8) + 4; // 4-12 check-ins
  const expectedCheckouts = Math.floor(Math.random() * 6) + 3; // 3-9 check-outs
  const dirtyRooms = Math.floor(Math.random() * 5) + 3; // 3-8 dirty rooms
  const maintenanceRooms = Math.floor(Math.random() * 3) + 1; // 1-3 maintenance
  
  // Generate reservations for current month
  const reservations = [];
  const startDate = new Date(currentYear, currentMonth, 1);
  const endDate = new Date(currentYear, currentMonth + 1, 0);
  
  for (let i = 0; i < currentMonthData.roomsSold / 30; i++) {
    const checkInDate = new Date(startDate.getTime() + Math.random() * (endDate.getTime() - startDate.getTime()));
    const nights = Math.floor(Math.random() * 4) + 1; // 1-4 nights
    const checkOutDate = new Date(checkInDate.getTime() + nights * 24 * 60 * 60 * 1000);
    
    const guestName = guestNames[Math.floor(Math.random() * guestNames.length)];
    const source = bookingSources[Math.floor(Math.random() * bookingSources.length)];
    const room = rooms[Math.floor(Math.random() * rooms.length)];
    const adults = Math.floor(Math.random() * 3) + 1;
    const children = Math.random() < 0.3 ? Math.floor(Math.random() * 2) + 1 : 0;
    
    let status = 'confirmed';
    if (checkInDate < new Date()) {
      status = checkOutDate < new Date() ? 'checked-out' : 'checked-in';
    }
    
    reservations.push({
      id: `RES${String(i + 1).padStart(3, '0')}`,
      guestName,
      email: `${guestName.toLowerCase().replace(' ', '.')}@email.com`,
      phone: `+1-555-${String(Math.floor(Math.random() * 9000) + 1000)}`,
      room: room.number,
      roomType: room.type,
      checkIn: checkInDate.toISOString().split('T')[0],
      checkOut: checkOutDate.toISOString().split('T')[0],
      nights,
      adults,
      children,
      status,
      source: source.name,
      rate: Math.round(room.baseRate * (0.8 + Math.random() * 0.4)),
      totalAmount: Math.round(room.baseRate * nights * (0.8 + Math.random() * 0.4)),
      paymentStatus: Math.random() < 0.95 ? 'paid' : 'pending',
      created: new Date(checkInDate.getTime() - Math.random() * 14 * 24 * 60 * 60 * 1000).toISOString()
    });
  }

  // Generate housekeeping staff data
  const housekeepingStaff = [
    {
      id: 'HK001',
      name: 'Maria Garcia',
      position: 'Head Housekeeper',
      loginTime: '08:00',
      logoutTime: '16:00',
      breakDuration: 60,
      isActive: true,
      roomsAssigned: rooms.slice(0, 15).map(r => r.number),
      roomsCompleted: rooms.slice(0, 12).map(r => r.number),
      performance: 95
    },
    {
      id: 'HK002',
      name: 'Ana Rodriguez',
      position: 'Housekeeper',
      loginTime: '08:30',
      logoutTime: '16:30',
      breakDuration: 60,
      isActive: true,
      roomsAssigned: rooms.slice(15, 30).map(r => r.number),
      roomsCompleted: rooms.slice(15, 27).map(r => r.number),
      performance: 88
    }
  ];

  return {
    hotelId,
    totalRooms,
    rooms,
    currentOccupancy: todaysOccupancy,
    availableRooms: totalRooms - todaysOccupancy,
    expectedCheckins,
    expectedCheckouts,
    dirtyRooms,
    maintenanceRooms,
    averageDailyRate: currentMonthData.averageRate,
    occupancyRate: (todaysOccupancy / totalRooms) * 100,
    monthlyData,
    yearlyData: monthlyData,
    reservations,
    todaysRevenue: Math.round(todaysOccupancy * currentMonthData.averageRate),
    housekeepingStaff,
    bookingSources,
    today
  };
};

// Helper function to get random element from array
export const getRandomElement = <T,>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)]!;
};

// Helper function to generate realistic booking source distribution
export const generateBookingSourceData = (totalBookings: number) => {
  const sources = [
    { name: 'Booking.com', percentage: 35 },
    { name: 'Expedia', percentage: 25 },
    { name: 'Direct Website', percentage: 20 },
    { name: 'Walk-ins', percentage: 12 },
    { name: 'Hotels.com', percentage: 8 }
  ];
  
  return sources.map(source => ({
    ...source,
    bookings: Math.floor(totalBookings * (source.percentage / 100))
  }));
};