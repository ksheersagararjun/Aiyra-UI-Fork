import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Checkbox } from './ui/checkbox';
import { toast } from 'sonner';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { updateRate as updateRateAction, markRateSynced } from '../store/slices/ratesSlice';
import { 
  DollarSign,
  Edit,
  Globe,
  Users,
  MapPin,
  Save,
  X,
  Check,
  PartyPopper,
  Sun,
  Clock,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

type ChannelId = 'walkIn' | 'directBooking' | 'bookingCom' | 'expedia' | 'hotelsCom';

type RoomTypeRate = {
  id: string;
  name: string;
  rates: Record<ChannelId, number>;
};

interface EditingRate {
  roomType: RoomTypeRate;
  channelId: ChannelId;
  channelName: string;
  currentRate: number;
  newRate: number;
  applyToAllOTAs: boolean;
}

type PricingNotification = {
  id: string;
  type: string;
  title: string;
  description: string;
  icon: any;
  color: string;
  suggestions: { roomType: string; change: string }[];
};

export default function Rates() {
  // Get real-time rates data from Redux
  const dispatch = useAppDispatch();
  const roomTypeRates = useAppSelector(state => state.rates.roomTypeRates);
  const recentUpdates = useAppSelector(state => state.rates.recentUpdates);
  
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingRate, setEditingRate] = useState<EditingRate | null>(null);
  const [pricingNotifications, setPricingNotifications] = useState<PricingNotification[]>([]);
  const [recentActions, setRecentActions] = useState([
    {
      id: 1,
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
      roomType: 'Standard King',
      channel: 'Booking.com',
      oldRate: 98,
      newRate: 102,
      user: 'Harry (Manager)',
      syncedToOTAs: false
    },
    {
      id: 2,
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
      roomType: 'Deluxe Double',
      channel: 'All OTA Channels',
      oldRate: 125,
      newRate: 128,
      user: 'Sarah (Front Desk)',
      syncedToOTAs: true
    },
    {
      id: 3,
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
      roomType: 'Family Suite',
      channel: 'Direct Booking',
      oldRate: 275,
      newRate: 280,
      user: 'Harry (Manager)',
      syncedToOTAs: false
    },
    {
      id: 4,
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
      roomType: 'Standard Queen',
      channel: 'Expedia',
      oldRate: 100,
      newRate: 97,
      user: 'System Auto',
      syncedToOTAs: false
    }
  ]);
  
  // Room types with their rates across different channels
  const [roomRates, setRoomRates] = useState<RoomTypeRate[]>([
    {
      id: 'standard-king',
      name: 'Standard King',
      rates: {
        walkIn: 144,
        directBooking: 120,
        bookingCom: 102,
        expedia: 106,
        hotelsCom: 104
      }
    },
    {
      id: 'standard-queen',
      name: 'Standard Queen',
      rates: {
        walkIn: 132,
        directBooking: 110,
        bookingCom: 94,
        expedia: 97,
        hotelsCom: 96
      }
    },
    {
      id: 'deluxe-double',
      name: 'Deluxe Double',
      rates: {
        walkIn: 180,
        directBooking: 150,
        bookingCom: 128,
        expedia: 132,
        hotelsCom: 131
      }
    },
    {
      id: 'family-suite',
      name: 'Family Suite',
      rates: {
        walkIn: 336,
        directBooking: 280,
        bookingCom: 238,
        expedia: 246,
        hotelsCom: 244
      }
    },
    {
      id: 'deluxe-bathtub',
      name: 'Deluxe with Bathtub',
      rates: {
        walkIn: 240,
        directBooking: 200,
        bookingCom: 170,
        expedia: 176,
        hotelsCom: 174
      }
    },
    {
      id: 'pet-friendly',
      name: 'Pet-Friendly Room',
      rates: {
        walkIn: 162,
        directBooking: 135,
        bookingCom: 115,
        expedia: 119,
        hotelsCom: 117
      }
    }
  ]);

  // Channel configurations
  const channels: { id: ChannelId; name: string; icon: any }[] = [
    { id: 'walkIn', name: 'Walk-in Rate', icon: Users },
    { id: 'directBooking', name: 'Direct Booking', icon: Globe },
    { id: 'bookingCom', name: 'Booking.com', icon: Globe },
    { id: 'expedia', name: 'Expedia', icon: Globe },
    { id: 'hotelsCom', name: 'Hotels.com', icon: MapPin }
  ];

  // Initialize pricing notifications
  useEffect(() => {
    const timer = setTimeout(() => {
      setPricingNotifications([
        {
          id: 'weekend-1',
          type: 'weekend',
          title: 'Weekend Approaching',
          description: 'Saturday rates: +10% suggested',
          icon: Sun,
          color: 'var(--accent)',
          suggestions: [
            { roomType: 'Standard King', change: '+10%' },
            { roomType: 'Deluxe Double', change: '+10%' }
          ]
        },
        {
          id: 'event-1',
          type: 'event',
          title: 'City Marathon - Jan 20',
          description: '5,000+ participants expected',
          icon: PartyPopper,
          color: 'var(--warning)',
          suggestions: [
            { roomType: 'All Rooms', change: '+30%' }
          ]
        }
      ]);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const removeNotification = (id: string) => {
    setPricingNotifications(prev => prev.filter(n => n.id !== id));
  };

  const acceptSuggestion = (notification: { id: string; title: string }) => {
    toast.success('Pricing suggestion accepted!', {
      description: `Rates updated for ${notification.title}. Synced to all OTAs.`
    });
    removeNotification(notification.id);
  };

  const handleEditRate = (roomType: RoomTypeRate, channelId: ChannelId, channelName: string, currentRate: number) => {
    setEditingRate({
      roomType: roomType,
      channelId: channelId,
      channelName: channelName,
      currentRate: currentRate,
      newRate: currentRate,
      applyToAllOTAs: false
    });
    setEditDialogOpen(true);
  };

  const handleSaveRate = () => {
    if (!editingRate || !editingRate.newRate) {
      toast.error('Please enter a valid rate');
      return;
    }

    // Update rate in Redux (this will sync to OTAs and update Dashboard ADR)
    const channelMapping = {
      'Walk-in': 'Walk-in',
      'Direct Booking': 'Direct',
      'Booking.com': 'Booking.com',
      'Expedia': 'Expedia',
      'Hotels.com': 'Hotels.com'
    };
    
    const mappedChannel = (channelMapping as Record<string, string>)[editingRate.channelName] || editingRate.channelName;
    const roomTypeName = editingRate.roomType.name;
    
    // Dispatch the Redux action
    dispatch(updateRateAction({
      roomType: roomTypeName,
      channel: mappedChannel,
      newRate: Number(editingRate.newRate),
      updatedBy: 'Harry (Manager)'
    }));
    
    // Simulate OTA sync completion
    setTimeout(() => {
      dispatch(markRateSynced({
        roomType: roomTypeName,
        channel: mappedChannel
      }));
    }, 2000);

    // Add to recent actions
    const newAction = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      roomType: editingRate.roomType.name,
      channel: editingRate.applyToAllOTAs ? 'All OTA Channels' : editingRate.channelName,
      oldRate: editingRate.currentRate,
      newRate: Number(editingRate.newRate),
      user: 'Harry (Manager)',
      syncedToOTAs: editingRate.applyToAllOTAs
    };
    
    setRecentActions(prev => [newAction, ...prev]);

    // Update the rate in local state for UI
    setRoomRates(prev => prev.map(room => {
      if (room.id === editingRate.roomType.id) {
        const updatedRates = { ...room.rates };
        
        if (editingRate.applyToAllOTAs) {
          // Apply to all OTA channels
          (['bookingCom', 'expedia', 'hotelsCom'] as ChannelId[]).forEach(channel => {
            updatedRates[channel] = Number(editingRate.newRate);
          });
        } else {
          // Apply to specific channel
          updatedRates[editingRate.channelId] = Number(editingRate.newRate);
        }
        
        return { ...room, rates: updatedRates };
      }
      return room;
    }));

    const syncMessage = editingRate.applyToAllOTAs 
      ? 'All OTA channels updated' 
      : `${editingRate.channelName} updated`;

    toast.success('Rate updated successfully!', {
      description: `${editingRate.roomType.name}: ${editingRate.newRate}. ${syncMessage}.`
    });

    setEditDialogOpen(false);
    setEditingRate(null);
  };
  
  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const past = new Date(timestamp);
    const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);
    
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;
    return past.toLocaleDateString();
  };

  return (
    <div className="space-y-6">
      {/* Pricing Notifications - Right Side Popups */}
      <div className="fixed right-6 top-24 z-50 space-y-3 max-w-sm">
        {pricingNotifications.map((notification) => {
          const IconComponent = notification.icon;
          return (
            <div
              key={notification.id}
              className="bg-white rounded-lg shadow-elevated border-2 p-4 animate-in slide-in-from-right"
              style={{ borderColor: notification.color }}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-start space-x-2">
                  <div className="p-1.5 rounded" style={{ backgroundColor: notification.color, opacity: 0.2 }}>
                    <IconComponent className="h-4 w-4" style={{ color: notification.color }} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm" style={{ color: 'var(--foreground)' }}>
                      {notification.title}
                    </h4>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
                      {notification.description}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => removeNotification(notification.id)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              
              <div className="mt-3 space-y-1.5 text-xs">
                {notification.suggestions.slice(0, 2).map((sug: { roomType: string; change: string }, idx: number) => (
                  <div key={idx} className="flex items-center justify-between">
                    <span style={{ color: 'var(--muted-foreground)' }}>{sug.roomType}</span>
                    <Badge style={{ backgroundColor: 'var(--success)', color: 'var(--success-foreground)', fontSize: '10px', padding: '2px 6px' }}>
                      {sug.change}
                    </Badge>
                  </div>
                ))}
              </div>

              <div className="flex space-x-2 mt-3">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => removeNotification(notification.id)}
                  className="flex-1 h-7 text-xs"
                >
                  Dismiss
                </Button>
                <Button
                  size="sm"
                  onClick={() => acceptSuggestion(notification)}
                  className="flex-1 h-7 text-xs"
                  style={{ backgroundColor: 'var(--success)', color: 'var(--success-foreground)' }}
                >
                  <Check className="h-3 w-3 mr-1" />
                  Accept
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold" style={{ color: 'var(--foreground)' }}>Rate Management</h2>
        <p style={{ color: 'var(--muted-foreground)' }} className="mt-1">Manage pricing across all room types and booking channels</p>
      </div>

      {/* Recent Actions Section */}
      <Card className="shadow-card rounded-xl" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}>
        <CardHeader>
          <div className="flex items-center space-x-2">
            <Clock className="h-5 w-5" style={{ color: 'var(--primary)' }} />
            <CardTitle style={{ color: 'var(--foreground)' }}>Recent Actions</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActions.length === 0 ? (
              <div className="text-center py-8" style={{ color: 'var(--muted-foreground)' }}>
                No recent rate changes
              </div>
            ) : (
              recentActions.map((action) => {
                const rateChange = action.newRate - action.oldRate;
                const percentChange = ((rateChange / action.oldRate) * 100).toFixed(1);
                const isIncrease = rateChange > 0;
                
                return (
                  <div 
                    key={action.id}
                    className="flex items-center justify-between p-4 rounded-lg transition-all hover:shadow-soft"
                    style={{ backgroundColor: 'var(--muted)', border: '1px solid var(--border)' }}
                  >
                    <div className="flex items-start space-x-4 flex-1">
                      <div className={`p-2 rounded-lg ${isIncrease ? 'bg-green-100' : 'bg-red-100'}`}>
                        {isIncrease ? (
                          <TrendingUp className="h-4 w-4 text-green-600" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-600" />
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold" style={{ color: 'var(--foreground)' }}>
                            {action.roomType}
                          </span>
                          <span style={{ color: 'var(--muted-foreground)' }}>•</span>
                          <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                            {action.channel}
                          </span>
                          {action.syncedToOTAs && (
                            <Badge 
                              variant="outline" 
                              className="text-xs"
                              style={{ 
                                borderColor: 'var(--primary)', 
                                color: 'var(--primary)',
                                fontSize: '10px',
                                padding: '2px 6px'
                              }}
                            >
                              Synced to OTAs
                            </Badge>
                          )}
                        </div>
                        
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                            ${action.oldRate}
                          </span>
                          <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>→</span>
                          <span className="text-sm font-semibold" style={{ color: 'var(--accent)' }}>
                            ${action.newRate}
                          </span>
                          <Badge 
                            style={{ 
                              backgroundColor: isIncrease ? 'var(--success)' : 'var(--error)',
                              color: 'white',
                              fontSize: '10px',
                              padding: '2px 6px'
                            }}
                          >
                            {isIncrease ? '+' : ''}{percentChange}%
                          </Badge>
                        </div>
                        
                        <div className="flex items-center space-x-2 mt-1 text-xs" style={{ color: 'var(--muted-foreground)' }}>
                          <span>{action.user}</span>
                          <span>•</span>
                          <span>{formatTimeAgo(action.timestamp)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </CardContent>
      </Card>

      {/* Room Rates Grid - 3 cards per row */}
      <div className="grid grid-cols-3 gap-6">
        {roomRates.map((roomType) => (
          <Card 
            key={roomType.id} 
            className="shadow-card rounded-xl" 
            style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle style={{ color: 'var(--foreground)' }}>{roomType.name}</CardTitle>
                <DollarSign className="h-6 w-6" style={{ color: 'var(--accent)' }} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {channels.map((channel) => {
                  const IconComponent = channel.icon;
                  const rate = roomType.rates[channel.id];
                  
                  return (
                    <div 
                      key={channel.id} 
                      className="flex items-center justify-between p-3 rounded-lg transition-all hover:shadow-soft group cursor-pointer"
                      style={{ 
                        backgroundColor: 'var(--muted)', 
                        borderColor: 'var(--border)',
                        border: '1px solid var(--border)'
                      }}
                      onClick={() => handleEditRate(roomType, channel.id, channel.name, rate)}
                    >
                      <div className="flex items-center space-x-2">
                        <IconComponent className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                        <span className="text-sm" style={{ color: 'var(--foreground)' }}>
                          {channel.name}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold" style={{ color: 'var(--accent)' }}>
                          ${rate}
                        </span>
                        <Edit className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: 'var(--primary)' }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Edit Rate Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="max-w-md rounded-xl" style={{ backgroundColor: 'var(--card)' }}>
          <DialogHeader>
            <DialogTitle style={{ color: 'var(--foreground)' }}>Edit Rate</DialogTitle>
            <DialogDescription style={{ color: 'var(--muted-foreground)' }}>
              Update the rate for {editingRate?.roomType?.name} - {editingRate?.channelName}
            </DialogDescription>
          </DialogHeader>
          
          {editingRate && (
            <div className="space-y-4">
              <div>
                <Label style={{ color: '#1F2937' }}>Current Rate</Label>
                <div className="text-2xl font-bold mt-1" style={{ color: 'var(--muted-foreground)' }}>
                  ${editingRate.currentRate}
                </div>
              </div>

              <div>
                <Label style={{ color: '#1F2937' }}>New Rate (USD) *</Label>
                <Input
                  type="number"
                  step="0.01"
                  value={editingRate.newRate}
                  onChange={(e) => setEditingRate(prev => (prev ? { ...prev, newRate: Number(e.target.value) || 0 } : prev))}
                  placeholder="Enter new rate"
                  className="mt-2 rounded-lg"
                  style={{ border: '1px solid #E5E7EB' }}
                />
              </div>

              {/* OTA Sync Option - Only show for OTA channels */}
              {(['bookingCom', 'expedia', 'hotelsCom'] as ChannelId[]).includes(editingRate.channelId) && (
                <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--muted)', border: '1px solid var(--border)' }}>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="applyToAllOTAs"
                      checked={editingRate.applyToAllOTAs}
                      onCheckedChange={(checked) => setEditingRate(prev => (prev ? { ...prev, applyToAllOTAs: checked === true } : prev))}
                    />
                    <Label htmlFor="applyToAllOTAs" className="text-sm">
                      Apply to all OTA channels (Booking.com, Expedia, Hotels.com)
                    </Label>
                  </div>
                  <p className="text-xs mt-2 ml-6" style={{ color: 'var(--muted-foreground)' }}>
                    This will sync the new rate across all OTA platforms
                  </p>
                </div>
              )}

              {/* Preview */}
              <div className="p-4 rounded-lg" style={{ backgroundColor: '#F1F5F9', border: '1px solid #E5E7EB' }}>
                <h4 className="font-medium mb-2" style={{ color: '#1F2937' }}>Rate Change Preview</h4>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm" style={{ color: '#6B7280' }}>Current</div>
                    <div className="font-bold" style={{ color: '#6B7280' }}>${editingRate.currentRate}</div>
                  </div>
                  <div className="text-2xl" style={{ color: '#6B7280' }}>→</div>
                  <div>
                    <div className="text-sm" style={{ color: '#1F2937' }}>New Rate</div>
                    <div className="font-bold" style={{ color: 'var(--accent)' }}>${editingRate.newRate || 0}</div>
                  </div>
                </div>
                {editingRate.newRate && editingRate.currentRate && (
                  <div className="mt-2 text-center">
                    <span 
                      className="text-sm font-medium"
                      style={{ 
                        color: editingRate.newRate > editingRate.currentRate ? 'var(--success)' : 'var(--error)' 
                      }}
                    >
                      {editingRate.newRate > editingRate.currentRate ? '+' : ''}
                      {(((editingRate.newRate - editingRate.currentRate) / editingRate.currentRate) * 100).toFixed(1)}%
                    </span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-3">
                <Button
                  variant="outline"
                  onClick={() => {
                    setEditDialogOpen(false);
                    setEditingRate(null);
                  }}
                  className="rounded-lg"
                  style={{ borderColor: '#E5E7EB' }}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSaveRate}
                  className="rounded-lg"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Rate
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
