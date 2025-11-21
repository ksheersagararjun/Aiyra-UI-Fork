import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Checkbox } from './ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { generateYearlyHotelData } from '../utils/dataGenerator';
import { toast } from 'sonner';
import { 
  BarChart3,
  PieChart,
  TrendingUp,
  Download,
  Calendar,
  DollarSign,
  Users,
  Bed,
  ArrowUp,
  ArrowDown,
  Settings,
  Edit,
  Save,
  Wifi,
  Globe,
  Building,
  LineChart,
  Activity,
  FileText,
  Filter,
  Receipt,
  BookOpen,
  CreditCard
} from 'lucide-react';
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Cell,
  Pie,
  BarChart as RechartsBarChart,
  Bar
} from 'recharts';

interface ReportsProps {
  hotelData?: any;
}

// Detailed Reports Component
function DetailedReportsView() {
  const [reportType, setReportType] = useState('daily');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth().toString());
  const [selectedYear, setSelectedYear] = useState('2025');

  // Generate Daily Report Data (Room by Room for Single Day)
  const generateDailyReport = () => {
    const totalRooms = 40;
    const roomsOccupied = 32;
    const roomData = [];
    
    // Guest names pool
    const guestNames = [
      'John Smith', 'Emma Wilson', 'Michael Brown', 'Sarah Davis', 'Robert Taylor',
      'Lisa Anderson', 'James Miller', 'Jennifer Garcia', 'David Martinez', 'Maria Rodriguez',
      'William Johnson', 'Patricia Lee', 'Richard White', 'Linda Harris', 'Thomas Clark',
      'Barbara Lewis', 'Christopher Walker', 'Nancy Hall', 'Daniel Allen', 'Karen Young',
      'Matthew King', 'Betty Wright', 'Anthony Lopez', 'Sandra Hill', 'Mark Scott',
      'Ashley Green', 'Donald Adams', 'Donna Baker', 'Steven Nelson', 'Carol Carter',
      'Paul Mitchell', 'Michelle Perez', 'Andrew Roberts', 'Emily Turner'
    ];
    
    for (let i = 1; i <= totalRooms; i++) {
      const roomNumber = 100 + i;
      const isOccupied = i <= roomsOccupied;
      
      if (isOccupied) {
        const baseRent = 120 + Math.random() * 180; // $120 - $300 per room
        const discount = baseRent * (Math.random() * 0.15); // 0-15% discount
        const netRent = baseRent - discount;
        const occupancyTax = netRent * 0.12;
        const occupancyTaxExempt = occupancyTax * (Math.random() < 0.2 ? 0.1 : 0); // 20% chance of exemption
        
        // Payment method (one per room)
        const paymentRandom = Math.random();
        let cash = 0, card = 0, check = 0, other = 0;
        
        if (paymentRandom < 0.75) {
          card = baseRent;
        } else if (paymentRandom < 0.90) {
          cash = baseRent;
        } else if (paymentRandom < 0.97) {
          check = baseRent;
        } else {
          other = baseRent;
        }
        
        roomData.push({
          roomNumber: roomNumber,
          guestName: guestNames[Math.floor(Math.random() * guestNames.length)],
          status: 'Occupied',
          rent: baseRent.toFixed(2),
          discount: discount.toFixed(2),
          occupancyTax: occupancyTax.toFixed(2),
          occupancyTaxExempt: occupancyTaxExempt.toFixed(2),
          cash: cash.toFixed(2),
          check: check.toFixed(2),
          card: card.toFixed(2),
          other: other.toFixed(2),
          totalPayment: baseRent.toFixed(2)
        });
      } else {
        roomData.push({
          roomNumber: roomNumber,
          guestName: '-',
          status: 'Vacant',
          rent: '0.00',
          discount: '0.00',
          occupancyTax: '0.00',
          occupancyTaxExempt: '0.00',
          cash: '0.00',
          check: '0.00',
          card: '0.00',
          other: '0.00',
          totalPayment: '0.00'
        });
      }
    }
    
    return {
      date: new Date(selectedDate).toLocaleDateString(),
      roomData: roomData,
      roomsOccupied: roomsOccupied,
      totalRooms: totalRooms,
      occupancyRate: ((roomsOccupied / totalRooms) * 100).toFixed(1),
      checkIns: 8,
      checkOuts: 6
    };
  };

  // Generate Monthly Reports Data (Day-by-Day for selected month)
  const generateMonthlyReport = () => {
    const year = parseInt(selectedYear);
    const month = parseInt(selectedMonth);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const dailyData = [];
    
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const baseRent = 8000 + Math.random() * 4000;
      const discount = baseRent * (0.05 + Math.random() * 0.1);
      const occupancyTax = (baseRent - discount) * 0.12;
      const cash = baseRent * (0.15 + Math.random() * 0.1);
      const card = baseRent * (0.7 + Math.random() * 0.1);
      const check = baseRent * (0.05 + Math.random() * 0.05);
      const other = baseRent - cash - card - check;
      
      dailyData.push({
        date: date.toLocaleDateString(),
        day: day,
        rent: baseRent.toFixed(2),
        discount: discount.toFixed(2),
        occupancyTax: occupancyTax.toFixed(2),
        occupancyTaxExempt: (occupancyTax * 0.1).toFixed(2),
        cash: cash.toFixed(2),
        check: check.toFixed(2),
        card: card.toFixed(2),
        other: other.toFixed(2),
        totalPayment: baseRent.toFixed(2)
      });
    }
    
    return dailyData;
  };

  // Generate Yearly Report Data (Month-by-Month breakdown)
  const generateYearlyReport = () => {
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return months.map((month, idx) => {
      const baseRent = 280000 + Math.random() * 60000;
      const discount = baseRent * 0.08;
      const occupancyTax = (baseRent - discount) * 0.12;
      const cash = baseRent * 0.18;
      const card = baseRent * 0.72;
      const check = baseRent * 0.06;
      const other = baseRent * 0.04;
      
      return {
        month: month,
        rent: baseRent.toFixed(2),
        discount: discount.toFixed(2),
        occupancyTax: occupancyTax.toFixed(2),
        occupancyTaxExempt: (occupancyTax * 0.1).toFixed(2),
        cash: cash.toFixed(2),
        check: check.toFixed(2),
        card: card.toFixed(2),
        other: other.toFixed(2),
        totalPayment: baseRent.toFixed(2)
      };
    });
  };

  // Generate YTD Performance Comparison Data
  const generateYTDComparison = () => {
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const currentMonth = new Date().getMonth(); // Up to current month for YTD
    
    return months.slice(0, currentMonth + 1).map((month, idx) => {
      // Revenue comparison
      const revenue2025 = 280000 + Math.random() * 60000;
      const revenue2024 = 260000 + Math.random() * 50000;
      const revenueChange = ((revenue2025 - revenue2024) / revenue2024 * 100).toFixed(1);
      
      // Occupancy Rate comparison
      const occupancy2025 = 75 + Math.random() * 15;
      const occupancy2024 = 72 + Math.random() * 12;
      const occupancyChange = (occupancy2025 - occupancy2024).toFixed(1);
      
      // ADR comparison
      const adr2025 = 180 + Math.random() * 40;
      const adr2024 = 170 + Math.random() * 35;
      const adrChange = ((adr2025 - adr2024) / adr2024 * 100).toFixed(1);
      
      // RevPAR comparison
      const revpar2025 = (adr2025 * occupancy2025) / 100;
      const revpar2024 = (adr2024 * occupancy2024) / 100;
      const revparChange = ((revpar2025 - revpar2024) / revpar2024 * 100).toFixed(1);
      
      return {
        month: month,
        revenue2025: revenue2025.toFixed(2),
        revenue2024: revenue2024.toFixed(2),
        revenueChange: revenueChange,
        occupancy2025: occupancy2025.toFixed(1),
        occupancy2024: occupancy2024.toFixed(1),
        occupancyChange: occupancyChange,
        adr2025: adr2025.toFixed(2),
        adr2024: adr2024.toFixed(2),
        adrChange: adrChange,
        revpar2025: revpar2025.toFixed(2),
        revpar2024: revpar2024.toFixed(2),
        revparChange: revparChange
      };
    });
  };

  // Generate Ledger Data
  const generateLedgerData = () => {
    return {
      guestLedger: [
        { guestName: 'John Smith', roomNo: '101', checkIn: '2025-01-08', checkOut: '2025-01-10', charges: 580, payments: 580, balance: 0, status: 'Paid' },
        { guestName: 'Emma Wilson', roomNo: '205', checkIn: '2025-01-09', checkOut: '2025-01-12', charges: 870, payments: 870, balance: 0, status: 'Paid' },
        { guestName: 'Michael Brown', roomNo: '312', checkIn: '2025-01-09', checkOut: '2025-01-11', charges: 640, payments: 320, balance: 320, status: 'Pending' },
        { guestName: 'Sarah Davis', roomNo: '418', checkIn: '2025-01-10', checkOut: '2025-01-13', charges: 960, payments: 0, balance: 960, status: 'Pending' }
      ],
      cityLedger: [
        { company: 'Tech Corp Inc.', invoiceNo: 'INV-2025-001', date: '2025-01-05', amount: 4500, paid: 4500, balance: 0, status: 'Paid' },
        { company: 'Marketing Solutions', invoiceNo: 'INV-2025-002', date: '2025-01-07', amount: 3200, paid: 0, balance: 3200, status: 'Overdue' },
        { company: 'Design Studio LLC', invoiceNo: 'INV-2025-003', date: '2025-01-08', amount: 2800, paid: 1400, balance: 1400, status: 'Partial' }
      ],
      advanceDeposits: [
        { guestName: 'Robert Taylor', bookingId: 'BK-2025-156', depositDate: '2025-01-05', amount: 500, checkInDate: '2025-01-15', status: 'Active' },
        { guestName: 'Lisa Anderson', bookingId: 'BK-2025-189', depositDate: '2025-01-07', amount: 750, checkInDate: '2025-01-18', status: 'Active' },
        { guestName: 'James Miller', bookingId: 'BK-2025-201', depositDate: '2025-01-08', amount: 600, checkInDate: '2025-01-20', status: 'Active' }
      ]
    };
  };

  const dailyReport = generateDailyReport();
  const monthlyReportData = generateMonthlyReport();
  const yearlyReport = generateYearlyReport();
  const ytdComparison = generateYTDComparison();
  const ledgerData = generateLedgerData();

  const handleExport = (format: 'pdf' | 'excel' | string) => {
    toast.success(`Exporting ${reportType} report as ${format.toUpperCase()}`, {
      description: 'Your report will be downloaded shortly...'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2" style={{ color: 'var(--foreground)' }}>
            <FileText className="h-5 w-5" style={{ color: 'var(--accent)' }} />
            <span>Detailed Financial & Operational Reports</span>
          </CardTitle>
          <CardDescription style={{ color: 'var(--muted-foreground)' }}>
            Generate and export detailed tabular reports for accounting and operational analysis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div>
                <Label style={{ color: 'var(--foreground)' }}>Report Type</Label>
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger className="w-48 mt-2 rounded-lg" style={{ border: '1px solid var(--border)' }}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily Report</SelectItem>
                    <SelectItem value="monthly">Monthly Report</SelectItem>
                    <SelectItem value="yearly">Yearly Report</SelectItem>
                    <SelectItem value="ytd">Yearly Performance & YTD Comparison</SelectItem>
                    <SelectItem value="ledger">Ledger Reports</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {reportType === 'daily' && (
                <div>
                  <Label style={{ color: 'var(--foreground)' }}>Select Date</Label>
                  <Input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="mt-2 rounded-lg"
                    style={{ border: '1px solid var(--border)' }}
                  />
                </div>
              )}

              {reportType === 'monthly' && (
                <>
                  <div>
                    <Label style={{ color: 'var(--foreground)' }}>Month</Label>
                    <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                      <SelectTrigger className="w-40 mt-2 rounded-lg" style={{ border: '1px solid var(--border)' }}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map((month, idx) => (
                          <SelectItem key={idx} value={idx.toString()}>{month}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label style={{ color: 'var(--foreground)' }}>Year</Label>
                    <Select value={selectedYear} onValueChange={setSelectedYear}>
                      <SelectTrigger className="w-32 mt-2 rounded-lg" style={{ border: '1px solid var(--border)' }}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2023">2023</SelectItem>
                        <SelectItem value="2024">2024</SelectItem>
                        <SelectItem value="2025">2025</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </>
              )}

              {(reportType === 'yearly' || reportType === 'ytd') && (
                <div>
                  <Label style={{ color: 'var(--foreground)' }}>Year</Label>
                  <Select value={selectedYear} onValueChange={setSelectedYear}>
                    <SelectTrigger className="w-32 mt-2 rounded-lg" style={{ border: '1px solid var(--border)' }}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2023">2023</SelectItem>
                      <SelectItem value="2024">2024</SelectItem>
                      <SelectItem value="2025">2025</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>

            <div className="flex space-x-2">
              <Button 
                variant="outline"
                className="rounded-lg"
                style={{ borderColor: 'var(--border)' }}
                onClick={() => handleExport('pdf')}
              >
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
              <Button 
                className="rounded-lg"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}
                onClick={() => handleExport('excel')}
              >
                <Download className="h-4 w-4 mr-2" />
                Export Excel
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Daily Report - Room by Room */}
      {reportType === 'daily' && (
        <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
          <CardHeader>
            <CardTitle style={{ color: 'var(--foreground)' }}>Daily Financial Report - Room by Room</CardTitle>
            <CardDescription style={{ color: 'var(--muted-foreground)' }}>
              Complete financial breakdown by room for {dailyReport.date}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <Card style={{ backgroundColor: 'var(--muted)', border: '1px solid var(--border)' }}>
                <CardContent className="p-4">
                  <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Total Revenue</div>
                  <div className="text-2xl font-bold mt-1" style={{ color: 'var(--accent)' }}>
                    ${dailyReport.roomData.reduce((sum, room) => sum + parseFloat(room.totalPayment), 0).toLocaleString()}
                  </div>
                </CardContent>
              </Card>
              <Card style={{ backgroundColor: 'var(--muted)', border: '1px solid var(--border)' }}>
                <CardContent className="p-4">
                  <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Occupancy Rate</div>
                  <div className="text-2xl font-bold mt-1" style={{ color: 'var(--accent)' }}>
                    {dailyReport.occupancyRate}%
                  </div>
                  <div className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>
                    {dailyReport.roomsOccupied}/{dailyReport.totalRooms} rooms
                  </div>
                </CardContent>
              </Card>
              <Card style={{ backgroundColor: 'var(--muted)', border: '1px solid var(--border)' }}>
                <CardContent className="p-4">
                  <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Check-Ins</div>
                  <div className="text-2xl font-bold mt-1" style={{ color: 'var(--accent)' }}>
                    {dailyReport.checkIns}
                  </div>
                </CardContent>
              </Card>
              <Card style={{ backgroundColor: 'var(--muted)', border: '1px solid var(--border)' }}>
                <CardContent className="p-4">
                  <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Check-Outs</div>
                  <div className="text-2xl font-bold mt-1" style={{ color: 'var(--accent)' }}>
                    {dailyReport.checkOuts}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Room by Room Table */}
            <div className="border rounded-lg overflow-hidden" style={{ borderColor: 'var(--border)' }}>
              <Table>
                <TableHeader>
                  <TableRow style={{ backgroundColor: 'var(--muted)' }}>
                    <TableHead style={{ color: 'var(--foreground)' }}>Room</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Guest Name</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Status</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Rent</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Discount</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Occ. Tax</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Tax Exempt</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Cash</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Check</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Card</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Other</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {dailyReport.roomData.map((room, idx) => (
                    <TableRow 
                      key={idx} 
                      style={{ 
                        borderColor: 'var(--border)',
                        backgroundColor: room.status === 'Vacant' ? 'var(--muted)' : 'transparent',
                        opacity: room.status === 'Vacant' ? 0.6 : 1
                      }}
                    >
                      <TableCell className="font-medium" style={{ color: 'var(--foreground)' }}>
                        {room.roomNumber}
                      </TableCell>
                      <TableCell style={{ color: 'var(--foreground)' }}>
                        {room.guestName}
                      </TableCell>
                      <TableCell>
                        <Badge style={{ 
                          backgroundColor: room.status === 'Occupied' ? 'var(--success)' : 'var(--muted-foreground)',
                          color: 'white',
                          fontSize: '10px'
                        }}>
                          {room.status}
                        </Badge>
                      </TableCell>
                      <TableCell style={{ color: room.status === 'Occupied' ? 'var(--accent)' : 'var(--muted-foreground)' }}>
                        ${parseFloat(room.rent).toLocaleString()}
                      </TableCell>
                      <TableCell style={{ color: 'var(--muted-foreground)' }}>
                        ${parseFloat(room.discount).toLocaleString()}
                      </TableCell>
                      <TableCell style={{ color: 'var(--muted-foreground)' }}>
                        ${parseFloat(room.occupancyTax).toLocaleString()}
                      </TableCell>
                      <TableCell style={{ color: 'var(--muted-foreground)' }}>
                        ${parseFloat(room.occupancyTaxExempt).toLocaleString()}
                      </TableCell>
                      <TableCell style={{ color: 'var(--muted-foreground)' }}>
                        ${parseFloat(room.cash).toLocaleString()}
                      </TableCell>
                      <TableCell style={{ color: 'var(--muted-foreground)' }}>
                        ${parseFloat(room.check).toLocaleString()}
                      </TableCell>
                      <TableCell style={{ color: 'var(--muted-foreground)' }}>
                        ${parseFloat(room.card).toLocaleString()}
                      </TableCell>
                      <TableCell style={{ color: 'var(--muted-foreground)' }}>
                        ${parseFloat(room.other).toLocaleString()}
                      </TableCell>
                      <TableCell className="font-bold" style={{ color: room.status === 'Occupied' ? 'var(--accent)' : 'var(--muted-foreground)' }}>
                        ${parseFloat(room.totalPayment).toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                  {/* Total Row */}
                  <TableRow style={{ borderColor: 'var(--border)', backgroundColor: 'var(--accent-light)' }}>
                    <TableCell className="font-bold" colSpan={3} style={{ color: 'var(--foreground)' }}>
                      TOTAL ({dailyReport.roomsOccupied} Occupied Rooms)
                    </TableCell>
                    <TableCell className="font-bold" style={{ color: 'var(--accent)' }}>
                      ${dailyReport.roomData.reduce((sum, room) => sum + parseFloat(room.rent), 0).toLocaleString()}
                    </TableCell>
                    <TableCell className="font-bold" style={{ color: 'var(--error)' }}>
                      ${dailyReport.roomData.reduce((sum, room) => sum + parseFloat(room.discount), 0).toLocaleString()}
                    </TableCell>
                    <TableCell className="font-bold" style={{ color: 'var(--foreground)' }}>
                      ${dailyReport.roomData.reduce((sum, room) => sum + parseFloat(room.occupancyTax), 0).toLocaleString()}
                    </TableCell>
                    <TableCell className="font-bold" style={{ color: 'var(--foreground)' }}>
                      ${dailyReport.roomData.reduce((sum, room) => sum + parseFloat(room.occupancyTaxExempt), 0).toLocaleString()}
                    </TableCell>
                    <TableCell className="font-bold" style={{ color: 'var(--foreground)' }}>
                      ${dailyReport.roomData.reduce((sum, room) => sum + parseFloat(room.cash), 0).toLocaleString()}
                    </TableCell>
                    <TableCell className="font-bold" style={{ color: 'var(--foreground)' }}>
                      ${dailyReport.roomData.reduce((sum, room) => sum + parseFloat(room.check), 0).toLocaleString()}
                    </TableCell>
                    <TableCell className="font-bold" style={{ color: 'var(--foreground)' }}>
                      ${dailyReport.roomData.reduce((sum, room) => sum + parseFloat(room.card), 0).toLocaleString()}
                    </TableCell>
                    <TableCell className="font-bold" style={{ color: 'var(--foreground)' }}>
                      ${dailyReport.roomData.reduce((sum, room) => sum + parseFloat(room.other), 0).toLocaleString()}
                    </TableCell>
                    <TableCell className="font-bold text-lg" style={{ color: 'var(--accent)' }}>
                      ${dailyReport.roomData.reduce((sum, room) => sum + parseFloat(room.totalPayment), 0).toLocaleString()}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Monthly Report - Day by Day */}
      {reportType === 'monthly' && monthlyReportData && (
        <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
          <CardHeader>
            <CardTitle style={{ color: 'var(--foreground)' }}>
              Monthly Financial Report - {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][parseInt(selectedMonth)]} {selectedYear}
            </CardTitle>
            <CardDescription style={{ color: 'var(--muted-foreground)' }}>
              Day-by-day financial breakdown for the entire month
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <Card style={{ backgroundColor: 'var(--muted)', border: '1px solid var(--border)' }}>
                <CardContent className="p-4">
                  <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Total Revenue</div>
                  <div className="text-2xl font-bold mt-1" style={{ color: 'var(--accent)' }}>
                    ${monthlyReportData.reduce((sum, day) => sum + parseFloat(day.totalPayment), 0).toLocaleString()}
                  </div>
                </CardContent>
              </Card>
              <Card style={{ backgroundColor: 'var(--muted)', border: '1px solid var(--border)' }}>
                <CardContent className="p-4">
                  <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Total Rent</div>
                  <div className="text-2xl font-bold mt-1" style={{ color: 'var(--accent)' }}>
                    ${monthlyReportData.reduce((sum, day) => sum + parseFloat(day.rent), 0).toLocaleString()}
                  </div>
                </CardContent>
              </Card>
              <Card style={{ backgroundColor: 'var(--muted)', border: '1px solid var(--border)' }}>
                <CardContent className="p-4">
                  <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Total Discounts</div>
                  <div className="text-2xl font-bold mt-1" style={{ color: 'var(--error)' }}>
                    ${monthlyReportData.reduce((sum, day) => sum + parseFloat(day.discount), 0).toLocaleString()}
                  </div>
                </CardContent>
              </Card>
              <Card style={{ backgroundColor: 'var(--muted)', border: '1px solid var(--border)' }}>
                <CardContent className="p-4">
                  <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Total Tax</div>
                  <div className="text-2xl font-bold mt-1" style={{ color: 'var(--accent)' }}>
                    ${monthlyReportData.reduce((sum, day) => sum + parseFloat(day.occupancyTax), 0).toLocaleString()}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Day by Day Table */}
            <div className="border rounded-lg overflow-hidden" style={{ borderColor: 'var(--border)' }}>
              <Table>
                <TableHeader>
                  <TableRow style={{ backgroundColor: 'var(--muted)' }}>
                    <TableHead style={{ color: 'var(--foreground)' }}>Date</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Rent</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Discount</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Occ. Tax</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Tax Exempt</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Cash</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Check</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Card</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Other</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {monthlyReportData.map((dayData, idx) => (
                    <TableRow key={idx} style={{ borderColor: 'var(--border)' }}>
                      <TableCell className="font-medium" style={{ color: 'var(--foreground)' }}>{dayData.date}</TableCell>
                      <TableCell style={{ color: 'var(--accent)' }}>${parseFloat(dayData.rent).toLocaleString()}</TableCell>
                      <TableCell style={{ color: 'var(--muted-foreground)' }}>${parseFloat(dayData.discount).toLocaleString()}</TableCell>
                      <TableCell style={{ color: 'var(--muted-foreground)' }}>${parseFloat(dayData.occupancyTax).toLocaleString()}</TableCell>
                      <TableCell style={{ color: 'var(--muted-foreground)' }}>${parseFloat(dayData.occupancyTaxExempt).toLocaleString()}</TableCell>
                      <TableCell style={{ color: 'var(--muted-foreground)' }}>${parseFloat(dayData.cash).toLocaleString()}</TableCell>
                      <TableCell style={{ color: 'var(--muted-foreground)' }}>${parseFloat(dayData.check).toLocaleString()}</TableCell>
                      <TableCell style={{ color: 'var(--muted-foreground)' }}>${parseFloat(dayData.card).toLocaleString()}</TableCell>
                      <TableCell style={{ color: 'var(--muted-foreground)' }}>${parseFloat(dayData.other).toLocaleString()}</TableCell>
                      <TableCell className="font-bold" style={{ color: 'var(--accent)' }}>${parseFloat(dayData.totalPayment).toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                  {/* Total Row */}
                  <TableRow style={{ borderColor: 'var(--border)', backgroundColor: 'var(--accent-light)' }}>
                    <TableCell className="font-bold" style={{ color: 'var(--foreground)' }}>TOTAL</TableCell>
                    <TableCell className="font-bold" style={{ color: 'var(--accent)' }}>
                      ${monthlyReportData.reduce((sum, day) => sum + parseFloat(day.rent), 0).toLocaleString()}
                    </TableCell>
                    <TableCell className="font-bold" style={{ color: 'var(--error)' }}>
                      ${monthlyReportData.reduce((sum, day) => sum + parseFloat(day.discount), 0).toLocaleString()}
                    </TableCell>
                    <TableCell className="font-bold" style={{ color: 'var(--foreground)' }}>
                      ${monthlyReportData.reduce((sum, day) => sum + parseFloat(day.occupancyTax), 0).toLocaleString()}
                    </TableCell>
                    <TableCell className="font-bold" style={{ color: 'var(--foreground)' }}>
                      ${monthlyReportData.reduce((sum, day) => sum + parseFloat(day.occupancyTaxExempt), 0).toLocaleString()}
                    </TableCell>
                    <TableCell className="font-bold" style={{ color: 'var(--foreground)' }}>
                      ${monthlyReportData.reduce((sum, day) => sum + parseFloat(day.cash), 0).toLocaleString()}
                    </TableCell>
                    <TableCell className="font-bold" style={{ color: 'var(--foreground)' }}>
                      ${monthlyReportData.reduce((sum, day) => sum + parseFloat(day.check), 0).toLocaleString()}
                    </TableCell>
                    <TableCell className="font-bold" style={{ color: 'var(--foreground)' }}>
                      ${monthlyReportData.reduce((sum, day) => sum + parseFloat(day.card), 0).toLocaleString()}
                    </TableCell>
                    <TableCell className="font-bold" style={{ color: 'var(--foreground)' }}>
                      ${monthlyReportData.reduce((sum, day) => sum + parseFloat(day.other), 0).toLocaleString()}
                    </TableCell>
                    <TableCell className="font-bold text-lg" style={{ color: 'var(--accent)' }}>
                      ${monthlyReportData.reduce((sum, day) => sum + parseFloat(day.totalPayment), 0).toLocaleString()}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Yearly Report (Month-by-Month Breakdown) */}
      {reportType === 'yearly' && (
        <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
          <CardHeader>
            <CardTitle style={{ color: 'var(--foreground)' }}>Yearly Financial Report - {selectedYear}</CardTitle>
            <CardDescription style={{ color: 'var(--muted-foreground)' }}>
              Month-by-month breakdown for the entire year
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border rounded-lg overflow-hidden" style={{ borderColor: 'var(--border)' }}>
              <Table>
                <TableHeader>
                  <TableRow style={{ backgroundColor: 'var(--muted)' }}>
                    <TableHead style={{ color: 'var(--foreground)' }}>Month</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Rent</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Discount</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Occ. Tax</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Cash</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Card</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Check</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Other</TableHead>
                    <TableHead style={{ color: 'var(--foreground)' }}>Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {yearlyReport.map((report, idx) => (
                    <TableRow key={idx} style={{ borderColor: 'var(--border)' }}>
                      <TableCell className="font-medium" style={{ color: 'var(--foreground)' }}>{report.month}</TableCell>
                      <TableCell style={{ color: 'var(--accent)' }}>${parseFloat(report.rent).toLocaleString()}</TableCell>
                      <TableCell style={{ color: 'var(--muted-foreground)' }}>${parseFloat(report.discount).toLocaleString()}</TableCell>
                      <TableCell style={{ color: 'var(--muted-foreground)' }}>${parseFloat(report.occupancyTax).toLocaleString()}</TableCell>
                      <TableCell style={{ color: 'var(--muted-foreground)' }}>${parseFloat(report.cash).toLocaleString()}</TableCell>
                      <TableCell style={{ color: 'var(--muted-foreground)' }}>${parseFloat(report.card).toLocaleString()}</TableCell>
                      <TableCell style={{ color: 'var(--muted-foreground)' }}>${parseFloat(report.check).toLocaleString()}</TableCell>
                      <TableCell style={{ color: 'var(--muted-foreground)' }}>${parseFloat(report.other).toLocaleString()}</TableCell>
                      <TableCell className="font-bold" style={{ color: 'var(--accent)' }}>${parseFloat(report.totalPayment).toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Yearly Performance & YTD Comparison */}
      {reportType === 'ytd' && (
        <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
          <CardHeader>
            <CardTitle style={{ color: 'var(--foreground)' }}>Yearly Performance & YTD Comparison</CardTitle>
            <CardDescription style={{ color: 'var(--muted-foreground)' }}>
              Comparing current year performance (Jan 1 - Today) with same period last year
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Revenue Comparison */}
              <div>
                <h4 className="font-semibold mb-3" style={{ color: 'var(--foreground)' }}>Revenue Comparison</h4>
                <div className="border rounded-lg overflow-hidden" style={{ borderColor: 'var(--border)' }}>
                  <Table>
                    <TableHeader>
                      <TableRow style={{ backgroundColor: 'var(--muted)' }}>
                        <TableHead style={{ color: 'var(--foreground)' }}>Month</TableHead>
                        <TableHead style={{ color: 'var(--foreground)' }}>2025</TableHead>
                        <TableHead style={{ color: 'var(--foreground)' }}>2024</TableHead>
                        <TableHead style={{ color: 'var(--foreground)' }}>Change</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {ytdComparison.map((report, idx) => {
                        const isPositive = parseFloat(report.revenueChange) >= 0;
                        return (
                          <TableRow key={idx} style={{ borderColor: 'var(--border)' }}>
                            <TableCell className="font-medium" style={{ color: 'var(--foreground)' }}>{report.month}</TableCell>
                            <TableCell style={{ color: 'var(--accent)' }}>${parseFloat(report.revenue2025).toLocaleString()}</TableCell>
                            <TableCell style={{ color: 'var(--muted-foreground)' }}>${parseFloat(report.revenue2024).toLocaleString()}</TableCell>
                            <TableCell>
                              <Badge style={{ 
                                backgroundColor: isPositive ? 'var(--success)' : 'var(--error)',
                                color: 'white'
                              }}>
                                {isPositive ? '+' : ''}{report.revenueChange}%
                              </Badge>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              </div>

              {/* Occupancy Rate Comparison */}
              <div>
                <h4 className="font-semibold mb-3" style={{ color: 'var(--foreground)' }}>Occupancy Rate Comparison</h4>
                <div className="border rounded-lg overflow-hidden" style={{ borderColor: 'var(--border)' }}>
                  <Table>
                    <TableHeader>
                      <TableRow style={{ backgroundColor: 'var(--muted)' }}>
                        <TableHead style={{ color: 'var(--foreground)' }}>Month</TableHead>
                        <TableHead style={{ color: 'var(--foreground)' }}>2025</TableHead>
                        <TableHead style={{ color: 'var(--foreground)' }}>2024</TableHead>
                        <TableHead style={{ color: 'var(--foreground)' }}>Change</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {ytdComparison.map((report, idx) => {
                        const isPositive = parseFloat(report.occupancyChange) >= 0;
                        return (
                          <TableRow key={idx} style={{ borderColor: 'var(--border)' }}>
                            <TableCell className="font-medium" style={{ color: 'var(--foreground)' }}>{report.month}</TableCell>
                            <TableCell style={{ color: 'var(--accent)' }}>{report.occupancy2025}%</TableCell>
                            <TableCell style={{ color: 'var(--muted-foreground)' }}>{report.occupancy2024}%</TableCell>
                            <TableCell>
                              <Badge style={{ 
                                backgroundColor: isPositive ? 'var(--success)' : 'var(--error)',
                                color: 'white'
                              }}>
                                {isPositive ? '+' : ''}{report.occupancyChange}%
                              </Badge>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              </div>

              {/* ADR & RevPAR Comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3" style={{ color: 'var(--foreground)' }}>ADR Comparison</h4>
                  <div className="border rounded-lg overflow-hidden" style={{ borderColor: 'var(--border)' }}>
                    <Table>
                      <TableHeader>
                        <TableRow style={{ backgroundColor: 'var(--muted)' }}>
                          <TableHead style={{ color: 'var(--foreground)' }}>Month</TableHead>
                          <TableHead style={{ color: 'var(--foreground)' }}>2025</TableHead>
                          <TableHead style={{ color: 'var(--foreground)' }}>2024</TableHead>
                          <TableHead style={{ color: 'var(--foreground)' }}>Δ</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {ytdComparison.map((report, idx) => {
                          const isPositive = parseFloat(report.adrChange) >= 0;
                          return (
                            <TableRow key={idx} style={{ borderColor: 'var(--border)' }}>
                              <TableCell className="font-medium" style={{ color: 'var(--foreground)' }}>{report.month}</TableCell>
                              <TableCell style={{ color: 'var(--accent)' }}>${report.adr2025}</TableCell>
                              <TableCell style={{ color: 'var(--muted-foreground)' }}>${report.adr2024}</TableCell>
                              <TableCell>
                                <Badge style={{ 
                                  backgroundColor: isPositive ? 'var(--success)' : 'var(--error)',
                                  color: 'white',
                                  fontSize: '10px'
                                }}>
                                  {isPositive ? '+' : ''}{report.adrChange}%
                                </Badge>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3" style={{ color: 'var(--foreground)' }}>RevPAR Comparison</h4>
                  <div className="border rounded-lg overflow-hidden" style={{ borderColor: 'var(--border)' }}>
                    <Table>
                      <TableHeader>
                        <TableRow style={{ backgroundColor: 'var(--muted)' }}>
                          <TableHead style={{ color: 'var(--foreground)' }}>Month</TableHead>
                          <TableHead style={{ color: 'var(--foreground)' }}>2025</TableHead>
                          <TableHead style={{ color: 'var(--foreground)' }}>2024</TableHead>
                          <TableHead style={{ color: 'var(--foreground)' }}>Δ</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {ytdComparison.map((report, idx) => {
                          const isPositive = parseFloat(report.revparChange) >= 0;
                          return (
                            <TableRow key={idx} style={{ borderColor: 'var(--border)' }}>
                              <TableCell className="font-medium" style={{ color: 'var(--foreground)' }}>{report.month}</TableCell>
                              <TableCell style={{ color: 'var(--accent)' }}>${report.revpar2025}</TableCell>
                              <TableCell style={{ color: 'var(--muted-foreground)' }}>${report.revpar2024}</TableCell>
                              <TableCell>
                                <Badge style={{ 
                                  backgroundColor: isPositive ? 'var(--success)' : 'var(--error)',
                                  color: 'white',
                                  fontSize: '10px'
                                }}>
                                  {isPositive ? '+' : ''}{report.revparChange}%
                                </Badge>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Ledger Reports */}
      {reportType === 'ledger' && (
        <div className="space-y-6">
          {/* Guest Ledger */}
          <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2" style={{ color: 'var(--foreground)' }}>
                <Users className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                <span>Guest Ledger</span>
              </CardTitle>
              <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                Individual guest account balances and payment status
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden" style={{ borderColor: 'var(--border)' }}>
                <Table>
                  <TableHeader>
                    <TableRow style={{ backgroundColor: 'var(--muted)' }}>
                      <TableHead style={{ color: 'var(--foreground)' }}>Guest Name</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Room No.</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Check-In</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Check-Out</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Charges</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Payments</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Balance</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {ledgerData.guestLedger.map((guest, idx) => (
                      <TableRow key={idx} style={{ borderColor: 'var(--border)' }}>
                        <TableCell className="font-medium" style={{ color: 'var(--foreground)' }}>{guest.guestName}</TableCell>
                        <TableCell style={{ color: 'var(--muted-foreground)' }}>{guest.roomNo}</TableCell>
                        <TableCell style={{ color: 'var(--muted-foreground)' }}>{guest.checkIn}</TableCell>
                        <TableCell style={{ color: 'var(--muted-foreground)' }}>{guest.checkOut}</TableCell>
                        <TableCell style={{ color: 'var(--accent)' }}>${guest.charges}</TableCell>
                        <TableCell style={{ color: 'var(--muted-foreground)' }}>${guest.payments}</TableCell>
                        <TableCell className="font-bold" style={{ color: guest.balance > 0 ? 'var(--error)' : 'var(--success)' }}>
                          ${guest.balance}
                        </TableCell>
                        <TableCell>
                          <Badge style={{ 
                            backgroundColor: guest.status === 'Paid' ? 'var(--success)' : 'var(--warning)',
                            color: 'white'
                          }}>
                            {guest.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* City Ledger */}
          <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2" style={{ color: 'var(--foreground)' }}>
                <Building className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                <span>City Ledger (Corporate Accounts)</span>
              </CardTitle>
              <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                Corporate and business account receivables
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden" style={{ borderColor: 'var(--border)' }}>
                <Table>
                  <TableHeader>
                    <TableRow style={{ backgroundColor: 'var(--muted)' }}>
                      <TableHead style={{ color: 'var(--foreground)' }}>Company Name</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Invoice No.</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Date</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Amount</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Paid</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Balance</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {ledgerData.cityLedger.map((company, idx) => (
                      <TableRow key={idx} style={{ borderColor: 'var(--border)' }}>
                        <TableCell className="font-medium" style={{ color: 'var(--foreground)' }}>{company.company}</TableCell>
                        <TableCell style={{ color: 'var(--muted-foreground)' }}>{company.invoiceNo}</TableCell>
                        <TableCell style={{ color: 'var(--muted-foreground)' }}>{company.date}</TableCell>
                        <TableCell style={{ color: 'var(--accent)' }}>${company.amount.toLocaleString()}</TableCell>
                        <TableCell style={{ color: 'var(--muted-foreground)' }}>${company.paid.toLocaleString()}</TableCell>
                        <TableCell className="font-bold" style={{ color: company.balance > 0 ? 'var(--error)' : 'var(--success)' }}>
                          ${company.balance.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <Badge style={{ 
                            backgroundColor: company.status === 'Paid' ? 'var(--success)' : 
                                           company.status === 'Overdue' ? 'var(--error)' : 'var(--warning)',
                            color: 'white'
                          }}>
                            {company.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Advance Deposits */}
          <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2" style={{ color: 'var(--foreground)' }}>
                <CreditCard className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                <span>Advance Deposits</span>
              </CardTitle>
              <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                Pre-payments and advance deposits for upcoming reservations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden" style={{ borderColor: 'var(--border)' }}>
                <Table>
                  <TableHeader>
                    <TableRow style={{ backgroundColor: 'var(--muted)' }}>
                      <TableHead style={{ color: 'var(--foreground)' }}>Guest Name</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Booking ID</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Deposit Date</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Amount</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Check-In Date</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {ledgerData.advanceDeposits.map((deposit, idx) => (
                      <TableRow key={idx} style={{ borderColor: 'var(--border)' }}>
                        <TableCell className="font-medium" style={{ color: 'var(--foreground)' }}>{deposit.guestName}</TableCell>
                        <TableCell style={{ color: 'var(--muted-foreground)' }}>{deposit.bookingId}</TableCell>
                        <TableCell style={{ color: 'var(--muted-foreground)' }}>{deposit.depositDate}</TableCell>
                        <TableCell className="font-bold" style={{ color: 'var(--accent)' }}>${deposit.amount}</TableCell>
                        <TableCell style={{ color: 'var(--muted-foreground)' }}>{deposit.checkInDate}</TableCell>
                        <TableCell>
                          <Badge style={{ backgroundColor: 'var(--success)', color: 'white' }}>
                            {deposit.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

// Compare Hotels Component
function CompareHotelsView() {
  const [selectedHotels, setSelectedHotels] = useState(['hotel-1', 'hotel-2']);
  const [comparePeriod, setComparePeriod] = useState('monthly');
  const [compareMonth, setCompareMonth] = useState(new Date().getMonth().toString());
  const [compareYear, setCompareYear] = useState('2025');

  // Mock multi-hotel portfolio data
  const hotelPortfolio = [
    {
      id: 'hotel-1',
      name: 'Aiyra Grand Hotel - Downtown',
      location: 'New York, NY',
      rooms: 40,
      stats: {
        occupancyRate: 85.2,
        adr: 189,
        revPAR: 161,
        totalRevenue: 256800,
        roomsSold: 1020,
        guestCount: 1530
      },
      monthlyData: [
        { month: 'Jan', occupancy: 75, revenue: 220000, adr: 175, revPAR: 131 },
        { month: 'Feb', occupancy: 78, revenue: 230000, adr: 178, revPAR: 139 },
        { month: 'Mar', occupancy: 82, revenue: 245000, adr: 182, revPAR: 149 },
        { month: 'Apr', occupancy: 84, revenue: 250000, adr: 185, revPAR: 155 },
        { month: 'May', occupancy: 85, revenue: 256800, adr: 189, revPAR: 161 },
        { month: 'Jun', occupancy: 88, revenue: 268000, adr: 192, revPAR: 169 }
      ],
      bookingSources: [
        { name: 'Booking.com', percentage: 35, revenue: 89880 },
        { name: 'Direct Website', percentage: 28, revenue: 71904 },
        { name: 'Expedia', percentage: 22, revenue: 56496 },
        { name: 'Walk-in', percentage: 15, revenue: 38520 }
      ]
    },
    {
      id: 'hotel-2',
      name: 'Aiyra Boutique Suites',
      location: 'Brooklyn, NY',
      rooms: 25,
      stats: {
        occupancyRate: 78.5,
        adr: 165,
        revPAR: 130,
        totalRevenue: 154125,
        roomsSold: 589,
        guestCount: 912
      },
      monthlyData: [
        { month: 'Jan', occupancy: 68, revenue: 125000, adr: 155, revPAR: 105 },
        { month: 'Feb', occupancy: 72, revenue: 132000, adr: 158, revPAR: 114 },
        { month: 'Mar', occupancy: 75, revenue: 142000, adr: 162, revPAR: 122 },
        { month: 'Apr', occupancy: 77, revenue: 148000, adr: 164, revPAR: 126 },
        { month: 'May', occupancy: 78.5, revenue: 154125, adr: 165, revPAR: 130 },
        { month: 'Jun', occupancy: 82, revenue: 165000, adr: 168, revPAR: 138 }
      ],
      bookingSources: [
        { name: 'Direct Website', percentage: 40, revenue: 61650 },
        { name: 'Booking.com', percentage: 30, revenue: 46238 },
        { name: 'Airbnb', percentage: 20, revenue: 30825 },
        { name: 'Expedia', percentage: 10, revenue: 15412 }
      ]
    },
    {
      id: 'hotel-3',
      name: 'Aiyra Executive Residences',
      location: 'Manhattan, NY',
      rooms: 50,
      stats: {
        occupancyRate: 92.3,
        adr: 225,
        revPAR: 208,
        totalRevenue: 414600,
        roomsSold: 1384,
        guestCount: 2145
      },
      monthlyData: [
        { month: 'Jan', occupancy: 88, revenue: 385000, adr: 215, revPAR: 189 },
        { month: 'Feb', occupancy: 89, revenue: 390000, adr: 218, revPAR: 194 },
        { month: 'Mar', occupancy: 90, revenue: 398000, adr: 220, revPAR: 198 },
        { month: 'Apr', occupancy: 91, revenue: 405000, adr: 222, revPAR: 202 },
        { month: 'May', occupancy: 92.3, revenue: 414600, adr: 225, revPAR: 208 },
        { month: 'Jun', occupancy: 94, revenue: 428000, adr: 228, revPAR: 214 }
      ],
      bookingSources: [
        { name: 'Direct Website', percentage: 45, revenue: 186570 },
        { name: 'Booking.com', percentage: 25, revenue: 103650 },
        { name: 'Expedia', percentage: 20, revenue: 82920 },
        { name: 'Hotels.com', percentage: 10, revenue: 41460 }
      ]
    },
    {
      id: 'hotel-4',
      name: 'Aiyra Airport Inn',
      location: 'Queens, NY',
      rooms: 30,
      stats: {
        occupancyRate: 82.0,
        adr: 142,
        revPAR: 116,
        totalRevenue: 139320,
        roomsSold: 738,
        guestCount: 1105
      },
      monthlyData: [
        { month: 'Jan', occupancy: 75, revenue: 120000, adr: 135, revPAR: 101 },
        { month: 'Feb', occupancy: 78, revenue: 125000, adr: 137, revPAR: 107 },
        { month: 'Mar', occupancy: 80, revenue: 132000, adr: 140, revPAR: 112 },
        { month: 'Apr', occupancy: 81, revenue: 135000, adr: 141, revPAR: 114 },
        { month: 'May', occupancy: 82, revenue: 139320, adr: 142, revPAR: 116 },
        { month: 'Jun', occupancy: 85, revenue: 148000, adr: 145, revPAR: 123 }
      ],
      bookingSources: [
        { name: 'Booking.com', percentage: 38, revenue: 52942 },
        { name: 'Expedia', percentage: 32, revenue: 44582 },
        { name: 'Direct Website', percentage: 20, revenue: 27864 },
        { name: 'Walk-in', percentage: 10, revenue: 13932 }
      ]
    }
  ];

  const handleHotelSelection = (hotelId: string) => {
    if (selectedHotels.includes(hotelId)) {
      if (selectedHotels.length > 1) {
        setSelectedHotels(selectedHotels.filter(id => id !== hotelId));
      }
    } else {
      if (selectedHotels.length < 4) {
        setSelectedHotels([...selectedHotels, hotelId]);
      }
    }
  };

  const selectedHotelsData = hotelPortfolio.filter(hotel => selectedHotels.includes(hotel.id));

  const chartColors = ['var(--primary)', 'var(--accent)', '#10B981', '#F59E0B'];

  return (
    <div className="space-y-6">
      {/* Header and Controls */}
      <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2" style={{ color: 'var(--foreground)' }}>
            <Building className="h-5 w-5" style={{ color: 'var(--accent)' }} />
            <span>Hotel Performance Comparison</span>
          </CardTitle>
          <CardDescription style={{ color: 'var(--muted-foreground)' }}>
            Compare key metrics across multiple properties in your portfolio
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Hotel Selection */}
            <div>
              <Label style={{ color: 'var(--foreground)' }} className="mb-3 block">
                Select Hotels to Compare (Max 4)
              </Label>
              <div className="space-y-2">
                {hotelPortfolio.map((hotel) => (
                  <div 
                    key={hotel.id}
                    onClick={() => handleHotelSelection(hotel.id)}
                    className={`p-3 rounded-lg border cursor-pointer transition-all ${
                      selectedHotels.includes(hotel.id) 
                        ? 'border-2 shadow-soft' 
                        : 'hover:shadow-soft'
                    }`}
                    style={{ 
                      backgroundColor: selectedHotels.includes(hotel.id) ? 'var(--accent-light)' : 'var(--muted)',
                      borderColor: selectedHotels.includes(hotel.id) ? 'var(--accent)' : 'var(--border)'
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Checkbox 
                          checked={selectedHotels.includes(hotel.id)}
                          onCheckedChange={() => handleHotelSelection(hotel.id)}
                        />
                        <div>
                          <div className="font-medium" style={{ color: 'var(--foreground)' }}>
                            {hotel.name}
                          </div>
                          <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                            {hotel.location} • {hotel.rooms} rooms
                          </div>
                        </div>
                      </div>
                      {selectedHotels.includes(hotel.id) && (
                        <Badge style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}>
                          Selected
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Date Range & Filters */}
            <div className="space-y-4">
              <div>
                <Label style={{ color: 'var(--foreground)' }}>Comparison Period</Label>
                <Select value={comparePeriod} onValueChange={setComparePeriod}>
                  <SelectTrigger className="mt-2 rounded-lg" style={{ border: '1px solid var(--border)' }}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="yearly">Yearly</SelectItem>
                    <SelectItem value="custom">Custom Range</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {comparePeriod === 'monthly' && (
                <>
                  <div>
                    <Label style={{ color: 'var(--foreground)' }}>Month</Label>
                    <Select value={compareMonth} onValueChange={setCompareMonth}>
                      <SelectTrigger className="mt-2 rounded-lg" style={{ border: '1px solid var(--border)' }}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map((month, idx) => (
                          <SelectItem key={idx} value={idx.toString()}>{month}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label style={{ color: 'var(--foreground)' }}>Year</Label>
                    <Select value={compareYear} onValueChange={setCompareYear}>
                      <SelectTrigger className="mt-2 rounded-lg" style={{ border: '1px solid var(--border)' }}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2023">2023</SelectItem>
                        <SelectItem value="2024">2024</SelectItem>
                        <SelectItem value="2025">2025</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </>
              )}

              <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--muted)', border: '1px solid var(--border)' }}>
                <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                  <strong style={{ color: 'var(--foreground)' }}>Selected:</strong> {selectedHotels.length} hotel(s)
                </div>
                <div className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>
                  <strong style={{ color: 'var(--foreground)' }}>Period:</strong> {comparePeriod === 'monthly' ? `${['January', 'February', 'March', 'April', 'May', 'June'][parseInt(compareMonth)]} ${compareYear}` : comparePeriod}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
          <CardHeader>
            <CardTitle className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Occupancy Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {selectedHotelsData.map((hotel, idx) => (
                <div key={hotel.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: chartColors[idx] }}
                    />
                    <span className="text-sm" style={{ color: 'var(--foreground)' }}>
                      {hotel.name.split(' - ')[0].replace('Aiyra ', '')}
                    </span>
                  </div>
                  <span className="font-bold" style={{ color: 'var(--accent)' }}>
                    {hotel.stats.occupancyRate}%
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
          <CardHeader>
            <CardTitle className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Average Daily Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {selectedHotelsData.map((hotel, idx) => (
                <div key={hotel.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: chartColors[idx] }}
                    />
                    <span className="text-sm" style={{ color: 'var(--foreground)' }}>
                      {hotel.name.split(' - ')[0].replace('Aiyra ', '')}
                    </span>
                  </div>
                  <span className="font-bold" style={{ color: 'var(--accent)' }}>
                    ${hotel.stats.adr}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
          <CardHeader>
            <CardTitle className="text-sm" style={{ color: 'var(--muted-foreground)' }}>RevPAR</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {selectedHotelsData.map((hotel, idx) => (
                <div key={hotel.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: chartColors[idx] }}
                    />
                    <span className="text-sm" style={{ color: 'var(--foreground)' }}>
                      {hotel.name.split(' - ')[0].replace('Aiyra ', '')}
                    </span>
                  </div>
                  <span className="font-bold" style={{ color: 'var(--accent)' }}>
                    ${hotel.stats.revPAR}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
          <CardHeader>
            <CardTitle className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {selectedHotelsData.map((hotel, idx) => (
                <div key={hotel.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: chartColors[idx] }}
                    />
                    <span className="text-sm" style={{ color: 'var(--foreground)' }}>
                      {hotel.name.split(' - ')[0].replace('Aiyra ', '')}
                    </span>
                  </div>
                  <span className="font-bold" style={{ color: 'var(--accent)' }}>
                    ${(hotel.stats.totalRevenue / 1000).toFixed(0)}k
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Comparison Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Comparison */}
        <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
          <CardHeader>
            <CardTitle style={{ color: 'var(--foreground)' }}>Revenue Comparison</CardTitle>
            <CardDescription style={{ color: 'var(--muted-foreground)' }}>Monthly revenue trends across properties</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsLineChart data={selectedHotelsData[0]?.monthlyData || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--card)', 
                    border: '1px solid var(--border)',
                    borderRadius: '8px'
                  }}
                />
                {selectedHotelsData.map((hotel, idx) => (
                  <Line 
                    key={hotel.id}
                    data={hotel.monthlyData}
                    type="monotone" 
                    dataKey="revenue" 
                    stroke={chartColors[idx]}
                    strokeWidth={2}
                    name={hotel.name.split(' - ')[0].replace('Aiyra ', '')}
                  />
                ))}
              </RechartsLineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Occupancy Comparison */}
        <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
          <CardHeader>
            <CardTitle style={{ color: 'var(--foreground)' }}>Occupancy Comparison</CardTitle>
            <CardDescription style={{ color: 'var(--muted-foreground)' }}>Monthly occupancy rates across properties</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsLineChart data={selectedHotelsData[0]?.monthlyData || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--card)', 
                    border: '1px solid var(--border)',
                    borderRadius: '8px'
                  }}
                />
                {selectedHotelsData.map((hotel, idx) => (
                  <Line 
                    key={hotel.id}
                    data={hotel.monthlyData}
                    type="monotone" 
                    dataKey="occupancy" 
                    stroke={chartColors[idx]}
                    strokeWidth={2}
                    name={hotel.name.split(' - ')[0].replace('Aiyra ', '')}
                  />
                ))}
              </RechartsLineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* ADR & RevPAR Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
          <CardHeader>
            <CardTitle style={{ color: 'var(--foreground)' }}>ADR Comparison</CardTitle>
            <CardDescription style={{ color: 'var(--muted-foreground)' }}>Average Daily Rate trends</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsBarChart data={selectedHotelsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis 
                  dataKey="name" 
                  stroke="var(--muted-foreground)"
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => value.split(' - ')[0].replace('Aiyra ', '')}
                />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--card)', 
                    border: '1px solid var(--border)',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="stats.adr" name="ADR">
                  {selectedHotelsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={chartColors[index]} />
                  ))}
                </Bar>
              </RechartsBarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
          <CardHeader>
            <CardTitle style={{ color: 'var(--foreground)' }}>RevPAR Comparison</CardTitle>
            <CardDescription style={{ color: 'var(--muted-foreground)' }}>Revenue per Available Room</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsBarChart data={selectedHotelsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis 
                  dataKey="name" 
                  stroke="var(--muted-foreground)"
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => value.split(' - ')[0].replace('Aiyra ', '')}
                />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--card)', 
                    border: '1px solid var(--border)',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="stats.revPAR" name="RevPAR">
                  {selectedHotelsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={chartColors[index]} />
                  ))}
                </Bar>
              </RechartsBarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Booking Source Comparison */}
      <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
        <CardHeader>
          <CardTitle style={{ color: 'var(--foreground)' }}>Booking Channel Performance</CardTitle>
          <CardDescription style={{ color: 'var(--muted-foreground)' }}>Revenue distribution by booking source across hotels</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {selectedHotelsData.map((hotel, hotelIdx) => (
              <div key={hotel.id}>
                <h4 className="font-semibold mb-4 text-sm" style={{ color: 'var(--foreground)' }}>
                  {hotel.name.split(' - ')[0].replace('Aiyra ', '')}
                </h4>
                <div className="space-y-3">
                  {hotel.bookingSources.map((source, sourceIdx) => (
                    <div key={sourceIdx}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                          {source.name}
                        </span>
                        <span className="text-xs font-medium" style={{ color: 'var(--foreground)' }}>
                          {source.percentage}%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full" style={{ backgroundColor: 'var(--muted)' }}>
                        <div 
                          className="h-2 rounded-full transition-all"
                          style={{ 
                            width: `${source.percentage}%`,
                            backgroundColor: chartColors[hotelIdx]
                          }}
                        />
                      </div>
                      <div className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>
                        ${source.revenue.toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Export Options */}
      <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold" style={{ color: 'var(--foreground)' }}>Export Comparison Report</h4>
              <p className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>
                Download detailed comparison data for {selectedHotels.length} selected hotel(s)
              </p>
            </div>
            <div className="flex space-x-2">
              <Button 
                variant="outline"
                className="rounded-lg"
                style={{ borderColor: 'var(--border)' }}
                onClick={() => toast.success('PDF report generated!', { description: 'Downloading comparison report...' })}
              >
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
              <Button 
                className="rounded-lg"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}
                onClick={() => toast.success('Excel export started!', { description: 'Downloading detailed data...' })}
              >
                <Download className="h-4 w-4 mr-2" />
                Export Excel
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function Reports({ hotelData }: ReportsProps) {
  const [reportPeriod, setReportPeriod] = useState('monthly');
  const [selectedYear, setSelectedYear] = useState('2025');
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth().toString());
  const [hotelStats, setHotelStats] = useState<ReturnType<typeof generateYearlyHotelData> | null>(null);
  const [rateManagementOpen, setRateManagementOpen] = useState(false);

  // Rate Management State
  const [rateData, setRateData] = useState({
    currentRate: 144,
    newRate: 144,
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 30 days from now
    channels: {
      all: true,
      booking: false,
      expedia: false,
      direct: false,
      agoda: false,
      frontDesk: false
    }
  });

  useEffect(() => {
    // Generate default hotel data if hotelData is not provided
    const stats = generateYearlyHotelData(
      hotelData?.id || 'hotel-1', 
      hotelData?.rooms || 40
    );
    setHotelStats(stats);
  }, [hotelData]);

  const handleRateUpdate = () => {
    if (!rateData.newRate || rateData.newRate <= 0) {
      toast.error('Please enter a valid rate');
      return;
    }

    if (new Date(rateData.startDate) >= new Date(rateData.endDate)) {
      toast.error('End date must be after start date');
      return;
    }

    const selectedChannels = Object.entries(rateData.channels)
      .filter(([key, value]) => value && key !== 'all')
      .map(([key]) => key);

    if (!rateData.channels.all && selectedChannels.length === 0) {
      toast.error('Please select at least one channel');
      return;
    }

    const channelText = rateData.channels.all 
      ? 'all channels' 
      : selectedChannels.join(', ');

    toast.success('Rate updated successfully!', {
      description: `New rate: $${rateData.newRate} across ${channelText} from ${rateData.startDate} to ${rateData.endDate}`
    });

    setRateData(prev => ({ ...prev, currentRate: rateData.newRate }));
    setRateManagementOpen(false);
  };

  const handleChannelChange = (channel: keyof typeof rateData.channels, checked: boolean) => {
    if (channel === 'all') {
      setRateData(prev => ({
        ...prev,
        channels: {
          all: checked,
          booking: false,
          expedia: false,
          direct: false,
          agoda: false,
          frontDesk: false
        }
      }));
    } else {
      setRateData(prev => ({
        ...prev,
        channels: {
          ...prev.channels,
          all: false,
          [channel]: checked
        }
      }));
    }
  };

  if (!hotelStats) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="flex items-center space-x-3">
          <div className="animate-spin w-6 h-6 border-2 border-t-transparent rounded-full" style={{ borderColor: 'var(--accent)', borderTopColor: 'transparent' }}></div>
          <span style={{ color: 'var(--muted-foreground)' }}>Loading reports data...</span>
        </div>
      </div>
    );
  }

  const years = ['2023', '2024', '2025'];
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  type Month = ReturnType<typeof generateYearlyHotelData>["yearlyData"][number];

  const getCurrentPeriodData = (): Month => {
    // Always return a single Month; for yearly views we use yearlyTotals or hotelStats.yearlyData directly
    return hotelStats.yearlyData[parseInt(selectedMonth)];
  };

  const getComparisonData = () => {
    const currentMonth = parseInt(selectedMonth);
    const previousMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const current = hotelStats.yearlyData[currentMonth];
    const previous = hotelStats.yearlyData[previousMonth];
    
    return {
      current,
      previous,
      revenueChange: ((current.revenue - previous.revenue) / previous.revenue * 100).toFixed(1),
      occupancyChange: (current.occupancyRate - previous.occupancyRate).toFixed(1),
      roomsChange: ((current.roomsSold - previous.roomsSold) / previous.roomsSold * 100).toFixed(1)
    };
  };

  const currentData = getCurrentPeriodData();
  const comparison = getComparisonData();

  // Calculate payment breakdown (realistic distribution)
  const calculatePaymentBreakdown = (revenue: number) => {
    return {
      credit: Math.round(revenue * 0.75), // 75% credit cards
      cash: Math.round(revenue * 0.15),   // 15% cash
      debit: Math.round(revenue * 0.10)   // 10% debit cards
    };
  };

  // Typed yearly totals to avoid inference issues in ternaries
  const yearlyTotals = {
    revenue: hotelStats.yearlyData.reduce((sum: number, month: Month) => sum + month.revenue, 0),
    roomsSold: hotelStats.yearlyData.reduce((sum: number, month: Month) => sum + month.roomsSold, 0),
    occupancyAvg: hotelStats.yearlyData.reduce((sum: number, month: Month) => sum + month.occupancyRate, 0) / 12,
    averageRateAvg: Math.round(
      hotelStats.yearlyData.reduce((sum: number, month: Month) => sum + month.averageRate, 0) / 12
    ),
  };

  const paymentBreakdown = reportPeriod === 'yearly' 
    ? calculatePaymentBreakdown(yearlyTotals.revenue)
    : calculatePaymentBreakdown(currentData.revenue);

  // Generate realistic quarterly data
  const getQuarterlyData = () => {
    const quarters = [
      { name: 'Q1', months: [0, 1, 2] },
      { name: 'Q2', months: [3, 4, 5] },
      { name: 'Q3', months: [6, 7, 8] },
      { name: 'Q4', months: [9, 10, 11] }
    ];

    return quarters.map(quarter => {
      const quarterData = quarter.months.map(month => hotelStats.yearlyData[month] as Month);
      return {
        name: quarter.name,
        revenue: quarterData.reduce((sum: number, month: Month) => sum + month.revenue, 0),
        roomsSold: quarterData.reduce((sum: number, month: Month) => sum + month.roomsSold, 0),
        occupancyRate: quarterData.reduce((sum: number, month: Month) => sum + month.occupancyRate, 0) / 3
      };
    });
  };

  const quarterlyData = getQuarterlyData();

  // Prepare data for Line Chart (Monthly Revenue Trend)
  const lineChartData = hotelStats.yearlyData.map((month: Month) => ({
    month: month.monthName.slice(0, 3),
    revenue: month.revenue,
    occupancy: month.occupancyRate,
    roomsSold: month.roomsSold
  }));

  // Prepare data for Donut Chart (Booking Sources)
  const donutChartData = hotelStats.bookingSources.map(source => ({
    name: source.name,
    value: reportPeriod === 'yearly'
      ? Math.floor(hotelStats.yearlyData.reduce((sum: number, month: Month) => sum + month.roomsSold, 0) * (source.weight / 100))
      : Math.floor(currentData.roomsSold * (source.weight / 100)),
    percentage: source.weight
  }));

  // Chart colors using our luxury scheme
  const chartColors = [
    'var(--accent)',      // Royal Gold
    'var(--primary)',     // Deep Navy
    'var(--warning)',     // Light Gold
    'var(--error)',       // Deep Burgundy
    'var(--muted-foreground)' // Grey
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2>Reports & Analytics</h2>
          <p style={{ color: 'var(--muted-foreground)' }} className="mt-1">Business intelligence and performance reports</p>
        </div>
        <div className="flex space-x-3">
          <Select value={reportPeriod} onValueChange={setReportPeriod}>
            <SelectTrigger className="w-32 rounded-lg" style={{ border: '1px solid var(--border)' }}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="quarterly">Quarterly</SelectItem>
              <SelectItem value="yearly">Yearly</SelectItem>
            </SelectContent>
          </Select>
          
          {reportPeriod === 'monthly' && (
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger className="w-32 rounded-lg" style={{ border: '1px solid var(--border)' }}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {months.map((month, index) => (
                  <SelectItem key={index} value={index.toString()}>
                    {month}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger className="w-20 rounded-lg" style={{ border: '1px solid var(--border)' }}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {years.map(year => (
                <SelectItem key={year} value={year}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Button 
            variant="outline"
            className="rounded-lg"
            style={{ borderColor: 'var(--border)' }}
          >
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList 
          className="rounded-lg"
          style={{ backgroundColor: 'var(--muted)', border: '1px solid var(--border)' }}
        >
          <TabsTrigger value="overview" className="rounded-lg">Overview</TabsTrigger>
          <TabsTrigger value="revenue" className="rounded-lg">Revenue Analysis</TabsTrigger>
          <TabsTrigger value="occupancy" className="rounded-lg">Occupancy Trends</TabsTrigger>
          <TabsTrigger value="channels" className="rounded-lg">Channel Performance</TabsTrigger>
          <TabsTrigger value="compare" className="rounded-lg">Compare Hotels</TabsTrigger>
          <TabsTrigger value="detailed-reports" className="rounded-lg">Reports</TabsTrigger>
          <TabsTrigger value="rate-management" className="rounded-lg">Rate Management</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: 'var(--muted-foreground)' }}>Total Rooms Sold</p>
                    <p className="text-2xl font-bold" style={{ color: 'var(--foreground)' }}>
                      {reportPeriod === 'yearly' ? yearlyTotals.roomsSold : currentData.roomsSold}
                    </p>
                    {reportPeriod === 'monthly' && (
                      <div className={`flex items-center text-xs mt-1`} style={{ 
                        color: parseFloat(comparison.roomsChange) >= 0 ? 'var(--accent)' : 'var(--error)'
                      }}>
                        {parseFloat(comparison.roomsChange) >= 0 ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                        <span>{comparison.roomsChange}% vs last month</span>
                      </div>
                    )}
                  </div>
                  <Bed className="h-8 w-8" style={{ color: 'var(--accent)' }} />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: 'var(--muted-foreground)' }}>Total Revenue</p>
                    <p className="text-2xl font-bold" style={{ color: 'var(--foreground)' }}>
                      ${(reportPeriod === 'yearly' ? yearlyTotals.revenue : currentData.revenue).toLocaleString()}
                    </p>
                    {reportPeriod === 'monthly' && (
                      <div className={`flex items-center text-xs mt-1`} style={{ 
                        color: parseFloat(comparison.revenueChange) >= 0 ? 'var(--accent)' : 'var(--error)'
                      }}>
                        {parseFloat(comparison.revenueChange) >= 0 ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                        <span>{comparison.revenueChange}% vs last month</span>
                      </div>
                    )}
                  </div>
                  <DollarSign className="h-8 w-8" style={{ color: 'var(--accent)' }} />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: 'var(--muted-foreground)' }}>Occupancy Rate</p>
                    <p className="text-2xl font-bold" style={{ color: 'var(--foreground)' }}>
                      {(reportPeriod === 'yearly' ? yearlyTotals.occupancyAvg.toFixed(1) : currentData.occupancyRate)}%
                    </p>
                    {reportPeriod === 'monthly' && (
                      <div className={`flex items-center text-xs mt-1`} style={{ 
                        color: parseFloat(comparison.occupancyChange) >= 0 ? 'var(--accent)' : 'var(--error)'
                      }}>
                        {parseFloat(comparison.occupancyChange) >= 0 ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                        <span>{comparison.occupancyChange}% vs last month</span>
                      </div>
                    )}
                  </div>
                  <TrendingUp className="h-8 w-8" style={{ color: 'var(--accent)' }} />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: 'var(--muted-foreground)' }}>Average Daily Rate</p>
                    <p className="text-2xl font-bold" style={{ color: 'var(--foreground)' }}>
                      ${reportPeriod === 'yearly' ? yearlyTotals.averageRateAvg : currentData.averageRate}
                    </p>
                    <p className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>Per room per night</p>
                  </div>
                  <BarChart3 className="h-8 w-8" style={{ color: 'var(--accent)' }} />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Interactive Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Interactive Line Chart - Revenue Trend */}
            <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2" style={{ color: 'var(--foreground)' }}>
                  <LineChart className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                  <span>Revenue Trend Analysis</span>
                </CardTitle>
                <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                  Interactive monthly revenue and occupancy trends
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsLineChart data={lineChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                      <XAxis 
                        dataKey="month" 
                        tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                        axisLine={{ stroke: 'var(--border)' }}
                      />
                      <YAxis 
                        yAxisId="revenue"
                        orientation="left"
                        tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                        axisLine={{ stroke: 'var(--border)' }}
                      />
                      <YAxis 
                        yAxisId="occupancy"
                        orientation="right"
                        tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                        axisLine={{ stroke: 'var(--border)' }}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'var(--card)', 
                          border: '1px solid var(--border)',
                          borderRadius: '8px',
                          color: 'var(--foreground)'
                        }}
                        formatter={(value, name) => [
                          name === 'revenue' ? `${value.toLocaleString()}` : `${value}%`,
                          name === 'revenue' ? 'Revenue' : 'Occupancy Rate'
                        ]}
                      />
                      <Line 
                        yAxisId="revenue"
                        type="monotone" 
                        dataKey="revenue" 
                        stroke="var(--accent)" 
                        strokeWidth={3}
                        dot={{ fill: 'var(--accent)', strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 6, fill: 'var(--accent)' }}
                      />
                      <Line 
                        yAxisId="occupancy"
                        type="monotone" 
                        dataKey="occupancy" 
                        stroke="var(--primary)" 
                        strokeWidth={2}
                        dot={{ fill: 'var(--primary)', strokeWidth: 2, r: 3 }}
                        strokeDasharray="5 5"
                      />
                    </RechartsLineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Interactive Donut Chart - Booking Sources */}
            <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2" style={{ color: 'var(--foreground)' }}>
                  <PieChart className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                  <span>Booking Sources Distribution</span>
                </CardTitle>
                <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                  Interactive breakdown of {reportPeriod === 'monthly' ? months[parseInt(selectedMonth)] : 'yearly'} booking channels
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80 flex items-center">
                  <div className="w-1/2">
                    <ResponsiveContainer width="100%" height={200}>
                      <RechartsPieChart>
                        <Pie
                          data={donutChartData}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={80}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {donutChartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'var(--card)', 
                            border: '1px solid var(--border)',
                            borderRadius: '8px',
                            color: 'var(--foreground)'
                          }}
                          formatter={(value, name) => [`${value} bookings`, name]}
                        />
                      </RechartsPieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="w-1/2 space-y-3">
                    {donutChartData.map((source, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div 
                            className="w-4 h-4 rounded"
                            style={{ backgroundColor: chartColors[index % chartColors.length] }}
                          ></div>
                          <span className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>
                            {source.name}
                          </span>
                        </div>
                        <div className="text-right">
                          <div className="font-bold" style={{ color: 'var(--foreground)' }}>{source.value}</div>
                          <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{source.percentage}%</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Additional Interactive Chart - Performance Metrics */}
          <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2" style={{ color: 'var(--foreground)' }}>
                <Activity className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                <span>Performance Metrics Overview</span>
              </CardTitle>
              <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                Comprehensive view of key performance indicators
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsLineChart data={lineChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis 
                      dataKey="month" 
                      tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                      axisLine={{ stroke: 'var(--border)' }}
                    />
                    <YAxis 
                      tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                      axisLine={{ stroke: 'var(--border)' }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'var(--card)', 
                        border: '1px solid var(--border)',
                        borderRadius: '8px',
                        color: 'var(--foreground)'
                      }}
                      formatter={(value, name) => [
                        name === 'roomsSold' ? `${value} rooms` : value,
                        name === 'roomsSold' ? 'Rooms Sold' : name
                      ]}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="roomsSold" 
                      stroke="var(--warning)" 
                      strokeWidth={2}
                      dot={{ fill: 'var(--warning)', strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6, fill: 'var(--warning)' }}
                    />
                  </RechartsLineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Monthly Revenue Bar Chart */}
          <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2" style={{ color: 'var(--foreground)' }}>
                <BarChart3 className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                <span>Monthly Revenue Overview</span>
              </CardTitle>
              <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                Visual representation of revenue performance across all months
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsBarChart data={lineChartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis 
                      dataKey="month" 
                      tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                      axisLine={{ stroke: 'var(--border)' }}
                    />
                    <YAxis 
                      tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                      axisLine={{ stroke: 'var(--border)' }}
                      tickFormatter={(value) => `${(value / 1000).toFixed(0)}K`}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'var(--card)', 
                        border: '1px solid var(--border)',
                        borderRadius: '8px',
                        color: 'var(--foreground)'
                      }}
                      formatter={(value) => [`${value.toLocaleString()}`, 'Revenue']}
                      labelFormatter={(label) => `Month: ${label}`}
                    />
                    <Bar 
                      dataKey="revenue" 
                      fill="var(--accent)"
                      radius={[4, 4, 0, 0]}
                      stroke="var(--accent)"
                      strokeWidth={1}
                    />
                  </RechartsBarChart>
                </ResponsiveContainer>
              </div>
              
              {/* Revenue Summary Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t" style={{ borderColor: 'var(--border)' }}>
                <div className="text-center">
                  <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Highest Month</div>
                  <div className="font-bold" style={{ color: 'var(--accent)' }}>
                    {lineChartData.reduce((max, month) => month.revenue > max.revenue ? month : max, lineChartData[0]).month}
                  </div>
                  <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                    ${lineChartData.reduce((max, month) => month.revenue > max.revenue ? month : max, lineChartData[0]).revenue.toLocaleString()}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Lowest Month</div>
                  <div className="font-bold" style={{ color: 'var(--error)' }}>
                    {lineChartData.reduce((min, month) => month.revenue < min.revenue ? month : min, lineChartData[0]).month}
                  </div>
                  <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                    ${lineChartData.reduce((min, month) => month.revenue < min.revenue ? month : min, lineChartData[0]).revenue.toLocaleString()}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Average</div>
                  <div className="font-bold" style={{ color: 'var(--primary)' }}>
                    ${Math.round(lineChartData.reduce((sum, month) => sum + month.revenue, 0) / lineChartData.length).toLocaleString()}
                  </div>
                  <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Per month</div>
                </div>
                <div className="text-center">
                  <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Total YTD</div>
                  <div className="font-bold" style={{ color: 'var(--foreground)' }}>
                    ${lineChartData.reduce((sum, month) => sum + month.revenue, 0).toLocaleString()}
                  </div>
                  <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Year to date</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Breakdown and Guest Types */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
              <CardHeader>
                <CardTitle style={{ color: 'var(--foreground)' }}>Payment Methods</CardTitle>
                <CardDescription style={{ color: 'var(--muted-foreground)' }}>Revenue breakdown by payment type (excluding 10% tax)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 rounded-lg" style={{ backgroundColor: 'var(--accent-light)' }}>
                    <span className="font-medium" style={{ color: 'var(--accent-foreground)' }}>Credit Card</span>
                    <span className="font-bold" style={{ color: 'var(--accent-foreground)' }}>${paymentBreakdown.credit.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg" style={{ backgroundColor: 'var(--warning-light)' }}>
                    <span className="font-medium" style={{ color: 'var(--warning-foreground)' }}>Cash</span>
                    <span className="font-bold" style={{ color: 'var(--warning-foreground)' }}>${paymentBreakdown.cash.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg" style={{ backgroundColor: 'var(--muted)' }}>
                    <span className="font-medium" style={{ color: 'var(--foreground)' }}>Debit Card</span>
                    <span className="font-bold" style={{ color: 'var(--foreground)' }}>${paymentBreakdown.debit.toLocaleString()}</span>
                  </div>
                  <div className="border-t pt-3" style={{ borderColor: 'var(--border)' }}>
                    <div className="flex justify-between items-center">
                      <span className="font-medium" style={{ color: 'var(--foreground)' }}>Occupancy Tax (10%)</span>
                      <span className="font-bold" style={{ color: 'var(--error)' }}>
                        -${Math.round((paymentBreakdown.credit + paymentBreakdown.cash + paymentBreakdown.debit) * 0.1).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
              <CardHeader>
                <CardTitle style={{ color: 'var(--foreground)' }}>Guest Types</CardTitle>
                <CardDescription style={{ color: 'var(--muted-foreground)' }}>Breakdown of reservation types</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span style={{ color: 'var(--foreground)' }}>Walk-ins</span>
                    <Badge variant="outline" style={{ borderColor: 'var(--border)', color: 'var(--muted-foreground)' }}>
                      {reportPeriod === 'yearly' 
                        ? hotelStats.yearlyData.reduce((sum, month) => sum + month.walkIns, 0)
                        : currentData.walkIns
                      }
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span style={{ color: 'var(--foreground)' }}>Online Reservations</span>
                    <Badge variant="outline" style={{ borderColor: 'var(--border)', color: 'var(--muted-foreground)' }}>
                      {reportPeriod === 'yearly' 
                        ? hotelStats.yearlyData.reduce((sum, month) => sum + month.onlineReservations, 0)
                        : currentData.onlineReservations
                      }
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span style={{ color: 'var(--foreground)' }}>Group Bookings</span>
                    <Badge variant="outline" style={{ borderColor: 'var(--border)', color: 'var(--muted-foreground)' }}>
                      {reportPeriod === 'yearly' 
                        ? hotelStats.yearlyData.reduce((sum, month) => sum + month.groupBookings, 0)
                        : currentData.groupBookings
                      }
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span style={{ color: 'var(--foreground)' }}>Corporate Bookings</span>
                    <Badge variant="outline" style={{ borderColor: 'var(--border)', color: 'var(--muted-foreground)' }}>
                      {reportPeriod === 'yearly' 
                        ? hotelStats.yearlyData.reduce((sum, month) => sum + month.corporateBookings, 0)
                        : currentData.corporateBookings
                      }
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Revenue Analysis Tab */}
        <TabsContent value="revenue" className="space-y-6">
          <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <CardHeader>
              <CardTitle style={{ color: 'var(--foreground)' }}>Detailed Revenue Analysis</CardTitle>
              <CardDescription style={{ color: 'var(--muted-foreground)' }}>Comprehensive revenue breakdown and trends</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--accent-light)' }}>
                    <h4 className="font-medium" style={{ color: 'var(--accent-foreground)' }}>Gross Revenue</h4>
                    <p className="text-2xl font-bold" style={{ color: 'var(--accent)' }}>
                      ${(reportPeriod === 'yearly' ? yearlyTotals.revenue : currentData.revenue).toLocaleString()}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--muted)' }}>
                    <h4 className="font-medium" style={{ color: 'var(--primary)' }}>Net Revenue (After Tax)</h4>
                    <p className="text-2xl font-bold" style={{ color: 'var(--primary)' }}>
                      ${Math.round(((reportPeriod === 'yearly' ? yearlyTotals.revenue : currentData.revenue) * 0.9)).toLocaleString()}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--error-light)' }}>
                    <h4 className="font-medium" style={{ color: 'var(--error-foreground)' }}>Tax Collected (10%)</h4>
                    <p className="text-2xl font-bold" style={{ color: 'var(--error)' }}>
                      ${Math.round(((reportPeriod === 'yearly' ? yearlyTotals.revenue : currentData.revenue) * 0.1)).toLocaleString()}
                    </p>
                  </div>
                </div>
                
                {reportPeriod === 'quarterly' && (
                  <div>
                    <h4 className="font-medium mb-4" style={{ color: 'var(--foreground)' }}>Quarterly Performance</h4>
                    <div className="grid grid-cols-4 gap-4">
                      {quarterlyData.map((quarter, index) => (
                        <div key={index} className="p-4 border rounded-lg" style={{ borderColor: 'var(--border)' }}>
                          <h5 className="font-medium" style={{ color: 'var(--foreground)' }}>{quarter.name}</h5>
                          <p className="text-lg font-bold" style={{ color: 'var(--accent)' }}>${quarter.revenue.toLocaleString()}</p>
                          <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>{quarter.roomsSold} rooms</p>
                          <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>{quarter.occupancyRate.toFixed(1)}% occupancy</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Occupancy Trends Tab */}
        <TabsContent value="occupancy" className="space-y-6">
          <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <CardHeader>
              <CardTitle style={{ color: 'var(--foreground)' }}>Occupancy Analysis</CardTitle>
              <CardDescription style={{ color: 'var(--muted-foreground)' }}>Room occupancy trends and patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg" style={{ borderColor: 'var(--border)' }}>
                    <h4 className="font-medium mb-2" style={{ color: 'var(--foreground)' }}>Current Period</h4>
                    <div className="text-3xl font-bold" style={{ color: 'var(--accent)' }}>
                      {(reportPeriod === 'yearly' ? yearlyTotals.occupancyAvg.toFixed(1) : currentData.occupancyRate) }%
                    </div>
                    <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Average occupancy rate</p>
                  </div>
                  <div className="p-4 border rounded-lg" style={{ borderColor: 'var(--border)' }}>
                    <h4 className="font-medium mb-2" style={{ color: 'var(--foreground)' }}>Peak vs Low Season</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span style={{ color: 'var(--muted-foreground)' }}>Summer Peak (Jun-Aug)</span>
                        <span className="font-medium" style={{ color: 'var(--foreground)' }}>
                          {((hotelStats.yearlyData[5].occupancyRate + hotelStats.yearlyData[6].occupancyRate + hotelStats.yearlyData[7].occupancyRate) / 3).toFixed(1)}%
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span style={{ color: 'var(--muted-foreground)' }}>Low Season (Feb-Apr)</span>
                        <span className="font-medium" style={{ color: 'var(--foreground)' }}>
                          {((hotelStats.yearlyData[1].occupancyRate + hotelStats.yearlyData[2].occupancyRate + hotelStats.yearlyData[3].occupancyRate) / 3).toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsLineChart data={lineChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                      <XAxis 
                        dataKey="month" 
                        tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                        axisLine={{ stroke: 'var(--border)' }}
                      />
                      <YAxis 
                        tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                        axisLine={{ stroke: 'var(--border)' }}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'var(--card)', 
                          border: '1px solid var(--border)',
                          borderRadius: '8px',
                          color: 'var(--foreground)'
                        }}
                        formatter={(value) => [`${value}%`, 'Occupancy Rate']}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="occupancy" 
                        stroke="var(--primary)" 
                        strokeWidth={3}
                        dot={{ fill: 'var(--primary)', strokeWidth: 2, r: 5 }}
                        activeDot={{ r: 7, fill: 'var(--primary)' }}
                      />
                    </RechartsLineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Channel Performance Tab */}
        <TabsContent value="channels" className="space-y-6">
          <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <CardHeader>
              <CardTitle style={{ color: 'var(--foreground)' }}>Channel Performance Analysis</CardTitle>
              <CardDescription style={{ color: 'var(--muted-foreground)' }}>Booking source analysis and performance metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {hotelStats.bookingSources.map((source, index) => {
                  const bookings = reportPeriod === 'yearly'
                    ? Math.floor(yearlyTotals.roomsSold * (source.weight / 100))
                    : Math.floor(currentData.roomsSold * (source.weight / 100));
                  
                  const revenue = reportPeriod === 'yearly'
                    ? Math.floor(yearlyTotals.revenue * (source.weight / 100))
                    : Math.floor(currentData.revenue * (source.weight / 100));
                  
                  return (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg transition-all hover:shadow-soft" style={{ borderColor: 'var(--border)' }}>
                      <div className="flex items-center space-x-3">
                        <div 
                          className="w-4 h-4 rounded" 
                          style={{ backgroundColor: chartColors[index % chartColors.length] }}
                        ></div>
                        <div>
                          <span className="font-medium" style={{ color: 'var(--foreground)' }}>{source.name}</span>
                          <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>{source.weight}% market share</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold" style={{ color: 'var(--foreground)' }}>{bookings} bookings</div>
                        <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>${revenue.toLocaleString()} revenue</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Compare Hotels Tab */}
        <TabsContent value="compare" className="space-y-6">
          <CompareHotelsView />
        </TabsContent>

        {/* Detailed Reports Tab */}
        <TabsContent value="detailed-reports" className="space-y-6">
          <DetailedReportsView />
        </TabsContent>

        {/* Enhanced Rate Management Tab */}
        <TabsContent value="rate-management" className="space-y-6">
          <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2" style={{ color: 'var(--foreground)' }}>
                <Settings className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                <span>Rate Management System</span>
              </CardTitle>
              <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                Manage room rates across all distribution channels and booking platforms
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Current Rate Display */}
                <div className="p-6 rounded-xl" style={{ backgroundColor: 'var(--accent-light)', border: '1px solid var(--accent)' }}>
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-xl font-bold" style={{ color: 'var(--accent-foreground)' }}>Current Base Rate</h3>
                      <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Applied across all channels</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold" style={{ color: 'var(--accent)' }}>${rateData.currentRate}</div>
                      <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>per night</div>
                    </div>
                  </div>
                </div>

                {/* Rate Update Interface */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-4" style={{ color: 'var(--foreground)' }}>Update Room Rate</h4>
                    
                    <div className="space-y-4">
                      <div>
                        <Label style={{ color: 'var(--foreground)' }}>New Rate (USD)</Label>
                        <Input
                          type="number"
                          step="0.01"
                          min="0"
                          value={rateData.newRate}
                          onChange={(e) => setRateData(prev => ({ ...prev, newRate: parseFloat(e.target.value) || 0 }))}
                          className="mt-2 rounded-lg"
                          style={{ border: '1px solid var(--border)' }}
                          placeholder="Enter new rate"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label style={{ color: 'var(--foreground)' }}>Start Date</Label>
                          <Input
                            type="date"
                            value={rateData.startDate}
                            onChange={(e) => setRateData(prev => ({ ...prev, startDate: e.target.value }))}
                            className="mt-2 rounded-lg"
                            style={{ border: '1px solid var(--border)' }}
                          />
                        </div>
                        <div>
                          <Label style={{ color: 'var(--foreground)' }}>End Date</Label>
                          <Input
                            type="date"
                            value={rateData.endDate}
                            onChange={(e) => setRateData(prev => ({ ...prev, endDate: e.target.value }))}
                            className="mt-2 rounded-lg"
                            style={{ border: '1px solid var(--border)' }}
                          />
                        </div>
                      </div>

                      <div>
                        <Label className="mb-3 block" style={{ color: 'var(--foreground)' }}>Distribution Channels</Label>
                        <div className="space-y-3">
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="all-channels"
                              checked={rateData.channels.all}
                              onCheckedChange={(checked) => handleChannelChange('all', checked === true)}
                            />
                            <Label htmlFor="all-channels" className="text-sm font-medium">
                              All Channels
                            </Label>
                          </div>
                          
                          {!rateData.channels.all && (
                            <div className="ml-6 space-y-2">
                              <div className="flex items-center space-x-2">
                                <Checkbox
                                  id="booking"
                                  checked={rateData.channels.booking}
                                  onCheckedChange={(checked) => handleChannelChange('booking', checked === true)}
                                />
                                <Globe className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                                <Label htmlFor="booking" className="text-sm">Booking.com</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Checkbox
                                  id="expedia"
                                  checked={rateData.channels.expedia}
                                  onCheckedChange={(checked) => handleChannelChange('expedia', checked === true)}
                                />
                                <Wifi className="h-4 w-4" style={{ color: 'var(--warning)' }} />
                                <Label htmlFor="expedia" className="text-sm">Expedia</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Checkbox
                                  id="direct"
                                  checked={rateData.channels.direct}
                                  onCheckedChange={(checked) => handleChannelChange('direct', checked === true)}
                                />
                                <Building className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                                <Label htmlFor="direct" className="text-sm">Direct Booking</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Checkbox
                                  id="agoda"
                                  checked={rateData.channels.agoda}
                                  onCheckedChange={(checked) => handleChannelChange('agoda', checked === true)}
                                />
                                <Globe className="h-4 w-4" style={{ color: 'var(--error)' }} />
                                <Label htmlFor="agoda" className="text-sm">Agoda</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Checkbox
                                  id="frontDesk"
                                  checked={rateData.channels.frontDesk}
                                  onCheckedChange={(checked) => handleChannelChange('frontDesk', checked === true)}
                                />
                                <Users className="h-4 w-4" style={{ color: 'var(--muted-foreground)' }} />
                                <Label htmlFor="frontDesk" className="text-sm">Front Desk</Label>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      <Button
                        onClick={handleRateUpdate}
                        className="w-full rounded-lg"
                        style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}
                      >
                        <Save className="h-4 w-4 mr-2" />
                        Update Rate
                      </Button>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-4" style={{ color: 'var(--foreground)' }}>Rate Preview</h4>
                    
                    <div className="space-y-4">
                      {/* Rate Comparison */}
                      <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--muted)', border: '1px solid var(--border)' }}>
                        <div className="grid grid-cols-2 gap-4 text-center">
                          <div>
                            <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Current Rate</div>
                            <div className="text-2xl font-bold" style={{ color: 'var(--muted-foreground)' }}>${rateData.currentRate}</div>
                          </div>
                          <div>
                            <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>New Rate</div>
                            <div className="text-2xl font-bold" style={{ color: 'var(--accent)' }}>${rateData.newRate}</div>
                          </div>
                        </div>
                        <div className="mt-4 text-center">
                          <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Rate Change</div>
                          <div 
                            className="text-lg font-bold"
                            style={{ 
                              color: rateData.newRate > rateData.currentRate ? 'var(--accent)' : 
                                     rateData.newRate < rateData.currentRate ? 'var(--error)' : 'var(--muted-foreground)'
                            }}
                          >
                            {rateData.newRate > rateData.currentRate ? '+' : ''}
                            ${(rateData.newRate - rateData.currentRate).toFixed(2)}
                            {rateData.currentRate > 0 && (
                              <span className="ml-2 text-sm">
                                ({((rateData.newRate - rateData.currentRate) / rateData.currentRate * 100).toFixed(1)}%)
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Date Range Summary */}
                      <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--accent-light)', border: '1px solid var(--border)' }}>
                        <h5 className="font-medium mb-2" style={{ color: 'var(--foreground)' }}>Effective Period</h5>
                        <div className="text-sm space-y-1" style={{ color: 'var(--muted-foreground)' }}>
                          <div>Start: {new Date(rateData.startDate).toLocaleDateString()}</div>
                          <div>End: {new Date(rateData.endDate).toLocaleDateString()}</div>
                          <div>Duration: {Math.ceil((new Date(rateData.endDate).getTime() - new Date(rateData.startDate).getTime()) / (1000 * 60 * 60 * 24))} days</div>
                        </div>
                      </div>

                      {/* Channel Summary */}
                      <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--warning-light)', border: '1px solid var(--warning)' }}>
                        <h5 className="font-medium mb-2" style={{ color: 'var(--warning-foreground)' }}>Affected Channels</h5>
                        <div className="text-sm" style={{ color: 'var(--warning-foreground)' }}>
                          {rateData.channels.all ? (
                            'All booking channels will be updated'
                          ) : (
                            Object.entries(rateData.channels)
                              .filter(([key, value]) => value && key !== 'all')
                              .map(([key]) => key.charAt(0).toUpperCase() + key.slice(1))
                              .join(', ') || 'No channels selected'
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Rate Changes History */}
                <div className="border-t pt-6" style={{ borderColor: 'var(--border)' }}>
                  <h4 className="font-semibold mb-4" style={{ color: 'var(--foreground)' }}>Recent Rate Changes</h4>
                  <div className="space-y-3">
                    {[
                      { date: '2025-01-15', oldRate: 139, newRate: 144, channels: 'All Channels', user: 'Harry (Manager)' },
                      { date: '2025-01-10', oldRate: 144, newRate: 139, channels: 'Booking.com, Expedia', user: 'System Auto' },
                      { date: '2025-01-05', oldRate: 149, newRate: 144, channels: 'All Channels', user: 'Harry (Manager)' }
                    ].map((change, index) => (
                      <div key={index} className="flex justify-between items-center p-3 rounded-lg transition-all hover:shadow-soft" style={{ backgroundColor: 'var(--muted)', border: '1px solid var(--border)' }}>
                        <div>
                          <div className="font-medium" style={{ color: 'var(--foreground)' }}>
                            ${change.oldRate} → ${change.newRate}
                          </div>
                          <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                            {change.channels} • {change.user}
                          </div>
                        </div>
                        <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                          {new Date(change.date).toLocaleDateString()}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}