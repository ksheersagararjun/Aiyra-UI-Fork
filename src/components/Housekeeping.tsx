import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { updateTaskStatus } from '../store/slices/housekeepingSlice';
import { updateRoomStatus as updateRoomStatusAction, updateHousekeepingStatus } from '../store/slices/roomsSlice';
import { toast } from 'sonner';
import { 
  Clock,
  Users,
  ClipboardCheck,
  Edit,
  Eye,
  Coffee,
  CheckCircle,
  AlertTriangle,
  Calendar,
  Timer,
  DollarSign,
  PlayCircle,
  PauseCircle,
  UserPlus,
  LogIn,
  LogOut,
  RotateCcw
} from 'lucide-react';

interface HousekeepingProps {
  hotelData?: any;
}

type Staff = {
  id: string;
  name: string;
  position: string;
  loginTime: string;
  logoutTime: string;
  actualLoginTime: string | null;
  actualLogoutTime: string | null;
  breakDuration: number;
  totalBreakTime: number;
  isActive: boolean;
  isOnBreak: boolean;
  breakStartTime: string | null;
  roomsAssigned: string[];
  roomsCompleted: string[];
  performance: number;
  hourlyRate: number;
  avatar: string;
  totalHoursThisPeriod: number;
  overtimeHours: number;
};

type RoomCleaningRecord = {
  room: string;
  status: 'completed' | 'in-progress' | 'pending' | 'maintenance';
  assignedTo: string;
  startTime: string | null;
  endTime: string | null;
  duration: number | null;
  comments: string;
  issues: string[];
};

export default function Housekeeping({ hotelData }: HousekeepingProps) {
  // Get real-time data from Redux
  const dispatch = useAppDispatch();
  const pmsRooms = useAppSelector(state => state.rooms.rooms);
  const pmsTasks = useAppSelector(state => state.housekeeping.tasks);
  
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedPeriod, setSelectedPeriod] = useState('current');
  const [currentTasksView, setCurrentTasksView] = useState('today'); // 'today' or 'yesterday'
  const [addStaffDialogOpen, setAddStaffDialogOpen] = useState(false);
  const [newStaffData, setNewStaffData] = useState({
    name: '',
    position: 'Housekeeper',
    hourlyRate: 16.00,
    loginTime: '08:00',
    logoutTime: '16:00'
  });

  // Enhanced staff data with time tracking and break functionality
  const [housekeepingStaff, setHousekeepingStaff] = useState<Staff[]>([
    {
      id: 'HK001',
      name: 'Bertha Martinez',
      position: 'Head Housekeeper',
      loginTime: '08:00',
      logoutTime: '16:00',
      actualLoginTime: '08:00',
      actualLogoutTime: null, // Still working
      breakDuration: 45, // Current break duration
      totalBreakTime: 60, // Total breaks today
      isActive: true,
      isOnBreak: false,
      breakStartTime: null,
      roomsAssigned: ['101', '102', '103', '104', '105', '106', '107', '108', '109', '110', '201', '202', '203', '204', '205'],
      roomsCompleted: ['101', '102', '103', '104', '105', '106', '107', '108', '109', '110', '201', '202', '203'],
      performance: 95,
      hourlyRate: 18.50,
      avatar: 'BM',
      totalHoursThisPeriod: 112,
      overtimeHours: 4
    },
    {
      id: 'HK002',
      name: 'Maria Rodriguez',
      position: 'Housekeeper',
      loginTime: '08:30',
      logoutTime: '16:30',
      actualLoginTime: '08:35',
      actualLogoutTime: null,
      breakDuration: 30,
      totalBreakTime: 45,
      isActive: true,
      isOnBreak: false,
      breakStartTime: null,
      roomsAssigned: ['206', '207', '208', '209', '210', '301', '302', '303', '304', '305', '306', '307', '308', '309', '310'],
      roomsCompleted: ['206', '207', '208', '209', '210', '301', '302', '303', '304', '305', '306', '307'],
      performance: 88,
      hourlyRate: 16.00,
      avatar: 'MR',
      totalHoursThisPeriod: 108,
      overtimeHours: 0
    }
  ]);

  // Enhanced room cleaning data with yesterday's completed tasks
  const generateRoomCleaningData = (isYesterday = false): RoomCleaningRecord[] => {
    const baseDate = isYesterday ? new Date(Date.now() - 24 * 60 * 60 * 1000) : new Date();
    const occupiedRooms = ['101', '102', '105', '107', '201', '203', '205', '207', '301', '303', '305', '307', '309', '310'];
    const maintenanceRooms = isYesterday ? ['108', '204', '306'] : ['103', '104', '106', '202', '204', '302', '304'];
    
    const roomData: RoomCleaningRecord[] = [];
    const allRooms = [...occupiedRooms, ...maintenanceRooms];

    allRooms.forEach((roomNumber, index) => {
      const assignedStaff = index < 15 ? housekeepingStaff[0] : housekeepingStaff[1];
      const isCompleted = isYesterday ? true : (!maintenanceRooms.includes(roomNumber) && Math.random() < 0.85);
      
      const notes = [
        'Room cleaned thoroughly. All amenities restocked.',
        'Guest checkout completed, standard cleaning done.',
        'Deep cleaning completed, room ready for next guest.',
        'Found guest item - sent to lost & found.',
        'Extra attention to bathroom, all surfaces sanitized.',
        'Minibar restocked, towels replaced.',
        'VIP cleaning completed with extra amenities.',
        'Standard turnover service completed on time.'
      ];

      const issues = (!isYesterday && maintenanceRooms.includes(roomNumber)) ? 
        ['Maintenance in progress - HVAC system repair'] : 
        (Math.random() < 0.1 ? ['Minor bathroom faucet drip reported'] : []);

      roomData.push({
        room: roomNumber,
        status: isYesterday ? 'completed' : 
                (maintenanceRooms.includes(roomNumber) ? 'maintenance' : 
                (isCompleted ? 'completed' : (Math.random() < 0.3 ? 'in-progress' : 'pending'))),
        assignedTo: assignedStaff.name,
        startTime: isCompleted ? (isYesterday ? '09:00' : '09:00') : null,
        endTime: isCompleted ? (isYesterday ? '09:45' : '09:45') : null,
        duration: isCompleted ? 45 + Math.floor(Math.random() * 20) : null,
        comments: isCompleted ? notes[index % notes.length] : '',
        issues: issues
      });
    });

    return roomData;
  };

  const roomCleaningDataToday = generateRoomCleaningData(false);
  const roomCleaningDataYesterday = generateRoomCleaningData(true);
  const currentRoomData = currentTasksView === 'today' ? roomCleaningDataToday : roomCleaningDataYesterday;

  // Time tracking functions
  const handleBreakToggle = (staffId: string) => {
    setHousekeepingStaff(prev => prev.map(staff => {
      if (staff.id === staffId) {
        const now = new Date();
        const currentTime = now.toTimeString().slice(0, 5);
        
        if (staff.isOnBreak) {
          // End break
          const breakStart = new Date(`${now.toDateString()} ${staff.breakStartTime}`);
          const breakDuration = Math.round((now.getTime() - breakStart.getTime()) / (1000 * 60));
          
          toast.success(`Break ended for ${staff.name}`, {
            description: `Break duration: ${breakDuration} minutes`
          });
          
          return {
            ...staff,
            isOnBreak: false,
            breakStartTime: null,
            breakDuration: 0,
            totalBreakTime: staff.totalBreakTime + breakDuration
          };
        } else {
          // Start break
          toast.info(`Break started for ${staff.name}`, {
            description: `Started at ${currentTime}`
          });
          
          return {
            ...staff,
            isOnBreak: true,
            breakStartTime: currentTime
          };
        }
      }
      return staff;
    }));
  };

  const handleManualTimeLog = (staffId: string, type: 'login' | 'logout', time: string) => {
    setHousekeepingStaff(prev => prev.map(staff => {
      if (staff.id === staffId) {
        if (type === 'login') {
          toast.success(`Login time updated for ${staff.name}`, {
            description: `Logged in at ${time}`
          });
          return { ...staff, actualLoginTime: time };
        } else {
          toast.success(`Logout time recorded for ${staff.name}`, {
            description: `Logged out at ${time}`
          });
          return { ...staff, actualLogoutTime: time };
        }
      }
      return staff;
    }));
  };

  const calculateActualWorkingHours = (staff: Staff) => {
    if (!staff.actualLoginTime) return 0;
    
    const loginTime = new Date(`${new Date().toDateString()} ${staff.actualLoginTime}`);
    const logoutTime = staff.actualLogoutTime 
      ? new Date(`${new Date().toDateString()} ${staff.actualLogoutTime}`)
      : new Date(); // Current time if still working
    
    const totalMinutes = (logoutTime.getTime() - loginTime.getTime()) / (1000 * 60);
    const workingMinutes = totalMinutes - staff.totalBreakTime;
    return Math.max(0, workingMinutes / 60);
  };

  const handleAddNewStaff = () => {
    if (!newStaffData.name.trim()) {
      toast.error('Please enter staff name');
      return;
    }

    const newStaff: Staff = {
      id: `HK${String(housekeepingStaff.length + 1).padStart(3, '0')}`,
      ...newStaffData,
      actualLoginTime: null,
      actualLogoutTime: null,
      breakDuration: 0,
      totalBreakTime: 0,
      isActive: false,
      isOnBreak: false,
      breakStartTime: null,
      roomsAssigned: [],
      roomsCompleted: [],
      performance: 0,
      avatar: newStaffData.name.split(' ').map(n => n[0]).join('').toUpperCase(),
      totalHoursThisPeriod: 0,
      overtimeHours: 0
    };

    setHousekeepingStaff(prev => [...prev, newStaff]);
    setNewStaffData({
      name: '',
      position: 'Housekeeper',
      hourlyRate: 16.00,
      loginTime: '08:00',
      logoutTime: '16:00'
    });
    setAddStaffDialogOpen(false);
    
    toast.success(`${newStaff.name} has been added to housekeeping staff`);
  };

  const calculateWorkingHours = (loginTime: string, logoutTime: string, breakDuration: number) => {
    if (!loginTime || !logoutTime) return '0';
    const login = new Date(`2024-01-01T${loginTime}:00`);
    const logout = new Date(`2024-01-01T${logoutTime}:00`);
    const totalMinutes = (logout.getTime() - login.getTime()) / (1000 * 60);
    const workingMinutes = totalMinutes - breakDuration;
    return (workingMinutes / 60).toFixed(1);
  };

  const calculatePayrollForPeriod = (staff: Staff, days = 15) => {
    const dailyHours = parseFloat(calculateWorkingHours(staff.loginTime, staff.logoutTime, staff.totalBreakTime));
    const regularHours = Math.min(dailyHours * days, 40 * (days / 7));
    const overtimeHours = Math.max(0, (dailyHours * days) - regularHours);
    const regularPay = regularHours * staff.hourlyRate;
    const overtimePay = overtimeHours * staff.hourlyRate * 1.5;
    
    return {
      regularHours: regularHours.toFixed(1),
      overtimeHours: overtimeHours.toFixed(1),
      regularPay: regularPay.toFixed(2),
      overtimePay: overtimePay.toFixed(2),
      totalPay: (regularPay + overtimePay).toFixed(2)
    };
  };

  const getStatusColor = (status: 'completed' | 'in-progress' | 'pending' | 'maintenance' | string) => {
    switch (status) {
      case 'completed': return 'var(--accent)';
      case 'in-progress': return 'var(--primary)';
      case 'pending': return 'var(--warning)';
      case 'maintenance': return 'var(--error)';
      default: return 'var(--muted-foreground)';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight" style={{ color: 'var(--foreground)' }}>
            Housekeeping Management
          </h1>
          <p className="font-medium mt-1" style={{ color: 'var(--muted-foreground)' }}>
            Manage housekeeping staff, time tracking, and room cleaning operations
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Label htmlFor="date" style={{ color: 'var(--foreground)' }}>Date:</Label>
            <Input
              id="date"
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-40 rounded-lg"
              style={{ border: '1px solid var(--border)' }}
            />
          </div>
          
          {/* Add Staff Button */}
          <Dialog open={addStaffDialogOpen} onOpenChange={setAddStaffDialogOpen}>
            <DialogTrigger asChild>
              <Button
                className="rounded-lg"
                style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
              >
                <UserPlus className="h-4 w-4 mr-2" />
                Add Staff
              </Button>
            </DialogTrigger>
            <DialogContent className="rounded-xl">
              <DialogHeader>
                <DialogTitle style={{ color: 'var(--foreground)' }}>Add New Housekeeping Staff</DialogTitle>
                <DialogDescription style={{ color: 'var(--muted-foreground)' }}>
                  Enter details for the new staff member
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label style={{ color: 'var(--foreground)' }}>Full Name *</Label>
                  <Input
                    value={newStaffData.name}
                    onChange={(e) => setNewStaffData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter full name"
                    className="mt-2 rounded-lg"
                    style={{ border: '1px solid var(--border)' }}
                  />
                </div>
                <div>
                  <Label style={{ color: 'var(--foreground)' }}>Position</Label>
                  <select
                    value={newStaffData.position}
                    onChange={(e) => setNewStaffData(prev => ({ ...prev, position: e.target.value }))}
                    className="w-full px-3 py-2 mt-2 rounded-lg"
                    style={{ border: '1px solid var(--border)' }}
                  >
                    <option value="Housekeeper">Housekeeper</option>
                    <option value="Head Housekeeper">Head Housekeeper</option>
                    <option value="Assistant Housekeeper">Assistant Housekeeper</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label style={{ color: 'var(--foreground)' }}>Hourly Rate ($)</Label>
                    <Input
                      type="number"
                      step="0.25"
                      value={newStaffData.hourlyRate}
                      onChange={(e) => setNewStaffData(prev => ({ ...prev, hourlyRate: parseFloat(e.target.value) || 16 }))}
                      className="mt-2 rounded-lg"
                      style={{ border: '1px solid var(--border)' }}
                    />
                  </div>
                  <div>
                    <Label style={{ color: 'var(--foreground)' }}>Shift Hours</Label>
                    <div className="flex space-x-2 mt-2">
                      <Input
                        type="time"
                        value={newStaffData.loginTime}
                        onChange={(e) => setNewStaffData(prev => ({ ...prev, loginTime: e.target.value }))}
                        className="rounded-lg flex-1"
                        style={{ border: '1px solid var(--border)' }}
                      />
                      <Input
                        type="time"
                        value={newStaffData.logoutTime}
                        onChange={(e) => setNewStaffData(prev => ({ ...prev, logoutTime: e.target.value }))}
                        className="rounded-lg flex-1"
                        style={{ border: '1px solid var(--border)' }}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button
                    variant="outline"
                    onClick={() => setAddStaffDialogOpen(false)}
                    className="rounded-lg"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleAddNewStaff}
                    className="rounded-lg"
                    style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
                  >
                    Add Staff Member
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium" style={{ color: 'var(--muted-foreground)' }}>Active Staff</p>
              <p className="text-2xl font-bold" style={{ color: 'var(--accent)' }}>
                {housekeepingStaff.filter(s => s.isActive).length}
              </p>
            </div>
            <Users className="h-8 w-8" style={{ color: 'var(--accent)' }} />
          </div>
        </Card>
        
        <Card className="p-4 shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium" style={{ color: 'var(--muted-foreground)' }}>Rooms Completed</p>
              <p className="text-2xl font-bold" style={{ color: 'var(--primary)' }}>
                {currentRoomData.filter(r => r.status === 'completed').length}
              </p>
            </div>
            <CheckCircle className="h-8 w-8" style={{ color: 'var(--primary)' }} />
          </div>
        </Card>
        
        <Card className="p-4 shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium" style={{ color: 'var(--muted-foreground)' }}>On Break</p>
              <p className="text-2xl font-bold" style={{ color: 'var(--warning)' }}>
                {housekeepingStaff.filter(s => s.isOnBreak).length}
              </p>
            </div>
            <Coffee className="h-8 w-8" style={{ color: 'var(--warning)' }} />
          </div>
        </Card>
        
        <Card className="p-4 shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium" style={{ color: 'var(--muted-foreground)' }}>Total Hours Today</p>
              <p className="text-2xl font-bold" style={{ color: 'var(--primary-hover)' }}>
                {housekeepingStaff.reduce((total, staff) => total + calculateActualWorkingHours(staff), 0).toFixed(1)}
              </p>
            </div>
            <Clock className="h-8 w-8" style={{ color: 'var(--primary-hover)' }} />
          </div>
        </Card>
      </div>

      <Tabs defaultValue="staff-management" className="space-y-6">
        <TabsList 
          className="rounded-lg"
          style={{ backgroundColor: 'var(--surface-tertiary)', border: '1px solid var(--border)' }}
        >
          <TabsTrigger value="staff-management" className="rounded-lg">
            Staff Management
          </TabsTrigger>
          <TabsTrigger value="room-assignments" className="rounded-lg">
            Room Assignments
          </TabsTrigger>
          <TabsTrigger value="payroll-reports" className="rounded-lg">
            Payroll Reports
          </TabsTrigger>
        </TabsList>

        {/* Enhanced Staff Management Tab */}
        <TabsContent value="staff-management" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {housekeepingStaff.map((member) => {
              const actualHours = calculateActualWorkingHours(member);
              return (
                <Card
                  key={member.id}
                  className="shadow-card rounded-xl"
                  style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
                >
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center space-x-3">
                        <div 
                          className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
                          style={{ backgroundColor: 'var(--primary)' }}
                        >
                          {member.avatar}
                        </div>
                        <div>
                          <h3 className="font-semibold" style={{ color: 'var(--foreground)' }}>{member.name}</h3>
                          <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>{member.position}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge 
                          variant={member.isActive ? "default" : "secondary"}
                          className="rounded-lg"
                          style={{ 
                            backgroundColor: member.isOnBreak ? 'var(--warning)' : (member.isActive ? 'var(--accent)' : 'var(--muted-foreground)'),
                            color: 'var(--primary-foreground)'
                          }}
                        >
                          {member.isOnBreak ? "On Break" : (member.isActive ? "Active" : "Off Duty")}
                        </Badge>
                      </div>
                    </div>
                    
                    {/* Enhanced Time Tracking */}
                    <div 
                      className="p-4 rounded-lg mb-4"
                      style={{ backgroundColor: 'var(--surface-tertiary)' }}
                    >
                      <h4 className="font-medium mb-3" style={{ color: 'var(--foreground)' }}>Time Tracking</h4>
                      
                      {/* Manual Time Entry */}
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <Label className="text-sm mb-1" style={{ color: 'var(--muted-foreground)' }}>Login Time</Label>
                          <div className="flex space-x-2">
                            <Input
                              type="time"
                              value={member.actualLoginTime || member.loginTime}
                              onChange={(e) => handleManualTimeLog(member.id, 'login', e.target.value)}
                              className="rounded-lg flex-1"
                              style={{ border: '1px solid var(--border)' }}
                              disabled={!member.isActive}
                            />
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                const currentTime = new Date().toTimeString().slice(0, 5);
                                handleManualTimeLog(member.id, 'login', currentTime);
                              }}
                              className="rounded-lg"
                              style={{ borderColor: 'var(--border)' }}
                            >
                              <LogIn className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <div>
                          <Label className="text-sm mb-1" style={{ color: 'var(--muted-foreground)' }}>Logout Time</Label>
                          <div className="flex space-x-2">
                            <Input
                              type="time"
                              value={member.actualLogoutTime || ''}
                              onChange={(e) => handleManualTimeLog(member.id, 'logout', e.target.value)}
                              className="rounded-lg flex-1"
                              style={{ border: '1px solid var(--border)' }}
                              placeholder="Not logged out"
                            />
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                const currentTime = new Date().toTimeString().slice(0, 5);
                                handleManualTimeLog(member.id, 'logout', currentTime);
                              }}
                              className="rounded-lg"
                              style={{ borderColor: 'var(--border)' }}
                            >
                              <LogOut className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>

                      {/* Break Controls */}
                      <div className="flex items-center justify-between p-3 rounded-lg mb-3" 
                           style={{ backgroundColor: member.isOnBreak ? 'var(--warning-light)' : 'var(--surface-secondary)', border: '1px solid var(--border)' }}>
                        <div>
                          <span className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>
                            {member.isOnBreak ? `On break since ${member.breakStartTime}` : 'Ready to work'}
                          </span>
                          <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                            Total breaks today: {member.totalBreakTime} minutes
                          </div>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => handleBreakToggle(member.id)}
                          className="rounded-lg"
                          style={{ 
                            backgroundColor: member.isOnBreak ? '#EF4444' : 'var(--warning)',
                            color: '#FFFFFF'
                          }}
                        >
                          {member.isOnBreak ? (
                            <>
                              <PlayCircle className="h-4 w-4 mr-2" />
                              Resume
                            </>
                          ) : (
                            <>
                              <PauseCircle className="h-4 w-4 mr-2" />
                              Break
                            </>
                          )}
                        </Button>
                      </div>

                      {/* Working Hours Summary */}
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div className="text-center">
                          <div style={{ color: 'var(--muted-foreground)' }}>Scheduled</div>
                          <div className="font-medium" style={{ color: 'var(--foreground)' }}>
                            {calculateWorkingHours(member.loginTime, member.logoutTime, member.totalBreakTime)}h
                          </div>
                        </div>
                        <div className="text-center">
                          <div style={{ color: 'var(--muted-foreground)' }}>Actual</div>
                          <div className="font-medium" style={{ color: 'var(--primary)' }}>
                            {actualHours.toFixed(1)}h
                          </div>
                        </div>
                        <div className="text-center">
                          <div style={{ color: 'var(--muted-foreground)' }}>Breaks</div>
                          <div className="font-medium" style={{ color: 'var(--warning)' }}>
                            {member.totalBreakTime}m
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Performance */}
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium" style={{ color: 'var(--foreground)' }}>Performance</span>
                        <span className="font-bold" style={{ color: 'var(--accent)' }}>{member.performance}%</span>
                      </div>
                      <div className="w-full rounded-full h-2" style={{ backgroundColor: 'var(--surface-tertiary)' }}>
                        <div 
                          className="h-2 rounded-full transition-all" 
                          style={{ 
                            backgroundColor: 'var(--accent)',
                            width: `${member.performance}%` 
                          }}
                        ></div>
                      </div>
                    </div>

                    {/* Room Assignment Summary */}
                    <div className="mb-4">
                      <h4 className="font-medium mb-2" style={{ color: 'var(--foreground)' }}>Today's Assignments</h4>
                      <div className="flex justify-between text-sm mb-2" style={{ color: 'var(--muted-foreground)' }}>
                        <span>Assigned: {member.roomsAssigned.length}</span>
                        <span>Completed: {member.roomsCompleted.length}</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {member.roomsAssigned.slice(0, 8).map((room, index) => (
                          <Badge 
                            key={index} 
                            variant={member.roomsCompleted.includes(room) ? "default" : "outline"}
                            className="text-xs rounded-lg"
                            style={{
                              backgroundColor: member.roomsCompleted.includes(room) ? 'var(--accent)' : 'transparent',
                              borderColor: 'var(--border)',
                              color: member.roomsCompleted.includes(room) ? 'var(--accent-foreground)' : 'var(--muted-foreground)'
                            }}
                          >
                            {room}
                          </Badge>
                        ))}
                        {member.roomsAssigned.length > 8 && (
                          <Badge 
                            variant="outline" 
                            className="text-xs rounded-lg"
                            style={{ borderColor: 'var(--border)', color: 'var(--muted-foreground)' }}
                          >
                            +{member.roomsAssigned.length - 8}
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="flex-1 rounded-lg"
                        style={{ borderColor: 'var(--border)' }}
                      >
                        <Edit className="h-4 w-4 mr-2" />
                        Edit Details
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1 rounded-lg"
                        style={{ borderColor: 'var(--border)' }}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* Enhanced Room Assignments Tab with Task Toggle */}
        <TabsContent value="room-assignments" className="space-y-6">
          <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-semibold mb-1" style={{ color: 'var(--foreground)' }}>Room Cleaning Assignments</h3>
                  <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                    Track room cleaning progress
                  </p>
                </div>
                
                {/* Task View Toggle */}
                <div className="flex items-center space-x-2 p-1 rounded-lg" style={{ backgroundColor: 'var(--surface-tertiary)', border: '1px solid var(--border)' }}>
                  <Button
                    variant={currentTasksView === 'today' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setCurrentTasksView('today')}
                    className="rounded-lg"
                    style={currentTasksView === 'today' ? { backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' } : {}}
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Today's Tasks
                  </Button>
                  <Button
                    variant={currentTasksView === 'yesterday' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setCurrentTasksView('yesterday')}
                    className="rounded-lg"
                    style={currentTasksView === 'yesterday' ? { backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' } : {}}
                  >
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Yesterday's Completed
                  </Button>
                </div>
              </div>
              
              <div className="space-y-4">
                {currentRoomData.map((room, index) => (
                  <div 
                    key={index} 
                    className="flex items-center justify-between p-4 rounded-lg"
                    style={{ border: '1px solid var(--border)' }}
                  >
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="font-semibold text-lg" style={{ color: 'var(--foreground)' }}>Room {room.room}</span>
                        <Badge 
                          className="rounded-lg text-white font-medium"
                          style={{ backgroundColor: getStatusColor(room.status) }}
                        >
                          {room.status}
                        </Badge>
                        {room.issues.length > 0 && (
                          <AlertTriangle className="h-4 w-4" style={{ color: 'var(--error)' }} />
                        )}
                        {currentTasksView === 'yesterday' && (
                          <Badge 
                            variant="outline"
                            className="text-xs"
                            style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
                          >
                            Completed Yesterday
                          </Badge>
                        )}
                      </div>
                      <div className="text-sm space-y-1" style={{ color: 'var(--muted-foreground)' }}>
                        <p><strong>Assigned to:</strong> {room.assignedTo}</p>
                        {room.startTime && (
                          <p>
                            <strong>Started:</strong> {room.startTime}
                            {room.endTime && ` • Completed: ${room.endTime} • Duration: ${room.duration} mins`}
                          </p>
                        )}
                        {room.comments && (
                          <p style={{ color: 'var(--primary)' }}><strong>Note:</strong> {room.comments}</p>
                        )}
                        {room.issues.length > 0 && (
                          <p style={{ color: 'var(--error)' }}><strong>Issues:</strong> {room.issues.join(', ')}</p>
                        )}
                      </div>
                    </div>
                    
                    {currentTasksView === 'today' && (
                      <div className="flex space-x-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="rounded-lg"
                          style={{ borderColor: 'var(--border)' }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Payroll Reports Tab */}
        <TabsContent value="payroll-reports" className="space-y-6">
          <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <div className="p-6">
              <h3 className="font-semibold mb-4" style={{ color: 'var(--foreground)' }}>Payroll Summary - {selectedPeriod === 'current' ? 'Current' : 'Previous'} Pay Period</h3>
              
              <div className="space-y-4">
                {housekeepingStaff.map((member) => {
                  const payroll = calculatePayrollForPeriod(member);
                  return (
                    <div 
                      key={member.id}
                      className="p-4 rounded-lg border"
                      style={{ backgroundColor: 'var(--surface-tertiary)', borderColor: 'var(--border)' }}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-medium" style={{ color: 'var(--foreground)' }}>{member.name}</h4>
                          <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>{member.position} • ${member.hourlyRate}/hour</p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold" style={{ color: 'var(--accent)' }}>${payroll.totalPay}</div>
                          <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Total Pay</div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-4 gap-4 text-sm">
                        <div className="text-center">
                          <div style={{ color: 'var(--muted-foreground)' }}>Regular Hours</div>
                          <div className="font-medium" style={{ color: 'var(--foreground)' }}>{payroll.regularHours}h</div>
                          <div className="text-xs" style={{ color: 'var(--accent)' }}>${payroll.regularPay}</div>
                        </div>
                        <div className="text-center">
                          <div style={{ color: 'var(--muted-foreground)' }}>Overtime Hours</div>
                          <div className="font-medium" style={{ color: 'var(--foreground)' }}>{payroll.overtimeHours}h</div>
                          <div className="text-xs" style={{ color: 'var(--warning)' }}>${payroll.overtimePay}</div>
                        </div>
                        <div className="text-center">
                          <div style={{ color: 'var(--muted-foreground)' }}>Performance</div>
                          <div className="font-medium" style={{ color: 'var(--foreground)' }}>{member.performance}%</div>
                        </div>
                        <div className="text-center">
                          <div style={{ color: 'var(--muted-foreground)' }}>Rooms Completed</div>
                          <div className="font-medium" style={{ color: 'var(--foreground)' }}>{member.roomsCompleted.length}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <div className="mt-6 p-4 rounded-lg" style={{ backgroundColor: 'var(--accent-light)', border: '1px solid var(--border)' }}>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-lg font-bold" style={{ color: 'var(--primary)' }}>
                      ${housekeepingStaff.reduce((total, member) => total + parseFloat(calculatePayrollForPeriod(member).totalPay), 0).toFixed(2)}
                    </div>
                    <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Total Payroll</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold" style={{ color: 'var(--primary)' }}>
                      {housekeepingStaff.reduce((total, member) => total + parseFloat(calculatePayrollForPeriod(member).regularHours), 0).toFixed(1)}h
                    </div>
                    <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Regular Hours</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold" style={{ color: 'var(--primary)' }}>
                      {housekeepingStaff.reduce((total, member) => total + parseFloat(calculatePayrollForPeriod(member).overtimeHours), 0).toFixed(1)}h
                    </div>
                    <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Overtime Hours</div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}