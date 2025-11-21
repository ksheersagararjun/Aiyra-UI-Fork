import React from 'react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { getRoomStatusColor, getRoomStatusBorderColor } from './constants';
import { Eye, Edit, Wrench } from 'lucide-react';

interface Room {
  number: string;
  type: string;
  floor: number;
  status: string;
  currentGuest: string | null;
  nextReservation: string | null;
  blocked: boolean;
  blockReason: string | null;
  maintenanceScheduled: boolean;
}

interface RoomGridProps {
  rooms: Room[];
}

export default function RoomGrid({ rooms }: RoomGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {rooms.map((room) => (
        <Card 
          key={room.number} 
          className="border-l-4" 
          style={{ 
            borderLeftColor: getRoomStatusBorderColor(room.status),
            backgroundColor: 'var(--card)',
            borderColor: 'var(--border)'
          }}
        >
          <CardContent className="p-4">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-semibold" style={{ color: 'var(--foreground)' }}>Room {room.number}</h3>
                <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>{room.type}</p>
                <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Floor {room.floor}</p>
              </div>
              <Badge 
                className="capitalize"
                style={getRoomStatusColor(room.status)}
              >
                {room.status}
              </Badge>
            </div>

            {room.currentGuest && (
              <div className="mb-2">
                <p className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>{room.currentGuest}</p>
                <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Current Guest</p>
              </div>
            )}

            {room.nextReservation && (
              <div className="mb-2">
                <p className="text-sm" style={{ color: 'var(--foreground)' }}>Next: {room.nextReservation}</p>
              </div>
            )}

            {room.blockReason && (
              <div 
                className="mb-3 p-2 rounded text-xs" 
                style={{ 
                  backgroundColor: 'var(--warning-light)', 
                  color: 'var(--warning-foreground)' 
                }}
              >
                {room.blockReason}
              </div>
            )}

            <div className="flex space-x-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Room {room.number} Details</DialogTitle>
                    <DialogDescription>Current status and information</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Room Type</Label>
                        <p className="mt-1">{room.type}</p>
                      </div>
                      <div>
                        <Label>Status</Label>
                        <Badge 
                          className="mt-1"
                          style={getRoomStatusColor(room.status)}
                        >
                          {room.status}
                        </Badge>
                      </div>
                    </div>
                    {room.currentGuest && (
                      <div>
                        <Label>Current Guest</Label>
                        <p className="mt-1">{room.currentGuest}</p>
                      </div>
                    )}
                    {room.nextReservation && (
                      <div>
                        <Label>Next Reservation</Label>
                        <p className="mt-1">{room.nextReservation}</p>
                      </div>
                    )}
                    {room.blockReason && (
                      <div>
                        <Label>Block Reason</Label>
                        <p className="mt-1" style={{ color: 'var(--error)' }}>{room.blockReason}</p>
                      </div>
                    )}
                  </div>
                </DialogContent>
              </Dialog>

              <Dialog>
                <DialogTrigger asChild>
                  <Button size="sm" variant="outline">
                    <Wrench className="h-4 w-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Block Room {room.number}</DialogTitle>
                    <DialogDescription>Block this room for maintenance or other reasons</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Start Date</Label>
                        <Input type="date" />
                      </div>
                      <div>
                        <Label>End Date</Label>
                        <Input type="date" />
                      </div>
                    </div>
                    <div>
                      <Label>Block Reason</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select reason" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="maintenance">Maintenance</SelectItem>
                          <SelectItem value="renovation">Renovation</SelectItem>
                          <SelectItem value="cleaning">Deep Cleaning</SelectItem>
                          <SelectItem value="inspection">Inspection</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Additional Notes</Label>
                      <Textarea placeholder="Enter any additional details..." rows={3} />
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button variant="outline">Cancel</Button>
                      <Button>Block Room</Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}