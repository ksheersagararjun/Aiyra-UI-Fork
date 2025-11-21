import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Checkbox } from './ui/checkbox';
import { toast } from 'sonner';
import { 
  Settings,
  Users,
  Bed,
  Plus,
  Edit,
  Trash2,
  Save,
  Shield,
  Bell,
  Database,
  Key,
  Building,
  DollarSign,
  Globe,
  Mail,
  Lock,
  FileText,
  Activity,
  Wifi,
  CreditCard,
  MapPin,
  Phone,
  Calendar,
  AlertCircle,
  CheckCircle,
  Download,
  Upload,
  RefreshCw,
  Eye,
  EyeOff,
  Search,
  TrendingUp
} from 'lucide-react';

export default function Administration() {
  type ChannelManager = {
    id: string;
    name: string;
    provider: string;
    description: string;
    status: string;
    connectedOTAs: number;
    lastSync: string;
    apiKey: string;
    webhookUrl: string;
    isActive: boolean;
  };

  type RMSProvider = {
    id: string;
    name: string;
    provider: string;
    description: string;
    status: string;
    lastSync: string;
    apiKey: string;
    webhookUrl: string;
    recommendations: number;
    revenueImpact: string;
    isActive: boolean;
  };

  type PaymentGateway = {
    id: string;
    name: string;
    type: string;
    status: string;
    fees: string;
    apiKey: string;
    webhookSecret: string;
    isActive: boolean;
  };
  const [userDialogOpen, setUserDialogOpen] = useState(false);
  const [roomTypeDialogOpen, setRoomTypeDialogOpen] = useState(false);
  const [taxDialogOpen, setTaxDialogOpen] = useState(false);
  const [securityDialogOpen, setSecurityDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [editingRoomType, setEditingRoomType] = useState(null);
  type TaxSetting = { id: string; name: string; rate: number; isActive: boolean };
  const [editingTax, setEditingTax] = useState<TaxSetting | null>(null);
  const [newTax, setNewTax] = useState<{ name: string; rate: string; isActive: boolean }>({ name: '', rate: '', isActive: true });

  // Hotel Settings State
  const [hotelSettings, setHotelSettings] = useState({
    name: 'Aiyra Grand Hotel',
    address: '123 Luxury Avenue, New York, NY 10001',
    phone: '+1 (212) 555-0100',
    email: 'info@aiyrahotel.com',
    website: 'www.aiyrahotel.com',
    checkInTime: '15:00',
    checkOutTime: '11:00',
    currency: 'USD',
    timezone: 'America/New_York',
    totalRooms: 40
  });

  // User Management State
  const [users, setUsers] = useState([
    {
      id: 'USR001',
      name: 'Harry (Manager)',
      email: 'harry@aiyrahotel.com',
      role: 'Hotel Manager',
      department: 'Management',
      permissions: ['all'],
      isActive: true,
      lastLogin: '2025-01-10 09:30 AM'
    },
    {
      id: 'USR002',
      name: 'Sarah (Front Desk)',
      email: 'sarah@aiyrahotel.com',
      role: 'Front Desk Agent',
      department: 'Front Desk',
      permissions: ['reservations', 'check-in', 'check-out'],
      isActive: true,
      lastLogin: '2025-01-10 08:15 AM'
    },
    {
      id: 'USR003',
      name: 'Mike (Housekeeping)',
      email: 'mike@aiyrahotel.com',
      role: 'Housekeeping Manager',
      department: 'Housekeeping',
      permissions: ['housekeeping', 'maintenance'],
      isActive: true,
      lastLogin: '2025-01-10 07:00 AM'
    }
  ]);

  // Room Types State
  const [roomTypes, setRoomTypes] = useState([
    {
      id: 'RT001',
      name: 'Standard King',
      bedType: 'King Bed',
      capacity: 2,
      basePrice: 120,
      count: 10,
      amenities: ['Wi-Fi', 'AC', 'TV', 'Coffee Maker'],
      isActive: true
    },
    {
      id: 'RT002',
      name: 'Standard Queen',
      bedType: 'Queen Bed',
      capacity: 2,
      basePrice: 110,
      count: 8,
      amenities: ['Wi-Fi', 'AC', 'TV', 'Coffee Maker'],
      isActive: true
    },
    {
      id: 'RT003',
      name: 'Deluxe Double',
      bedType: 'Two Double Beds',
      capacity: 4,
      basePrice: 150,
      count: 12,
      amenities: ['Wi-Fi', 'AC', 'TV', 'Mini Bar', 'Microwave'],
      isActive: true
    },
    {
      id: 'RT004',
      name: 'Family Suite',
      bedType: 'King + Sofa Bed',
      capacity: 4,
      basePrice: 280,
      count: 5,
      amenities: ['Wi-Fi', 'AC', 'TV', 'Mini Bar', 'Kitchenette', 'Living Area'],
      isActive: true
    },
    {
      id: 'RT005',
      name: 'Deluxe with Bathtub',
      bedType: 'King Bed',
      capacity: 2,
      basePrice: 200,
      count: 5,
      amenities: ['Wi-Fi', 'AC', 'TV', 'Mini Bar', 'Bathtub', 'Premium Toiletries'],
      isActive: true
    }
  ]);

  // Tax Configuration State
  const [taxSettings, setTaxSettings] = useState<TaxSetting[]>([
    { id: 'TAX001', name: 'Occupancy Tax', rate: 12.0, isActive: true },
    { id: 'TAX002', name: 'Sales Tax', rate: 8.5, isActive: true },
    { id: 'TAX003', name: 'Tourism Tax', rate: 2.0, isActive: true }
  ]);

  // Channel Manager State (Flexible - can be any provider)
  const [channelManagers, setChannelManagers] = useState([
    {
      id: 'CM001',
      name: 'My Channel Manager',
      description: 'Custom channel manager integration',
      provider: 'Custom Provider', // User can set any provider name
      status: 'Connected',
      connectedOTAs: 12,
      lastSync: '2025-01-10 14:45',
      apiKey: '••••••••••••••••',
      webhookUrl: 'https://api.mychannelmanager.com/webhook',
      isActive: true
    }
  ]);

  const [addChannelManagerDialogOpen, setAddChannelManagerDialogOpen] = useState(false);
  const [channelManagerSettingsOpen, setChannelManagerSettingsOpen] = useState(false);
  const [selectedChannelManager, setSelectedChannelManager] = useState<ChannelManager | null>(null);
  const [newChannelManager, setNewChannelManager] = useState({
    name: '',
    provider: '',
    description: '',
    apiKey: '',
    apiSecret: '',
    webhookUrl: '',
    baseUrl: ''
  });

  // OTA Channels State (can be managed directly OR through channel manager)
  const [otaChannels, setOtaChannels] = useState([
    {
      id: 'OTA001',
      name: 'Booking.com',
      commission: 15,
      status: 'Connected',
      lastSync: '2025-01-10 14:30',
      isActive: true,
      managedBy: 'Custom Provider' // Dynamically set based on active channel manager
    },
    {
      id: 'OTA002',
      name: 'Expedia',
      commission: 18,
      status: 'Connected',
      lastSync: '2025-01-10 14:25',
      isActive: true,
      managedBy: 'Custom Provider'
    },
    {
      id: 'OTA003',
      name: 'Airbnb',
      commission: 12,
      status: 'Connected',
      lastSync: '2025-01-10 14:20',
      isActive: true,
      managedBy: 'Custom Provider'
    },
    {
      id: 'OTA004',
      name: 'Hotels.com',
      commission: 16,
      status: 'Connected',
      lastSync: '2025-01-10 14:30',
      isActive: true,
      managedBy: 'Custom Provider'
    },
    {
      id: 'OTA005',
      name: 'Agoda',
      commission: 17,
      status: 'Connected',
      lastSync: '2025-01-10 14:25',
      isActive: true,
      managedBy: 'Custom Provider'
    },
    {
      id: 'OTA006',
      name: 'Trip.com',
      commission: 14,
      status: 'Disconnected',
      lastSync: '2025-01-09 10:15',
      isActive: false,
      managedBy: null // Can be connected directly
    }
  ]);

  // Revenue Management System State (Flexible - can be any provider)
  const [rmsProviders, setRmsProviders] = useState([
    {
      id: 'RMS001',
      name: 'My RMS Provider',
      provider: 'Custom RMS', // User can set any RMS provider name
      description: 'Revenue management system integration',
      status: 'Connected',
      lastSync: '2025-01-10 15:00',
      apiKey: '••••••••••••••••',
      webhookUrl: 'https://api.myrmsprovider.com/webhook',
      recommendations: 8,
      revenueImpact: '+12.5%',
      isActive: true
    }
  ]);

  const [addRMSDialogOpen, setAddRMSDialogOpen] = useState(false);
  const [rmsSettingsOpen, setRmsSettingsOpen] = useState(false);
  const [selectedRMS, setSelectedRMS] = useState<RMSProvider | null>(null);
  const [newRMS, setNewRMS] = useState({
    name: '',
    provider: '',
    description: '',
    apiKey: '',
    apiSecret: '',
    webhookUrl: '',
    baseUrl: ''
  });

  // RMS Recommendations (from Duetto)
  const [rmsRecommendations, setRmsRecommendations] = useState([
    {
      id: 'REC001',
      date: '2025-01-15 to 2025-01-17',
      roomType: 'Standard King',
      currentRate: 120,
      suggestedRate: 145,
      reason: 'Weekend demand spike + local event',
      confidence: 92,
      expectedRevenue: '+$2,400',
      status: 'pending'
    },
    {
      id: 'REC002',
      date: '2025-01-20 to 2025-01-25',
      roomType: 'Deluxe Double',
      currentRate: 150,
      suggestedRate: 135,
      reason: 'Low midweek demand forecast',
      confidence: 85,
      expectedRevenue: '-$900 but +occupancy',
      status: 'pending'
    },
    {
      id: 'REC003',
      date: '2025-01-11 to 2025-01-12',
      roomType: 'Family Suite',
      currentRate: 280,
      suggestedRate: 320,
      reason: 'High demand + limited availability',
      confidence: 95,
      expectedRevenue: '+$1,200',
      status: 'pending'
    }
  ]);

  // Payment Gateway State
  const [paymentGateways, setPaymentGateways] = useState([
    {
      id: 'PG001',
      name: 'Stripe',
      type: 'Credit Card',
      status: 'Active',
      fees: '2.9% + $0.30',
      apiKey: '••••••••••••sk_live_1234',
      webhookSecret: '••••••••••••whsec_5678',
      isActive: true
    },
    {
      id: 'PG002',
      name: 'PayPal',
      type: 'Online Payment',
      status: 'Active',
      fees: '3.49% + $0.49',
      apiKey: '••••••••••••AXB123456',
      webhookSecret: '••••••••••••secret789',
      isActive: true
    },
    {
      id: 'PG003',
      name: 'Square',
      type: 'POS Terminal',
      status: 'Inactive',
      fees: '2.6% + $0.10',
      apiKey: '',
      webhookSecret: '',
      isActive: false
    }
  ]);

  const [addGatewayDialogOpen, setAddGatewayDialogOpen] = useState(false);
  const [configureGatewayDialogOpen, setConfigureGatewayDialogOpen] = useState(false);
  const [selectedGateway, setSelectedGateway] = useState<PaymentGateway | null>(null);
  const [newGateway, setNewGateway] = useState({
    name: '',
    type: 'Credit Card',
    fees: '',
    apiKey: '',
    webhookSecret: ''
  });

  // Audit Logs State
  const [auditLogs, setAuditLogs] = useState([
    {
      id: 'LOG001',
      timestamp: '2025-01-10 14:35:22',
      user: 'Harry (Manager)',
      action: 'Rate Update',
      details: 'Updated Standard King rate from $115 to $120',
      module: 'Rates',
      ipAddress: '192.168.1.100'
    },
    {
      id: 'LOG002',
      timestamp: '2025-01-10 13:20:15',
      user: 'Sarah (Front Desk)',
      action: 'Check-In',
      details: 'Checked in guest John Smith to Room 205',
      module: 'Front Desk',
      ipAddress: '192.168.1.105'
    },
    {
      id: 'LOG003',
      timestamp: '2025-01-10 12:10:45',
      user: 'Harry (Manager)',
      action: 'User Created',
      details: 'Created new user account for Emma Wilson',
      module: 'Administration',
      ipAddress: '192.168.1.100'
    }
  ]);

  const handleAddUser = () => {
    setEditingUser(null);
    setUserDialogOpen(true);
  };

  const handleEditUser = (user: any) => {
    setEditingUser(user);
    setUserDialogOpen(true);
  };

  const handleSaveUser = () => {
    if (editingUser) {
      toast.success('User updated successfully!');
    } else {
      toast.success('User created successfully!');
    }
    setUserDialogOpen(false);
    setEditingUser(null);
  };

  const handleDeleteUser = (userId: string) => {
    toast.success('User deleted successfully!');
  };

  const handleAddRoomType = () => {
    setEditingRoomType(null);
    setRoomTypeDialogOpen(true);
  };

  const handleEditRoomType = (roomType: any) => {
    setEditingRoomType(roomType);
    setRoomTypeDialogOpen(true);
  };

  const handleSaveRoomType = () => {
    if (editingRoomType) {
      toast.success('Room type updated successfully!');
    } else {
      toast.success('Room type created successfully!');
    }
    setRoomTypeDialogOpen(false);
    setEditingRoomType(null);
  };

  const handleSaveHotelSettings = () => {
    toast.success('Hotel settings saved successfully!');
  };

  const handleAddTax = () => {
    setEditingTax(null);
    setNewTax({ name: '', rate: '', isActive: true });
    setTaxDialogOpen(true);
  };

  const handleEditTax = (tax: TaxSetting) => {
    setEditingTax(tax);
    setNewTax({ name: tax.name, rate: tax.rate.toString(), isActive: tax.isActive });
    setTaxDialogOpen(true);
  };

  const handleSaveTax = () => {
    if (!newTax.name || !newTax.rate) {
      toast.error('Please fill in all fields');
      return;
    }
    
    if (editingTax) {
      setTaxSettings(taxSettings.map((t: TaxSetting) => 
        t.id === editingTax.id 
          ? { ...t, name: newTax.name, rate: parseFloat(newTax.rate), isActive: newTax.isActive }
          : t
      ));
      toast.success('Tax updated successfully!');
    } else {
      const tax = {
        id: `TAX${Date.now()}`,
        name: newTax.name,
        rate: parseFloat(newTax.rate),
        isActive: newTax.isActive
      };
      setTaxSettings([...taxSettings, tax]);
      toast.success('Tax added successfully!');
    }
    
    setTaxDialogOpen(false);
    setNewTax({ name: '', rate: '', isActive: true });
    setEditingTax(null);
  };

  const handleDeleteTax = (taxId: string) => {
    setTaxSettings(taxSettings.filter(t => t.id !== taxId));
    toast.success('Tax deleted successfully!');
  };

  const handleOpenSecurityConfig = () => {
    setSecurityDialogOpen(true);
  };

  const handleSyncOTA = (otaName: string) => {
    toast.success(`Syncing with ${otaName}...`, {
      description: 'Rate and availability updated successfully'
    });
  };

  const handleAcceptRMSRecommendation = (recommendation: any) => {
    toast.success('Rate recommendation accepted!', {
      description: `${recommendation.roomType} rate updated to ${recommendation.suggestedRate}`
    });
    setRmsRecommendations(prev => prev.filter(r => r.id !== recommendation.id));
  };

  const handleRejectRMSRecommendation = (recommendation: any) => {
    toast.info('Recommendation dismissed');
    setRmsRecommendations(prev => prev.filter(r => r.id !== recommendation.id));
  };

  const handleAddChannelManager = () => {
    if (!newChannelManager.name || !newChannelManager.provider || !newChannelManager.apiKey) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    const channelManager = {
      id: `CM${Date.now()}`,
      name: newChannelManager.name,
      provider: newChannelManager.provider,
      description: newChannelManager.description,
      status: 'Connected',
      connectedOTAs: 0,
      lastSync: new Date().toLocaleString(),
      apiKey: '••••••••' + newChannelManager.apiKey.slice(-4),
      webhookUrl: newChannelManager.webhookUrl,
      isActive: true
    };
    
    setChannelManagers([...channelManagers, channelManager]);
    toast.success(`${newChannelManager.provider} connected successfully!`, {
      description: 'Channel manager integration is now active'
    });
    
    setAddChannelManagerDialogOpen(false);
    setNewChannelManager({
      name: '',
      provider: '',
      description: '',
      apiKey: '',
      apiSecret: '',
      webhookUrl: '',
      baseUrl: ''
    });
  };

  const handleAddRMS = () => {
    if (!newRMS.name || !newRMS.provider || !newRMS.apiKey) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    const rms: RMSProvider = {
      id: `RMS${Date.now()}`,
      name: newRMS.name,
      provider: newRMS.provider,
      description: newRMS.description,
      status: 'Connected',
      lastSync: new Date().toLocaleString(),
      apiKey: '••••••••' + newRMS.apiKey.slice(-4),
      webhookUrl: newRMS.webhookUrl,
      recommendations: 0,
      revenueImpact: '+0%',
      isActive: true
    };
    
    setRmsProviders([...rmsProviders, rms]);
    toast.success(`${newRMS.provider} connected successfully!`, {
      description: 'RMS integration is now active'
    });
    
    setAddRMSDialogOpen(false);
    setNewRMS({
      name: '',
      provider: '',
      description: '',
      apiKey: '',
      apiSecret: '',
      webhookUrl: '',
      baseUrl: ''
    });
  };

  const handleDeleteChannelManager = (id: string) => {
    setChannelManagers(channelManagers.filter(cm => cm.id !== id));
    toast.success('Channel manager removed');
  };

  const handleDeleteRMS = (id: string) => {
    setRmsProviders(rmsProviders.filter(rms => rms.id !== id));
    toast.success('RMS provider removed');
  };

  const handleOpenChannelManagerSettings = (cm: ChannelManager) => {
    setSelectedChannelManager(cm);
    setChannelManagerSettingsOpen(true);
  };

  const handleOpenRMSSettings = (rms: RMSProvider) => {
    setSelectedRMS(rms);
    setRmsSettingsOpen(true);
  };

  const handleSaveChannelManagerSettings = () => {
    toast.success('Channel Manager settings updated');
    setChannelManagerSettingsOpen(false);
  };

  const handleSaveRMSSettings = () => {
    toast.success('RMS settings updated');
    setRmsSettingsOpen(false);
  };

  const handleAddGateway = () => {
    if (!newGateway.name || !newGateway.apiKey) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    const gateway: PaymentGateway = {
      id: `PG${Date.now()}`,
      name: newGateway.name,
      type: newGateway.type,
      status: 'Active',
      fees: newGateway.fees,
      apiKey: '••••••••' + newGateway.apiKey.slice(-4),
      webhookSecret: newGateway.webhookSecret ? '••••••••' + newGateway.webhookSecret.slice(-4) : '',
      isActive: true
    };
    
    setPaymentGateways([...paymentGateways, gateway]);
    toast.success(`${newGateway.name} gateway added successfully!`);
    
    setAddGatewayDialogOpen(false);
    setNewGateway({
      name: '',
      type: 'Credit Card',
      fees: '',
      apiKey: '',
      webhookSecret: ''
    });
  };

  const handleConfigureGateway = (gateway: PaymentGateway) => {
    setSelectedGateway(gateway);
    setConfigureGatewayDialogOpen(true);
  };

  const handleSaveGatewayConfig = () => {
    toast.success(`${selectedGateway?.name ?? 'Gateway'} configuration saved`);
    setConfigureGatewayDialogOpen(false);
  };

  const handleToggleGateway = (gatewayId: string) => {
    setPaymentGateways(paymentGateways.map(gw => 
      gw.id === gatewayId 
        ? { ...gw, isActive: !gw.isActive, status: !gw.isActive ? 'Active' : 'Inactive' }
        : gw
    ));
    const gateway = paymentGateways.find(gw => gw.id === gatewayId);
    toast.success(`${gateway?.name ?? 'Gateway'} ${gateway?.isActive ? 'deactivated' : 'activated'}`);
  };

  const handleBackupData = () => {
    toast.success('Database backup initiated', {
      description: 'Backup will be available for download shortly'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold" style={{ color: 'var(--foreground)' }}>Administration</h2>
        <p style={{ color: 'var(--muted-foreground)' }} className="mt-1">
          Manage hotel settings, users, and system configuration
        </p>
      </div>

      <Tabs defaultValue="hotel-settings" className="space-y-6">
        <TabsList 
          className="rounded-lg"
          style={{ backgroundColor: 'var(--muted)', border: '1px solid var(--border)' }}
        >
          <TabsTrigger value="hotel-settings" className="rounded-lg">Hotel Settings</TabsTrigger>
          <TabsTrigger value="users" className="rounded-lg">Users & Roles</TabsTrigger>
          <TabsTrigger value="room-types" className="rounded-lg">Room Types</TabsTrigger>
          <TabsTrigger value="taxes" className="rounded-lg">Taxes & Fees</TabsTrigger>
          <TabsTrigger value="integrations" className="rounded-lg">Integrations</TabsTrigger>
          <TabsTrigger value="payments" className="rounded-lg">Payment Gateways</TabsTrigger>
          <TabsTrigger value="notifications" className="rounded-lg">Notifications</TabsTrigger>
          <TabsTrigger value="security" className="rounded-lg">Security & Audit</TabsTrigger>
          <TabsTrigger value="backup" className="rounded-lg">Backup & Data</TabsTrigger>
        </TabsList>

        {/* Hotel Settings Tab */}
        <TabsContent value="hotel-settings" className="space-y-6">
          <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2" style={{ color: 'var(--foreground)' }}>
                <Building className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                <span>Property Information</span>
              </CardTitle>
              <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                Basic hotel details and operational settings
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label style={{ color: 'var(--foreground)' }}>Hotel Name *</Label>
                    <Input
                      value={hotelSettings.name}
                      onChange={(e) => setHotelSettings({...hotelSettings, name: e.target.value})}
                      className="mt-2 rounded-lg"
                      style={{ border: '1px solid var(--border)' }}
                    />
                  </div>
                  <div>
                    <Label style={{ color: 'var(--foreground)' }}>Total Rooms</Label>
                    <Input
                      type="number"
                      value={hotelSettings.totalRooms}
                      onChange={(e) => setHotelSettings({...hotelSettings, totalRooms: parseInt(e.target.value)})}
                      className="mt-2 rounded-lg"
                      style={{ border: '1px solid var(--border)' }}
                    />
                  </div>
                </div>

                <div>
                  <Label style={{ color: 'var(--foreground)' }}>Address *</Label>
                  <Input
                    value={hotelSettings.address}
                    onChange={(e) => setHotelSettings({...hotelSettings, address: e.target.value})}
                    className="mt-2 rounded-lg"
                    style={{ border: '1px solid var(--border)' }}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <Label style={{ color: 'var(--foreground)' }}>Phone *</Label>
                    <Input
                      value={hotelSettings.phone}
                      onChange={(e) => setHotelSettings({...hotelSettings, phone: e.target.value})}
                      className="mt-2 rounded-lg"
                      style={{ border: '1px solid var(--border)' }}
                    />
                  </div>
                  <div>
                    <Label style={{ color: 'var(--foreground)' }}>Email *</Label>
                    <Input
                      type="email"
                      value={hotelSettings.email}
                      onChange={(e) => setHotelSettings({...hotelSettings, email: e.target.value})}
                      className="mt-2 rounded-lg"
                      style={{ border: '1px solid var(--border)' }}
                    />
                  </div>
                  <div>
                    <Label style={{ color: 'var(--foreground)' }}>Website</Label>
                    <Input
                      value={hotelSettings.website}
                      onChange={(e) => setHotelSettings({...hotelSettings, website: e.target.value})}
                      className="mt-2 rounded-lg"
                      style={{ border: '1px solid var(--border)' }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div>
                    <Label style={{ color: 'var(--foreground)' }}>Check-In Time *</Label>
                    <Input
                      type="time"
                      value={hotelSettings.checkInTime}
                      onChange={(e) => setHotelSettings({...hotelSettings, checkInTime: e.target.value})}
                      className="mt-2 rounded-lg"
                      style={{ border: '1px solid var(--border)' }}
                    />
                  </div>
                  <div>
                    <Label style={{ color: 'var(--foreground)' }}>Check-Out Time *</Label>
                    <Input
                      type="time"
                      value={hotelSettings.checkOutTime}
                      onChange={(e) => setHotelSettings({...hotelSettings, checkOutTime: e.target.value})}
                      className="mt-2 rounded-lg"
                      style={{ border: '1px solid var(--border)' }}
                    />
                  </div>
                  <div>
                    <Label style={{ color: 'var(--foreground)' }}>Currency</Label>
                    <Select value={hotelSettings.currency} onValueChange={(value) => setHotelSettings({...hotelSettings, currency: value})}>
                      <SelectTrigger className="mt-2 rounded-lg" style={{ border: '1px solid var(--border)' }}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD - US Dollar</SelectItem>
                        <SelectItem value="EUR">EUR - Euro</SelectItem>
                        <SelectItem value="GBP">GBP - British Pound</SelectItem>
                        <SelectItem value="CAD">CAD - Canadian Dollar</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label style={{ color: 'var(--foreground)' }}>Timezone</Label>
                    <Select value={hotelSettings.timezone} onValueChange={(value) => setHotelSettings({...hotelSettings, timezone: value})}>
                      <SelectTrigger className="mt-2 rounded-lg" style={{ border: '1px solid var(--border)' }}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="America/New_York">Eastern Time</SelectItem>
                        <SelectItem value="America/Chicago">Central Time</SelectItem>
                        <SelectItem value="America/Denver">Mountain Time</SelectItem>
                        <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button
                    onClick={handleSaveHotelSettings}
                    className="rounded-lg"
                    style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Save Hotel Settings
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Users & Roles Tab */}
        <TabsContent value="users" className="space-y-6">
          <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2" style={{ color: 'var(--foreground)' }}>
                    <Users className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                    <span>User Management</span>
                  </CardTitle>
                  <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                    Manage staff accounts, roles, and permissions
                  </CardDescription>
                </div>
                <Button
                  onClick={handleAddUser}
                  className="rounded-lg"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add User
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden" style={{ borderColor: 'var(--border)' }}>
                <Table>
                  <TableHeader>
                    <TableRow style={{ backgroundColor: 'var(--muted)' }}>
                      <TableHead style={{ color: 'var(--foreground)' }}>Name</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Email</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Role</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Department</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Last Login</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Status</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.id} style={{ borderColor: 'var(--border)' }}>
                        <TableCell className="font-medium" style={{ color: 'var(--foreground)' }}>
                          {user.name}
                        </TableCell>
                        <TableCell style={{ color: 'var(--muted-foreground)' }}>{user.email}</TableCell>
                        <TableCell style={{ color: 'var(--muted-foreground)' }}>{user.role}</TableCell>
                        <TableCell style={{ color: 'var(--muted-foreground)' }}>{user.department}</TableCell>
                        <TableCell style={{ color: 'var(--muted-foreground)' }}>{user.lastLogin}</TableCell>
                        <TableCell>
                          <Badge style={{ 
                            backgroundColor: user.isActive ? 'var(--success)' : 'var(--error)',
                            color: 'white'
                          }}>
                            {user.isActive ? 'Active' : 'Inactive'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleEditUser(user)}
                              className="h-8 w-8 p-0"
                            >
                              <Edit className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDeleteUser(user.id)}
                              className="h-8 w-8 p-0"
                            >
                              <Trash2 className="h-4 w-4" style={{ color: 'var(--error)' }} />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Roles & Permissions Card */}
          <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2" style={{ color: 'var(--foreground)' }}>
                <Shield className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                <span>Roles & Permissions</span>
              </CardTitle>
              <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                Configure role-based access control
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { role: 'Hotel Manager', permissions: ['All Permissions'], color: 'var(--accent)' },
                  { role: 'Front Desk Agent', permissions: ['Reservations', 'Check-In/Out', 'Front Desk'], color: 'var(--primary)' },
                  { role: 'Housekeeping Manager', permissions: ['Housekeeping', 'Maintenance', 'Inventory'], color: 'var(--success)' },
                  { role: 'Accountant', permissions: ['Reports', 'Rates', 'Financial Data'], color: 'var(--warning)' }
                ].map((roleData, idx) => (
                  <div key={idx} className="p-4 rounded-lg border" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--muted)' }}>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold" style={{ color: 'var(--foreground)' }}>{roleData.role}</div>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {roleData.permissions.map((perm, i) => (
                            <Badge key={i} style={{ backgroundColor: roleData.color, color: 'white', fontSize: '11px' }}>
                              {perm}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        className="rounded-lg"
                        style={{ borderColor: 'var(--border)' }}
                      >
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Room Types Tab */}
        <TabsContent value="room-types" className="space-y-6">
          <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2" style={{ color: 'var(--foreground)' }}>
                    <Bed className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                    <span>Room Types & Amenities</span>
                  </CardTitle>
                  <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                    Configure room categories and amenities
                  </CardDescription>
                </div>
                <Button
                  onClick={handleAddRoomType}
                  className="rounded-lg"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Room Type
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {roomTypes.map((roomType) => (
                  <Card key={roomType.id} style={{ backgroundColor: 'var(--muted)', border: '1px solid var(--border)' }}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold" style={{ color: 'var(--foreground)' }}>{roomType.name}</h4>
                          <p className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>
                            {roomType.bedType} • Max {roomType.capacity} guests
                          </p>
                        </div>
                        <Badge style={{ 
                          backgroundColor: roomType.isActive ? 'var(--success)' : 'var(--error)',
                          color: 'white'
                        }}>
                          {roomType.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2 mb-3">
                        <div className="flex items-center justify-between text-sm">
                          <span style={{ color: 'var(--muted-foreground)' }}>Base Price:</span>
                          <span className="font-semibold" style={{ color: 'var(--accent)' }}>${roomType.basePrice}/night</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span style={{ color: 'var(--muted-foreground)' }}>Room Count:</span>
                          <span className="font-semibold" style={{ color: 'var(--foreground)' }}>{roomType.count} rooms</span>
                        </div>
                      </div>

                      <div className="mb-3">
                        <div className="text-xs font-medium mb-2" style={{ color: 'var(--muted-foreground)' }}>Amenities:</div>
                        <div className="flex flex-wrap gap-1">
                          {roomType.amenities.map((amenity, i) => (
                            <Badge key={i} variant="outline" style={{ fontSize: '10px' }}>
                              {amenity}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEditRoomType(roomType)}
                          className="flex-1 rounded-lg"
                          style={{ borderColor: 'var(--border)' }}
                        >
                          <Edit className="h-3 w-3 mr-1" />
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="px-3"
                        >
                          <Trash2 className="h-4 w-4" style={{ color: 'var(--error)' }} />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Taxes & Fees Tab */}
        <TabsContent value="taxes" className="space-y-6">
          <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2" style={{ color: 'var(--foreground)' }}>
                    <DollarSign className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                    <span>Tax Configuration</span>
                  </CardTitle>
                  <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                    Manage taxes and additional fees
                  </CardDescription>
                </div>
                <Button
                  onClick={handleAddTax}
                  className="rounded-lg"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Tax
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden" style={{ borderColor: 'var(--border)' }}>
                <Table>
                  <TableHeader>
                    <TableRow style={{ backgroundColor: 'var(--muted)' }}>
                      <TableHead style={{ color: 'var(--foreground)' }}>Tax Name</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Rate (%)</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Status</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {taxSettings.map((tax) => (
                      <TableRow key={tax.id} style={{ borderColor: 'var(--border)' }}>
                        <TableCell className="font-medium" style={{ color: 'var(--foreground)' }}>
                          {tax.name}
                        </TableCell>
                        <TableCell className="font-semibold" style={{ color: 'var(--accent)' }}>
                          {tax.rate}%
                        </TableCell>
                        <TableCell>
                          <Badge style={{ 
                            backgroundColor: tax.isActive ? 'var(--success)' : 'var(--error)',
                            color: 'white'
                          }}>
                            {tax.isActive ? 'Active' : 'Inactive'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button 
                              size="sm" 
                              variant="ghost" 
                              onClick={() => handleEditTax(tax)}
                              className="h-8 w-8 p-0"
                            >
                              <Edit className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="ghost" 
                              onClick={() => handleDeleteTax(tax.id)}
                              className="h-8 w-8 p-0"
                            >
                              <Trash2 className="h-4 w-4" style={{ color: 'var(--error)' }} />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Integrations Tab */}
        <TabsContent value="integrations" className="space-y-6">
          {/* Channel Manager Section */}
          <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2" style={{ color: 'var(--foreground)' }}>
                    <Activity className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                    <span>Channel Manager Integration</span>
                  </CardTitle>
                  <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                    Connect any 3rd party channel manager (SiteMinder, Cloudbeds, eZee, RateGain, etc.)
                  </CardDescription>
                </div>
                <Button
                  onClick={() => setAddChannelManagerDialogOpen(true)}
                  className="rounded-lg"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Integration
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {channelManagers.length === 0 ? (
                <div className="text-center py-12">
                  <Activity className="h-12 w-12 mx-auto mb-4" style={{ color: 'var(--muted-foreground)', opacity: 0.5 }} />
                  <h3 className="font-semibold mb-2" style={{ color: 'var(--foreground)' }}>No Channel Manager Connected</h3>
                  <p className="text-sm mb-4" style={{ color: 'var(--muted-foreground)' }}>
                    Connect your channel manager to sync rates and inventory across all OTA platforms
                  </p>
                  <Button
                    onClick={() => setAddChannelManagerDialogOpen(true)}
                    className="rounded-lg"
                    style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Channel Manager
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {channelManagers.map((cm) => (
                  <Card key={cm.id} style={{ backgroundColor: 'var(--muted)', border: '2px solid ' + (cm.isActive ? 'var(--accent)' : 'var(--border)') }}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 rounded-lg" style={{ backgroundColor: cm.isActive ? 'var(--accent-light)' : 'var(--muted)' }}>
                            <Activity className="h-5 w-5" style={{ color: cm.isActive ? 'var(--accent)' : 'var(--muted-foreground)' }} />
                          </div>
                          <div>
                            <h4 className="font-semibold" style={{ color: 'var(--foreground)' }}>{cm.provider || cm.name}</h4>
                            <p className="text-xs mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
                              {cm.description}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge style={{ 
                            backgroundColor: cm.status === 'Connected' ? 'var(--success)' : 'var(--error)',
                            color: 'white',
                            fontSize: '10px'
                          }}>
                            {cm.status}
                          </Badge>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDeleteChannelManager(cm.id)}
                            className="h-6 w-6 p-0"
                          >
                            <Trash2 className="h-4 w-4" style={{ color: 'var(--error)' }} />
                          </Button>
                        </div>
                      </div>

                      <div className="space-y-2 mb-3 text-sm">
                        <div className="flex items-center justify-between">
                          <span style={{ color: 'var(--muted-foreground)' }}>Provider:</span>
                          <span className="font-medium" style={{ color: 'var(--foreground)' }}>{cm.provider}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span style={{ color: 'var(--muted-foreground)' }}>Connected OTAs:</span>
                          <span className="font-semibold" style={{ color: 'var(--accent)' }}>{cm.connectedOTAs}</span>
                        </div>
                        {cm.lastSync && (
                          <div className="flex items-center justify-between">
                            <span style={{ color: 'var(--muted-foreground)' }}>Last Sync:</span>
                            <span style={{ color: 'var(--foreground)' }}>{cm.lastSync}</span>
                          </div>
                        )}
                        <div className="flex items-center justify-between">
                          <span style={{ color: 'var(--muted-foreground)' }}>API Key:</span>
                          <span className="font-mono text-xs" style={{ color: 'var(--muted-foreground)' }}>{cm.apiKey}</span>
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleSyncOTA(cm.provider || cm.name)}
                          className="flex-1 rounded-lg"
                          style={{ borderColor: 'var(--border)' }}
                        >
                          <RefreshCw className="h-3 w-3 mr-1" />
                          Sync
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1 rounded-lg"
                          style={{ borderColor: 'var(--border)' }}
                        >
                          <Settings className="h-3 w-3 mr-1" />
                          Settings
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

              {channelManagers.length > 0 && channelManagers.some(cm => cm.isActive) && (
                <div className="mt-6 p-4 rounded-lg" style={{ backgroundColor: 'var(--accent-light)', border: '1px solid var(--accent)' }}>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 mt-0.5" style={{ color: 'var(--accent)' }} />
                    <div className="flex-1">
                      <h4 className="font-semibold" style={{ color: 'var(--foreground)' }}>Channel Manager Active</h4>
                      <p className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>
                        You're using {channelManagers.find(cm => cm.isActive)?.provider} to manage {channelManagers.find(cm => cm.isActive)?.connectedOTAs} OTA connections. 
                        All rates and inventory are automatically synchronized.
                      </p>
                      <div className="flex items-center space-x-4 mt-3 text-sm">
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4" style={{ color: 'var(--success)' }} />
                          <span style={{ color: 'var(--foreground)' }}>Auto-sync enabled</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4" style={{ color: 'var(--success)' }} />
                          <span style={{ color: 'var(--foreground)' }}>Rate parity monitoring</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span style={{ color: 'var(--muted-foreground)' }}>Last sync:</span>
                          <span style={{ color: 'var(--foreground)' }}>{channelManagers.find(cm => cm.isActive)?.lastSync}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* OTA Channels Section */}
          <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2" style={{ color: 'var(--foreground)' }}>
                    <Globe className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                    <span>OTA Channel Overview</span>
                  </CardTitle>
                  <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                    View and manage individual OTA connections
                  </CardDescription>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-lg"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add OTA
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden" style={{ borderColor: 'var(--border)' }}>
                <Table>
                  <TableHeader>
                    <TableRow style={{ backgroundColor: 'var(--muted)' }}>
                      <TableHead style={{ color: 'var(--foreground)' }}>OTA Name</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Commission</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Managed By</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Status</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Last Sync</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {otaChannels.map((ota) => (
                      <TableRow key={ota.id} style={{ borderColor: 'var(--border)' }}>
                        <TableCell className="font-medium" style={{ color: 'var(--foreground)' }}>
                          <div className="flex items-center space-x-2">
                            <Globe className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                            <span>{ota.name}</span>
                          </div>
                        </TableCell>
                        <TableCell style={{ color: 'var(--accent)' }}>
                          {ota.commission}%
                        </TableCell>
                        <TableCell>
                          {ota.managedBy ? (
                            <Badge variant="outline" style={{ fontSize: '11px' }}>
                              {ota.managedBy}
                            </Badge>
                          ) : (
                            <span style={{ color: 'var(--muted-foreground)' }}>Direct</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge style={{ 
                            backgroundColor: ota.status === 'Connected' ? 'var(--success)' : 'var(--error)',
                            color: 'white',
                            fontSize: '10px'
                          }}>
                            {ota.status}
                          </Badge>
                        </TableCell>
                        <TableCell style={{ color: 'var(--muted-foreground)' }}>
                          {ota.lastSync || 'Never'}
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleSyncOTA(ota.name)}
                              className="h-8"
                              disabled={!!ota.managedBy}
                            >
                              <RefreshCw className="h-4 w-4" style={{ color: ota.managedBy ? 'var(--muted-foreground)' : 'var(--primary)' }} />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-8"
                            >
                              <Settings className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {channelManagers.some(cm => cm.isActive) && (
                <div className="mt-4 p-3 rounded-lg" style={{ backgroundColor: 'var(--muted)', border: '1px solid var(--border)' }}>
                  <div className="flex items-start space-x-2">
                    <AlertCircle className="h-4 w-4 mt-0.5" style={{ color: 'var(--warning)' }} />
                    <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                      <strong style={{ color: 'var(--foreground)' }}>Note:</strong> OTAs managed through {channelManagers.find(cm => cm.isActive)?.provider} are automatically synced. 
                      Manual sync is disabled for channel manager connections. To modify these connections, please use your {channelManagers.find(cm => cm.isActive)?.provider} dashboard.
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Revenue Management System Section */}
          <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2" style={{ color: 'var(--foreground)' }}>
                    <TrendingUp className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                    <span>Revenue Management System (RMS)</span>
                  </CardTitle>
                  <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                    Connect any 3rd party RMS (Duetto, IDeaS, Atomize, Revinate, etc.)
                  </CardDescription>
                </div>
                <Button
                  onClick={() => setAddRMSDialogOpen(true)}
                  className="rounded-lg"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Integration
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {rmsProviders.length === 0 ? (
                <div className="text-center py-12">
                  <TrendingUp className="h-12 w-12 mx-auto mb-4" style={{ color: 'var(--muted-foreground)', opacity: 0.5 }} />
                  <h3 className="font-semibold mb-2" style={{ color: 'var(--foreground)' }}>No RMS Connected</h3>
                  <p className="text-sm mb-4" style={{ color: 'var(--muted-foreground)' }}>
                    Connect your Revenue Management System for AI-powered pricing and demand forecasting
                  </p>
                  <Button
                    onClick={() => setAddRMSDialogOpen(true)}
                    className="rounded-lg"
                    style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add RMS Provider
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {rmsProviders.map((rms) => (
                  <Card key={rms.id} style={{ backgroundColor: 'var(--muted)', border: '2px solid ' + (rms.isActive ? 'var(--accent)' : 'var(--border)') }}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 rounded-lg" style={{ backgroundColor: rms.isActive ? 'var(--accent-light)' : 'var(--muted)' }}>
                            <TrendingUp className="h-5 w-5" style={{ color: rms.isActive ? 'var(--accent)' : 'var(--muted-foreground)' }} />
                          </div>
                          <div>
                            <h4 className="font-semibold" style={{ color: 'var(--foreground)' }}>{rms.provider || rms.name}</h4>
                            <p className="text-xs mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
                              {rms.description}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge style={{ 
                            backgroundColor: rms.status === 'Connected' ? 'var(--success)' : 'var(--error)',
                            color: 'white',
                            fontSize: '10px'
                          }}>
                            {rms.status}
                          </Badge>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDeleteRMS(rms.id)}
                            className="h-6 w-6 p-0"
                          >
                            <Trash2 className="h-4 w-4" style={{ color: 'var(--error)' }} />
                          </Button>
                        </div>
                      </div>

                      <div className="space-y-2 mb-3 text-sm">
                        <div className="flex items-center justify-between">
                          <span style={{ color: 'var(--muted-foreground)' }}>Provider:</span>
                          <span className="font-medium" style={{ color: 'var(--foreground)' }}>{rms.provider}</span>
                        </div>
                        {rms.recommendations !== undefined && (
                          <div className="flex items-center justify-between">
                            <span style={{ color: 'var(--muted-foreground)' }}>Recommendations:</span>
                            <span className="font-semibold" style={{ color: 'var(--accent)' }}>{rms.recommendations}</span>
                          </div>
                        )}
                        {rms.revenueImpact && (
                          <div className="flex items-center justify-between">
                            <span style={{ color: 'var(--muted-foreground)' }}>Revenue Impact:</span>
                            <span className="font-semibold" style={{ color: 'var(--success)' }}>{rms.revenueImpact}</span>
                          </div>
                        )}
                        {rms.lastSync && (
                          <div className="flex items-center justify-between">
                            <span style={{ color: 'var(--muted-foreground)' }}>Last Sync:</span>
                            <span style={{ color: 'var(--foreground)' }}>{rms.lastSync}</span>
                          </div>
                        )}
                        <div className="flex items-center justify-between">
                          <span style={{ color: 'var(--muted-foreground)' }}>API Key:</span>
                          <span className="font-mono text-xs" style={{ color: 'var(--muted-foreground)' }}>{rms.apiKey}</span>
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => toast.success(`Syncing with ${rms.provider || rms.name}...`)}
                          className="flex-1 rounded-lg"
                          style={{ borderColor: 'var(--border)' }}
                        >
                          <RefreshCw className="h-3 w-3 mr-1" />
                          Sync
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleOpenRMSSettings(rms)}
                          className="flex-1 rounded-lg"
                          style={{ borderColor: 'var(--border)' }}
                        >
                          <Settings className="h-3 w-3 mr-1" />
                          Settings
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

              {/* Active RMS Info Banner */}
              {((): React.ReactNode => {
                const activeRms = rmsProviders.find(r => r.isActive);
                if (!activeRms) return null;
                return (
                <div className="mt-6 p-4 rounded-lg" style={{ backgroundColor: 'var(--success-light)', border: '1px solid var(--success)' }}>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 mt-0.5" style={{ color: 'var(--success)' }} />
                    <div className="flex-1">
                      <h4 className="font-semibold" style={{ color: 'var(--foreground)' }}>RMS Active - {activeRms.name}</h4>
                      <p className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>
                        AI-powered revenue optimization is active. {activeRms.recommendations} pricing recommendations are pending review.
                        Revenue impact: <strong style={{ color: 'var(--success)' }}>{activeRms.revenueImpact}</strong> since activation.
                      </p>
                      <div className="flex items-center space-x-4 mt-3 text-sm">
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4" style={{ color: 'var(--success)' }} />
                          <span style={{ color: 'var(--foreground)' }}>Dynamic pricing enabled</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4" style={{ color: 'var(--success)' }} />
                          <span style={{ color: 'var(--foreground)' }}>Demand forecasting active</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4" style={{ color: 'var(--success)' }} />
                          <span style={{ color: 'var(--foreground)' }}>Competitor monitoring</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                );
              })()}

              {/* RMS Pricing Recommendations */}
              {rmsRecommendations.length > 0 && (
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold" style={{ color: 'var(--foreground)' }}>
                      Pricing Recommendations from Duetto
                    </h4>
                    <Badge style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}>
                      {rmsRecommendations.length} Pending
                    </Badge>
                  </div>
                  
                  <div className="space-y-3">
                    {rmsRecommendations.map((rec) => {
                      const priceChange = rec.suggestedRate - rec.currentRate;
                      const percentChange = ((priceChange / rec.currentRate) * 100).toFixed(1);
                      const isIncrease = priceChange > 0;

                      return (
                        <div key={rec.id} className="p-4 rounded-lg border" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--muted)' }}>
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-2">
                                <h5 className="font-semibold" style={{ color: 'var(--foreground)' }}>{rec.roomType}</h5>
                                <Badge variant="outline" style={{ fontSize: '10px' }}>
                                  {rec.date}
                                </Badge>
                              </div>
                              <p className="text-sm mb-2" style={{ color: 'var(--muted-foreground)' }}>
                                <strong>Reason:</strong> {rec.reason}
                              </p>
                              <div className="grid grid-cols-3 gap-4 text-sm">
                                <div>
                                  <span style={{ color: 'var(--muted-foreground)' }}>Current Rate:</span>
                                  <div className="font-semibold" style={{ color: 'var(--foreground)' }}>${rec.currentRate}</div>
                                </div>
                                <div>
                                  <span style={{ color: 'var(--muted-foreground)' }}>Suggested Rate:</span>
                                  <div className="font-semibold" style={{ color: 'var(--accent)' }}>${rec.suggestedRate}</div>
                                </div>
                                <div>
                                  <span style={{ color: 'var(--muted-foreground)' }}>Change:</span>
                                  <div className="flex items-center space-x-2">
                                    <Badge style={{ 
                                      backgroundColor: isIncrease ? 'var(--success)' : 'var(--warning)',
                                      color: 'white',
                                      fontSize: '11px'
                                    }}>
                                      {isIncrease ? '+' : ''}{percentChange}%
                                    </Badge>
                                  </div>
                                </div>
                              </div>
                              <div className="mt-2 flex items-center space-x-4 text-sm">
                                <div className="flex items-center space-x-2">
                                  <Activity className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                                  <span style={{ color: 'var(--muted-foreground)' }}>
                                    Confidence: <strong style={{ color: 'var(--foreground)' }}>{rec.confidence}%</strong>
                                  </span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <DollarSign className="h-4 w-4" style={{ color: 'var(--success)' }} />
                                  <span style={{ color: 'var(--muted-foreground)' }}>
                                    Impact: <strong style={{ color: 'var(--success)' }}>{rec.expectedRevenue}</strong>
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="flex space-x-2 mt-3">
                            <Button
                              size="sm"
                              onClick={() => handleAcceptRMSRecommendation(rec)}
                              className="flex-1 rounded-lg"
                              style={{ backgroundColor: 'var(--success)', color: 'white' }}
                            >
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Accept & Apply
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleRejectRMSRecommendation(rec)}
                              className="flex-1 rounded-lg"
                              style={{ borderColor: 'var(--border)' }}
                            >
                              Dismiss
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payment Gateways Tab */}
        <TabsContent value="payments" className="space-y-6">
          <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2" style={{ color: 'var(--foreground)' }}>
                    <CreditCard className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                    <span>Payment Gateway Configuration</span>
                  </CardTitle>
                  <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                    Configure payment processors and methods
                  </CardDescription>
                </div>
                <Button
                  onClick={() => setAddGatewayDialogOpen(true)}
                  className="rounded-lg"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Gateway
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {paymentGateways.map((gateway) => (
                  <div key={gateway.id} className="p-4 rounded-lg border" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--muted)' }}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="p-2 rounded-lg" style={{ backgroundColor: 'var(--accent-light)' }}>
                          <CreditCard className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                        </div>
                        <div>
                          <div className="font-semibold" style={{ color: 'var(--foreground)' }}>{gateway.name}</div>
                          <div className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>
                            {gateway.type} • Fees: {gateway.fees}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge style={{ 
                          backgroundColor: gateway.status === 'Active' ? 'var(--success)' : 'var(--error)',
                          color: 'white'
                        }}>
                          {gateway.status}
                        </Badge>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => handleConfigureGateway(gateway)}
                          className="rounded-lg" 
                          style={{ borderColor: 'var(--border)' }}
                        >
                          <Settings className="h-4 w-4 mr-2" />
                          Configure
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2" style={{ color: 'var(--foreground)' }}>
                <Bell className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                <span>Email & Notification Settings</span>
              </CardTitle>
              <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                Configure automated notifications and email templates
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {[
                  { id: 1, title: 'Booking Confirmation', description: 'Sent when a new reservation is made', enabled: true },
                  { id: 2, title: 'Check-In Reminder', description: 'Sent 24 hours before check-in', enabled: true },
                  { id: 3, title: 'Payment Receipt', description: 'Sent after successful payment', enabled: true },
                  { id: 4, title: 'Cancellation Confirmation', description: 'Sent when booking is cancelled', enabled: true },
                  { id: 5, title: 'Feedback Request', description: 'Sent 24 hours after check-out', enabled: false }
                ].map((notification) => (
                  <div key={notification.id} className="flex items-center justify-between p-4 rounded-lg" style={{ backgroundColor: 'var(--muted)', border: '1px solid var(--border)' }}>
                    <div className="flex-1">
                      <div className="font-medium" style={{ color: 'var(--foreground)' }}>{notification.title}</div>
                      <div className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>{notification.description}</div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Switch checked={notification.enabled} />
                      <Button size="sm" variant="ghost">
                        <Edit className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security & Audit Tab */}
        <TabsContent value="security" className="space-y-6">
          <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2" style={{ color: 'var(--foreground)' }}>
                <Lock className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                <span>Security Settings</span>
              </CardTitle>
              <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                Configure security policies and access controls
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg" style={{ backgroundColor: 'var(--muted)' }}>
                  <div>
                    <div className="font-medium" style={{ color: 'var(--foreground)' }}>Two-Factor Authentication</div>
                    <div className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>Require 2FA for all users</div>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg" style={{ backgroundColor: 'var(--muted)' }}>
                  <div>
                    <div className="font-medium" style={{ color: 'var(--foreground)' }}>Session Timeout</div>
                    <div className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>Auto logout after inactivity</div>
                  </div>
                  <Select defaultValue="30">
                    <SelectTrigger className="w-32 rounded-lg">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 minutes</SelectItem>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="60">60 minutes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg" style={{ backgroundColor: 'var(--muted)' }}>
                  <div>
                    <div className="font-medium" style={{ color: 'var(--foreground)' }}>Password Policy</div>
                    <div className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>Minimum 8 characters, mixed case, numbers</div>
                  </div>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={handleOpenSecurityConfig}
                    className="rounded-lg"
                  >
                    Configure
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Audit Logs */}
          <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2" style={{ color: 'var(--foreground)' }}>
                <Activity className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                <span>System Audit Logs</span>
              </CardTitle>
              <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                Track user activities and system changes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden" style={{ borderColor: 'var(--border)' }}>
                <Table>
                  <TableHeader>
                    <TableRow style={{ backgroundColor: 'var(--muted)' }}>
                      <TableHead style={{ color: 'var(--foreground)' }}>Timestamp</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>User</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Action</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Module</TableHead>
                      <TableHead style={{ color: 'var(--foreground)' }}>Details</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {auditLogs.map((log) => (
                      <TableRow key={log.id} style={{ borderColor: 'var(--border)' }}>
                        <TableCell style={{ color: 'var(--muted-foreground)' }}>{log.timestamp}</TableCell>
                        <TableCell className="font-medium" style={{ color: 'var(--foreground)' }}>{log.user}</TableCell>
                        <TableCell>
                          <Badge variant="outline" style={{ fontSize: '11px' }}>
                            {log.action}
                          </Badge>
                        </TableCell>
                        <TableCell style={{ color: 'var(--muted-foreground)' }}>{log.module}</TableCell>
                        <TableCell className="text-sm" style={{ color: 'var(--muted-foreground)' }}>{log.details}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Backup & Data Tab */}
        <TabsContent value="backup" className="space-y-6">
          <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2" style={{ color: 'var(--foreground)' }}>
                <Database className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                <span>Database Backup & Recovery</span>
              </CardTitle>
              <CardDescription style={{ color: 'var(--muted-foreground)' }}>
                Manage data backups and system recovery
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card style={{ backgroundColor: 'var(--muted)', border: '1px solid var(--border)' }}>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="p-2 rounded-lg" style={{ backgroundColor: 'var(--accent-light)' }}>
                          <Download className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                        </div>
                        <div>
                          <h4 className="font-semibold" style={{ color: 'var(--foreground)' }}>Manual Backup</h4>
                          <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Create instant backup</p>
                        </div>
                      </div>
                      <Button
                        onClick={handleBackupData}
                        className="w-full rounded-lg"
                        style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Backup Now
                      </Button>
                    </CardContent>
                  </Card>

                  <Card style={{ backgroundColor: 'var(--muted)', border: '1px solid var(--border)' }}>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="p-2 rounded-lg" style={{ backgroundColor: 'var(--success-light)' }}>
                          <Upload className="h-5 w-5" style={{ color: 'var(--success)' }} />
                        </div>
                        <div>
                          <h4 className="font-semibold" style={{ color: 'var(--foreground)' }}>Restore Data</h4>
                          <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Upload backup file</p>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        className="w-full rounded-lg"
                        style={{ borderColor: 'var(--border)' }}
                      >
                        <Upload className="h-4 w-4 mr-2" />
                        Restore Backup
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                <div>
                  <h4 className="font-semibold mb-3" style={{ color: 'var(--foreground)' }}>Automatic Backup Schedule</h4>
                  <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--muted)', border: '1px solid var(--border)' }}>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="font-medium" style={{ color: 'var(--foreground)' }}>Daily Automatic Backup</div>
                        <div className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>Scheduled at 2:00 AM daily</div>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                      Last backup: January 10, 2025 at 2:00 AM (287 MB)
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3" style={{ color: 'var(--foreground)' }}>Recent Backups</h4>
                  <div className="border rounded-lg overflow-hidden" style={{ borderColor: 'var(--border)' }}>
                    <Table>
                      <TableHeader>
                        <TableRow style={{ backgroundColor: 'var(--muted)' }}>
                          <TableHead style={{ color: 'var(--foreground)' }}>Date</TableHead>
                          <TableHead style={{ color: 'var(--foreground)' }}>Size</TableHead>
                          <TableHead style={{ color: 'var(--foreground)' }}>Type</TableHead>
                          <TableHead style={{ color: 'var(--foreground)' }}>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {[
                          { date: '2025-01-10 02:00 AM', size: '287 MB', type: 'Automatic' },
                          { date: '2025-01-09 02:00 AM', size: '285 MB', type: 'Automatic' },
                          { date: '2025-01-08 03:15 PM', size: '283 MB', type: 'Manual' }
                        ].map((backup, idx) => (
                          <TableRow key={idx} style={{ borderColor: 'var(--border)' }}>
                            <TableCell style={{ color: 'var(--foreground)' }}>{backup.date}</TableCell>
                            <TableCell style={{ color: 'var(--muted-foreground)' }}>{backup.size}</TableCell>
                            <TableCell>
                              <Badge variant="outline" style={{ fontSize: '11px' }}>
                                {backup.type}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex space-x-2">
                                <Button size="sm" variant="ghost" className="h-8">
                                  <Download className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                                </Button>
                                <Button size="sm" variant="ghost" className="h-8">
                                  <Upload className="h-4 w-4" style={{ color: 'var(--success)' }} />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Add Channel Manager Dialog */}
      <Dialog open={addChannelManagerDialogOpen} onOpenChange={setAddChannelManagerDialogOpen}>
        <DialogContent className="max-w-2xl rounded-xl" style={{ backgroundColor: 'var(--card)' }}>
          <DialogHeader>
            <DialogTitle style={{ color: 'var(--foreground)' }}>Add Channel Manager Integration</DialogTitle>
            <DialogDescription style={{ color: 'var(--muted-foreground)' }}>
              Connect any 3rd party channel manager by providing API credentials
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label style={{ color: 'var(--foreground)' }}>Integration Name *</Label>
                <Input
                  value={newChannelManager.name}
                  onChange={(e) => setNewChannelManager({...newChannelManager, name: e.target.value})}
                  placeholder="My Channel Manager"
                  className="mt-2 rounded-lg"
                  style={{ border: '1px solid var(--border)' }}
                />
              </div>
              <div>
                <Label style={{ color: 'var(--foreground)' }}>Provider Name *</Label>
                <Input
                  value={newChannelManager.provider}
                  onChange={(e) => setNewChannelManager({...newChannelManager, provider: e.target.value})}
                  placeholder="e.g., SiteMinder, Cloudbeds, eZee, etc."
                  className="mt-2 rounded-lg"
                  style={{ border: '1px solid var(--border)' }}
                />
              </div>
            </div>

            <div>
              <Label style={{ color: 'var(--foreground)' }}>Description</Label>
              <Input
                value={newChannelManager.description}
                onChange={(e) => setNewChannelManager({...newChannelManager, description: e.target.value})}
                placeholder="Brief description of this integration"
                className="mt-2 rounded-lg"
                style={{ border: '1px solid var(--border)' }}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label style={{ color: 'var(--foreground)' }}>API Key *</Label>
                <Input
                  type="password"
                  value={newChannelManager.apiKey}
                  onChange={(e) => setNewChannelManager({...newChannelManager, apiKey: e.target.value})}
                  placeholder="Enter API key"
                  className="mt-2 rounded-lg"
                  style={{ border: '1px solid var(--border)' }}
                />
              </div>
              <div>
                <Label style={{ color: 'var(--foreground)' }}>API Secret</Label>
                <Input
                  type="password"
                  value={newChannelManager.apiSecret}
                  onChange={(e) => setNewChannelManager({...newChannelManager, apiSecret: e.target.value})}
                  placeholder="Enter API secret (if required)"
                  className="mt-2 rounded-lg"
                  style={{ border: '1px solid var(--border)' }}
                />
              </div>
            </div>

            <div>
              <Label style={{ color: 'var(--foreground)' }}>Base URL</Label>
              <Input
                value={newChannelManager.baseUrl}
                onChange={(e) => setNewChannelManager({...newChannelManager, baseUrl: e.target.value})}
                placeholder="https://api.provider.com"
                className="mt-2 rounded-lg"
                style={{ border: '1px solid var(--border)' }}
              />
            </div>

            <div>
              <Label style={{ color: 'var(--foreground)' }}>Webhook URL</Label>
              <Input
                value={newChannelManager.webhookUrl}
                onChange={(e) => setNewChannelManager({...newChannelManager, webhookUrl: e.target.value})}
                placeholder="https://api.provider.com/webhook"
                className="mt-2 rounded-lg"
                style={{ border: '1px solid var(--border)' }}
              />
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setAddChannelManagerDialogOpen(false)}
                className="rounded-lg"
                style={{ borderColor: 'var(--border)' }}
              >
                Cancel
              </Button>
              <Button
                onClick={handleAddChannelManager}
                className="rounded-lg"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Connect Channel Manager
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add RMS Dialog */}
      <Dialog open={addRMSDialogOpen} onOpenChange={setAddRMSDialogOpen}>
        <DialogContent className="max-w-2xl rounded-xl" style={{ backgroundColor: 'var(--card)' }}>
          <DialogHeader>
            <DialogTitle style={{ color: 'var(--foreground)' }}>Add RMS Integration</DialogTitle>
            <DialogDescription style={{ color: 'var(--muted-foreground)' }}>
              Connect any 3rd party Revenue Management System by providing API credentials
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label style={{ color: 'var(--foreground)' }}>Integration Name *</Label>
                <Input
                  value={newRMS.name}
                  onChange={(e) => setNewRMS({...newRMS, name: e.target.value})}
                  placeholder="My RMS Provider"
                  className="mt-2 rounded-lg"
                  style={{ border: '1px solid var(--border)' }}
                />
              </div>
              <div>
                <Label style={{ color: 'var(--foreground)' }}>Provider Name *</Label>
                <Input
                  value={newRMS.provider}
                  onChange={(e) => setNewRMS({...newRMS, provider: e.target.value})}
                  placeholder="e.g., Duetto, IDeaS, Atomize, etc."
                  className="mt-2 rounded-lg"
                  style={{ border: '1px solid var(--border)' }}
                />
              </div>
            </div>

            <div>
              <Label style={{ color: 'var(--foreground)' }}>Description</Label>
              <Input
                value={newRMS.description}
                onChange={(e) => setNewRMS({...newRMS, description: e.target.value})}
                placeholder="Brief description of this integration"
                className="mt-2 rounded-lg"
                style={{ border: '1px solid var(--border)' }}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label style={{ color: 'var(--foreground)' }}>API Key *</Label>
                <Input
                  type="password"
                  value={newRMS.apiKey}
                  onChange={(e) => setNewRMS({...newRMS, apiKey: e.target.value})}
                  placeholder="Enter API key"
                  className="mt-2 rounded-lg"
                  style={{ border: '1px solid var(--border)' }}
                />
              </div>
              <div>
                <Label style={{ color: 'var(--foreground)' }}>API Secret</Label>
                <Input
                  type="password"
                  value={newRMS.apiSecret}
                  onChange={(e) => setNewRMS({...newRMS, apiSecret: e.target.value})}
                  placeholder="Enter API secret (if required)"
                  className="mt-2 rounded-lg"
                  style={{ border: '1px solid var(--border)' }}
                />
              </div>
            </div>

            <div>
              <Label style={{ color: 'var(--foreground)' }}>Base URL</Label>
              <Input
                value={newRMS.baseUrl}
                onChange={(e) => setNewRMS({...newRMS, baseUrl: e.target.value})}
                placeholder="https://api.rmsprovider.com"
                className="mt-2 rounded-lg"
                style={{ border: '1px solid var(--border)' }}
              />
            </div>

            <div>
              <Label style={{ color: 'var(--foreground)' }}>Webhook URL</Label>
              <Input
                value={newRMS.webhookUrl}
                onChange={(e) => setNewRMS({...newRMS, webhookUrl: e.target.value})}
                placeholder="https://api.rmsprovider.com/webhook"
                className="mt-2 rounded-lg"
                style={{ border: '1px solid var(--border)' }}
              />
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setAddRMSDialogOpen(false)}
                className="rounded-lg"
                style={{ borderColor: 'var(--border)' }}
              >
                Cancel
              </Button>
              <Button
                onClick={handleAddRMS}
                className="rounded-lg"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Connect RMS
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Channel Manager Settings Dialog */}
      <Dialog open={channelManagerSettingsOpen} onOpenChange={setChannelManagerSettingsOpen}>
        <DialogContent className="max-w-2xl rounded-xl" style={{ backgroundColor: 'var(--card)' }}>
          <DialogHeader>
            <DialogTitle style={{ color: 'var(--foreground)' }}>
              {selectedChannelManager?.provider} Settings
            </DialogTitle>
            <DialogDescription style={{ color: 'var(--muted-foreground)' }}>
              Configure your channel manager integration settings
            </DialogDescription>
          </DialogHeader>
          
          {selectedChannelManager && (
            <div className="space-y-4">
              <div>
                <Label style={{ color: 'var(--foreground)' }}>Integration Name</Label>
                <Input
                  value={selectedChannelManager.name}
                  readOnly
                  className="mt-2 rounded-lg"
                  style={{ border: '1px solid var(--border)', backgroundColor: 'var(--muted)' }}
                />
              </div>

              <div>
                <Label style={{ color: 'var(--foreground)' }}>Provider</Label>
                <Input
                  value={selectedChannelManager.provider}
                  readOnly
                  className="mt-2 rounded-lg"
                  style={{ border: '1px solid var(--border)', backgroundColor: 'var(--muted)' }}
                />
              </div>

              <div>
                <Label style={{ color: 'var(--foreground)' }}>API Key</Label>
                <Input
                  value={selectedChannelManager.apiKey}
                  readOnly
                  className="mt-2 rounded-lg font-mono"
                  style={{ border: '1px solid var(--border)', backgroundColor: 'var(--muted)' }}
                />
              </div>

              <div>
                <Label style={{ color: 'var(--foreground)' }}>Webhook URL</Label>
                <Input
                  value={selectedChannelManager.webhookUrl || 'Not configured'}
                  readOnly
                  className="mt-2 rounded-lg"
                  style={{ border: '1px solid var(--border)', backgroundColor: 'var(--muted)' }}
                />
              </div>

              <div>
                <Label style={{ color: 'var(--foreground)' }}>Connected OTAs</Label>
                <Input
                  value={`${selectedChannelManager.connectedOTAs} channels`}
                  readOnly
                  className="mt-2 rounded-lg"
                  style={{ border: '1px solid var(--border)', backgroundColor: 'var(--muted)' }}
                />
              </div>

              <div>
                <Label style={{ color: 'var(--foreground)' }}>Last Sync</Label>
                <Input
                  value={selectedChannelManager.lastSync}
                  readOnly
                  className="mt-2 rounded-lg"
                  style={{ border: '1px solid var(--border)', backgroundColor: 'var(--muted)' }}
                />
              </div>

              <div className="pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
                <h4 className="font-semibold mb-3" style={{ color: 'var(--foreground)' }}>Actions</h4>
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    className="w-full rounded-lg justify-start"
                    onClick={() => {
                      toast.success('Testing connection...');
                      setTimeout(() => toast.success('Connection successful!'), 1500);
                    }}
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Test Connection
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full rounded-lg justify-start"
                    onClick={() => {
                      toast.success('Forcing sync...');
                      setTimeout(() => toast.success('Sync completed!'), 2000);
                    }}
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Force Sync All OTAs
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full rounded-lg justify-start"
                    onClick={() => toast.info('View logs functionality')}
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    View Sync Logs
                  </Button>
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setChannelManagerSettingsOpen(false)}
                  className="rounded-lg"
                  style={{ borderColor: 'var(--border)' }}
                >
                  Close
                </Button>
                <Button
                  onClick={handleSaveChannelManagerSettings}
                  className="rounded-lg"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* RMS Settings Dialog */}
      <Dialog open={rmsSettingsOpen} onOpenChange={setRmsSettingsOpen}>
        <DialogContent className="max-w-2xl rounded-xl" style={{ backgroundColor: 'var(--card)' }}>
          <DialogHeader>
            <DialogTitle style={{ color: 'var(--foreground)' }}>
              {selectedRMS?.provider} Settings
            </DialogTitle>
            <DialogDescription style={{ color: 'var(--muted-foreground)' }}>
              Configure your Revenue Management System integration settings
            </DialogDescription>
          </DialogHeader>
          
          {selectedRMS && (
            <div className="space-y-4">
              <div>
                <Label style={{ color: 'var(--foreground)' }}>Integration Name</Label>
                <Input
                  value={selectedRMS.name}
                  readOnly
                  className="mt-2 rounded-lg"
                  style={{ border: '1px solid var(--border)', backgroundColor: 'var(--muted)' }}
                />
              </div>

              <div>
                <Label style={{ color: 'var(--foreground)' }}>Provider</Label>
                <Input
                  value={selectedRMS.provider}
                  readOnly
                  className="mt-2 rounded-lg"
                  style={{ border: '1px solid var(--border)', backgroundColor: 'var(--muted)' }}
                />
              </div>

              <div>
                <Label style={{ color: 'var(--foreground)' }}>API Key</Label>
                <Input
                  value={selectedRMS.apiKey}
                  readOnly
                  className="mt-2 rounded-lg font-mono"
                  style={{ border: '1px solid var(--border)', backgroundColor: 'var(--muted)' }}
                />
              </div>

              <div>
                <Label style={{ color: 'var(--foreground)' }}>Webhook URL</Label>
                <Input
                  value={selectedRMS.webhookUrl || 'Not configured'}
                  readOnly
                  className="mt-2 rounded-lg"
                  style={{ border: '1px solid var(--border)', backgroundColor: 'var(--muted)' }}
                />
              </div>

              {selectedRMS.recommendations !== undefined && (
                <div>
                  <Label style={{ color: 'var(--foreground)' }}>Active Recommendations</Label>
                  <Input
                    value={`${selectedRMS.recommendations} pending`}
                    readOnly
                    className="mt-2 rounded-lg"
                    style={{ border: '1px solid var(--border)', backgroundColor: 'var(--muted)' }}
                  />
                </div>
              )}

              {selectedRMS.revenueImpact && (
                <div>
                  <Label style={{ color: 'var(--foreground)' }}>Revenue Impact</Label>
                  <Input
                    value={selectedRMS.revenueImpact}
                    readOnly
                    className="mt-2 rounded-lg"
                    style={{ border: '1px solid var(--border)', backgroundColor: 'var(--success)', color: 'white' }}
                  />
                </div>
              )}

              <div>
                <Label style={{ color: 'var(--foreground)' }}>Last Sync</Label>
                <Input
                  value={selectedRMS.lastSync}
                  readOnly
                  className="mt-2 rounded-lg"
                  style={{ border: '1px solid var(--border)', backgroundColor: 'var(--muted)' }}
                />
              </div>

              <div className="pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
                <h4 className="font-semibold mb-3" style={{ color: 'var(--foreground)' }}>Actions</h4>
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    className="w-full rounded-lg justify-start"
                    onClick={() => {
                      toast.success('Testing RMS connection...');
                      setTimeout(() => toast.success('Connection successful!'), 1500);
                    }}
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Test Connection
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full rounded-lg justify-start"
                    onClick={() => {
                      toast.success('Fetching recommendations...');
                      setTimeout(() => toast.success('3 new recommendations received!'), 2000);
                    }}
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Fetch Latest Recommendations
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full rounded-lg justify-start"
                    onClick={() => toast.info('View analytics functionality')}
                  >
                    <Activity className="h-4 w-4 mr-2" />
                    View Revenue Analytics
                  </Button>
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setRmsSettingsOpen(false)}
                  className="rounded-lg"
                  style={{ borderColor: 'var(--border)' }}
                >
                  Close
                </Button>
                <Button
                  onClick={handleSaveRMSSettings}
                  className="rounded-lg"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Payment Gateway Dialog */}
      <Dialog open={addGatewayDialogOpen} onOpenChange={setAddGatewayDialogOpen}>
        <DialogContent className="max-w-2xl rounded-xl" style={{ backgroundColor: 'var(--card)' }}>
          <DialogHeader>
            <DialogTitle style={{ color: 'var(--foreground)' }}>Add Payment Gateway</DialogTitle>
            <DialogDescription style={{ color: 'var(--muted-foreground)' }}>
              Configure a new payment processor for your property
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label style={{ color: 'var(--foreground)' }}>Gateway Name *</Label>
              <Select value={newGateway.name} onValueChange={(value) => setNewGateway({...newGateway, name: value})}>
                <SelectTrigger className="mt-2 rounded-lg" style={{ border: '1px solid var(--border)' }}>
                  <SelectValue placeholder="Select payment gateway" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Stripe">Stripe</SelectItem>
                  <SelectItem value="PayPal">PayPal</SelectItem>
                  <SelectItem value="Square">Square</SelectItem>
                  <SelectItem value="Authorize.net">Authorize.net</SelectItem>
                  <SelectItem value="Braintree">Braintree</SelectItem>
                  <SelectItem value="Adyen">Adyen</SelectItem>
                  <SelectItem value="Other">Other / Custom</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label style={{ color: 'var(--foreground)' }}>Gateway Type</Label>
              <Select value={newGateway.type} onValueChange={(value) => setNewGateway({...newGateway, type: value})}>
                <SelectTrigger className="mt-2 rounded-lg" style={{ border: '1px solid var(--border)' }}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Credit Card">Credit Card</SelectItem>
                  <SelectItem value="Online Payment">Online Payment</SelectItem>
                  <SelectItem value="POS Terminal">POS Terminal</SelectItem>
                  <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                  <SelectItem value="Digital Wallet">Digital Wallet</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label style={{ color: 'var(--foreground)' }}>Processing Fees</Label>
              <Input
                value={newGateway.fees}
                onChange={(e) => setNewGateway({...newGateway, fees: e.target.value})}
                placeholder="e.g., 2.9% + $0.30"
                className="mt-2 rounded-lg"
                style={{ border: '1px solid var(--border)' }}
              />
            </div>

            <div>
              <Label style={{ color: 'var(--foreground)' }}>API Key / Client ID *</Label>
              <Input
                type="password"
                value={newGateway.apiKey}
                onChange={(e) => setNewGateway({...newGateway, apiKey: e.target.value})}
                placeholder="Enter your API key or client ID"
                className="mt-2 rounded-lg"
                style={{ border: '1px solid var(--border)' }}
              />
            </div>

            <div>
              <Label style={{ color: 'var(--foreground)' }}>Webhook Secret (Optional)</Label>
              <Input
                type="password"
                value={newGateway.webhookSecret}
                onChange={(e) => setNewGateway({...newGateway, webhookSecret: e.target.value})}
                placeholder="Enter webhook secret for secure callbacks"
                className="mt-2 rounded-lg"
                style={{ border: '1px solid var(--border)' }}
              />
            </div>

            <div className="p-3 rounded-lg" style={{ backgroundColor: 'var(--muted)', border: '1px solid var(--border)' }}>
              <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                <strong style={{ color: 'var(--foreground)' }}>Important:</strong> Ensure you have test mode credentials during setup. 
                Switch to production credentials only when ready to process real transactions.
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setAddGatewayDialogOpen(false)}
                className="rounded-lg"
                style={{ borderColor: 'var(--border)' }}
              >
                Cancel
              </Button>
              <Button
                onClick={handleAddGateway}
                className="rounded-lg"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Add Gateway
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Configure Payment Gateway Dialog */}
      <Dialog open={configureGatewayDialogOpen} onOpenChange={setConfigureGatewayDialogOpen}>
        <DialogContent className="max-w-2xl rounded-xl" style={{ backgroundColor: 'var(--card)' }}>
          <DialogHeader>
            <DialogTitle style={{ color: 'var(--foreground)' }}>
              Configure {selectedGateway?.name}
            </DialogTitle>
            <DialogDescription style={{ color: 'var(--muted-foreground)' }}>
              Manage your payment gateway settings and credentials
            </DialogDescription>
          </DialogHeader>
          
          {selectedGateway && (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg" style={{ backgroundColor: 'var(--muted)' }}>
                <div>
                  <div className="font-semibold" style={{ color: 'var(--foreground)' }}>{selectedGateway.name}</div>
                  <div className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>
                    {selectedGateway.type} • Processing Fees: {selectedGateway.fees}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Status:</span>
                  <Switch 
                    checked={selectedGateway.isActive}
                    onCheckedChange={() => handleToggleGateway(selectedGateway.id)}
                  />
                  <Badge style={{ 
                    backgroundColor: selectedGateway.isActive ? 'var(--success)' : 'var(--error)',
                    color: 'white'
                  }}>
                    {selectedGateway.status}
                  </Badge>
                </div>
              </div>

              <div>
                <Label style={{ color: 'var(--foreground)' }}>API Key / Client ID</Label>
                <Input
                  value={selectedGateway.apiKey}
                  readOnly
                  className="mt-2 rounded-lg font-mono"
                  style={{ border: '1px solid var(--border)', backgroundColor: 'var(--muted)' }}
                />
              </div>

              {selectedGateway.webhookSecret && (
                <div>
                  <Label style={{ color: 'var(--foreground)' }}>Webhook Secret</Label>
                  <Input
                    value={selectedGateway.webhookSecret}
                    readOnly
                    className="mt-2 rounded-lg font-mono"
                    style={{ border: '1px solid var(--border)', backgroundColor: 'var(--muted)' }}
                  />
                </div>
              )}

              <div className="pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
                <h4 className="font-semibold mb-3" style={{ color: 'var(--foreground)' }}>Gateway Actions</h4>
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    className="w-full rounded-lg justify-start"
                    onClick={() => {
                      toast.success('Testing payment gateway...');
                      setTimeout(() => toast.success('Test transaction successful!'), 1500);
                    }}
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Test Connection
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full rounded-lg justify-start"
                    onClick={() => toast.info('View transaction history')}
                  >
                    <Activity className="h-4 w-4 mr-2" />
                    View Transactions
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full rounded-lg justify-start"
                    onClick={() => toast.info('Opening API documentation')}
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    API Documentation
                  </Button>
                </div>
              </div>

              <div className="p-3 rounded-lg" style={{ backgroundColor: 'var(--accent-light)', border: '1px solid var(--accent)' }}>
                <div className="text-sm" style={{ color: 'var(--foreground)' }}>
                  <strong>Security Note:</strong> API keys are encrypted and stored securely. 
                  Contact your payment provider to regenerate keys if compromised.
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setConfigureGatewayDialogOpen(false)}
                  className="rounded-lg"
                  style={{ borderColor: 'var(--border)' }}
                >
                  Close
                </Button>
                <Button
                  onClick={handleSaveGatewayConfig}
                  className="rounded-lg"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Configuration
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add/Edit Tax Dialog */}
      <Dialog open={taxDialogOpen} onOpenChange={setTaxDialogOpen}>
        <DialogContent className="max-w-md rounded-xl" style={{ backgroundColor: 'var(--card)' }}>
          <DialogHeader>
            <DialogTitle style={{ color: 'var(--foreground)' }}>
              {editingTax ? 'Edit Tax' : 'Add New Tax'}
            </DialogTitle>
            <DialogDescription style={{ color: 'var(--muted-foreground)' }}>
              Configure tax rates for your property
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label style={{ color: 'var(--foreground)' }}>Tax Name *</Label>
              <Input
                value={newTax.name}
                onChange={(e) => setNewTax({...newTax, name: e.target.value})}
                placeholder="e.g., Occupancy Tax"
                className="mt-2 rounded-lg"
                style={{ border: '1px solid var(--border)' }}
              />
            </div>

            <div>
              <Label style={{ color: 'var(--foreground)' }}>Tax Rate (%) *</Label>
              <Input
                type="number"
                step="0.1"
                value={newTax.rate}
                onChange={(e) => setNewTax({...newTax, rate: e.target.value})}
                placeholder="e.g., 12.0"
                className="mt-2 rounded-lg"
                style={{ border: '1px solid var(--border)' }}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Switch 
                checked={newTax.isActive}
                onCheckedChange={(checked) => setNewTax({...newTax, isActive: checked})}
              />
              <Label style={{ color: 'var(--foreground)' }}>Active</Label>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setTaxDialogOpen(false)}
                className="rounded-lg"
                style={{ borderColor: 'var(--border)' }}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSaveTax}
                className="rounded-lg"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}
              >
                <Save className="h-4 w-4 mr-2" />
                {editingTax ? 'Update Tax' : 'Add Tax'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Security Configuration Dialog */}
      <Dialog open={securityDialogOpen} onOpenChange={setSecurityDialogOpen}>
        <DialogContent className="max-w-2xl rounded-xl" style={{ backgroundColor: 'var(--card)' }}>
          <DialogHeader>
            <DialogTitle style={{ color: 'var(--foreground)' }}>Security Configuration</DialogTitle>
            <DialogDescription style={{ color: 'var(--muted-foreground)' }}>
              Configure advanced security settings for your property management system
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--muted)' }}>
              <h4 className="font-semibold mb-3" style={{ color: 'var(--foreground)' }}>Two-Factor Authentication</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Enforce 2FA for all users</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Allow SMS authentication</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Allow authenticator apps</span>
                  <Switch defaultChecked />
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--muted)' }}>
              <h4 className="font-semibold mb-3" style={{ color: 'var(--foreground)' }}>Password Policy</h4>
              <div className="space-y-3">
                <div>
                  <Label style={{ color: 'var(--foreground)' }}>Minimum Password Length</Label>
                  <Select defaultValue="8">
                    <SelectTrigger className="mt-2 rounded-lg">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="6">6 characters</SelectItem>
                      <SelectItem value="8">8 characters</SelectItem>
                      <SelectItem value="10">10 characters</SelectItem>
                      <SelectItem value="12">12 characters</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Require uppercase letters</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Require numbers</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Require special characters</span>
                  <Switch defaultChecked />
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--muted)' }}>
              <h4 className="font-semibold mb-3" style={{ color: 'var(--foreground)' }}>Session Management</h4>
              <div className="space-y-3">
                <div>
                  <Label style={{ color: 'var(--foreground)' }}>Session Timeout</Label>
                  <Select defaultValue="30">
                    <SelectTrigger className="mt-2 rounded-lg">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 minutes</SelectItem>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="60">60 minutes</SelectItem>
                      <SelectItem value="120">2 hours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Remember me option</span>
                  <Switch defaultChecked />
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setSecurityDialogOpen(false)}
                className="rounded-lg"
                style={{ borderColor: 'var(--border)' }}
              >
                Cancel
              </Button>
              <Button
                onClick={() => {
                  toast.success('Security settings updated');
                  setSecurityDialogOpen(false);
                }}
                className="rounded-lg"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}
              >
                <Save className="h-4 w-4 mr-2" />
                Save Settings
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
