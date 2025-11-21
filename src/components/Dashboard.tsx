import { useState } from 'react';
import { Badge } from './ui/badge';
import { useAppSelector } from '../store/hooks';
import { 
  Bed, 
  Users, 
  DollarSign, 
  Calendar,
  AlertTriangle,
  Wrench,
  UserPlus,
  Globe,
  TrendingUp,
  ArrowUp,
  ArrowDown,
  Activity,
  CheckCircle,
  Target,
  BarChart3
} from 'lucide-react';

export default function Dashboard() {
  const metrics = useAppSelector(state => state.dashboard.metrics);
  const revenueData = useAppSelector(state => state.dashboard.revenueData);
  const bookingSources = useAppSelector(state => state.dashboard.bookingSources);
  
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const revenueVariance = metrics.targetRevenue > 0 
    ? ((metrics.currentRevenue - metrics.targetRevenue) / metrics.targetRevenue * 100) 
    : 0;
  const isRevenueAboveTarget = revenueVariance >= 0;
  
  const dashboardData = {
    roomsOccupied: metrics.occupiedRooms,
    availableRooms: metrics.availableRooms,
    roomsInMaintenance: metrics.maintenanceRooms,
    dirtyRooms: metrics.dirtyRooms,
    expectedCheckins: metrics.expectedCheckIns,
    expectedCheckouts: metrics.expectedCheckOuts,
    averageDailyRate: metrics.averageDailyRate,
    dailyRevenue: metrics.currentRevenue,
    dailyRevenueTarget: metrics.targetRevenue,
    revenueVariance: Math.abs(revenueVariance),
    totalRooms: metrics.totalRooms
  };

  const monthlyRevenueData = revenueData.map(item => ({
    month: item.month,
    revenue: item.revenue,
    year: new Date().getFullYear()
  }));

  const yearlyRevenue = revenueData.reduce((sum, item) => sum + item.revenue, 0);
  const occupancyRate = metrics.occupancyRate.toFixed(1);

  const bookingSourceData = bookingSources.map(source => ({
    source: source.name,
    percentage: source.percentage,
    count: source.bookings,
    color: 'var(--gold-primary)'
  }));

  const statCards = [
    {
      title: 'Rooms Occupied',
      value: dashboardData.roomsOccupied,
      total: dashboardData.totalRooms,
      icon: Bed,
      color: 'var(--gold-primary)',
      description: `${occupancyRate}% occupancy`,
    },
    {
      title: 'Available Rooms',
      value: dashboardData.availableRooms,
      icon: Bed,
      color: 'var(--gold-primary)',
      description: 'Ready for guests'
    },
    {
      title: 'Average Daily Rate',
      value: `$${dashboardData.averageDailyRate}`,
      icon: DollarSign,
      color: 'var(--gold-primary)',
      description: 'Current ADR'
    },
    {
      title: 'Expected Check-ins',
      value: dashboardData.expectedCheckins,
      icon: Users,
      color: 'var(--gold-primary)',
      description: 'Today arrivals'
    },
    {
      title: 'Expected Check-outs',
      value: dashboardData.expectedCheckouts,
      icon: Users,
      color: 'var(--gold-primary)',
      description: 'Today departures'
    },
    {
      title: 'Daily Revenue',
      value: `$${dashboardData.dailyRevenue.toLocaleString()}`,
      icon: TrendingUp,
      color: 'var(--gold-primary)',
      description: `vs $${dashboardData.dailyRevenueTarget.toLocaleString()} target`,
      change: `${dashboardData.revenueVariance.toFixed(1)}%`,
      changeType: isRevenueAboveTarget ? 'increase' : 'decrease'
    }
  ];

  const alertCards = [
    {
      title: 'Rooms in Maintenance',
      value: dashboardData.roomsInMaintenance,
      icon: Wrench,
      color: 'var(--gold-primary)',
      description: 'Under repair'
    },
    {
      title: 'Dirty Rooms',
      value: dashboardData.dirtyRooms,
      icon: AlertTriangle,
      color: 'var(--gold-primary)',
      description: 'All clean!'
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight" style={{ color: 'var(--foreground)' }}>
            Dashboard Overview
          </h1>
          <p className="font-medium mt-1" style={{ color: 'var(--muted-foreground)' }}>{currentDate}</p>
        </div>
        <div className="flex items-center space-x-4">
          <div 
            className="flex items-center space-x-2 px-4 py-2 rounded-lg"
            style={{ backgroundColor: 'var(--surface-tertiary)', border: '1px solid var(--gold-primary)' }}
          >
            <div 
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: 'var(--gold-primary)' }}
            />
            <span className="text-sm font-medium" style={{ color: 'var(--gold-primary)' }}>Live Data</span>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium" style={{ color: 'var(--muted-foreground)' }}>Total Rooms</p>
            <p className="text-2xl font-bold" style={{ color: 'var(--foreground)' }}>{dashboardData.totalRooms}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="shadow-card hover:shadow-elevated transition-all duration-300 rounded-xl"
              style={{ 
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)'
              }}
            >
              <div className="flex flex-row items-center justify-between space-y-0 pb-3 p-6">
                <h3 className="text-sm font-semibold" style={{ color: 'var(--muted-foreground)' }}>{stat.title}</h3>
                <div 
                  className="p-3 rounded-xl shadow-soft"
                  style={{ backgroundColor: stat.color }}
                >
                  <Icon className="h-5 w-5" style={{ color: 'var(--primary-foreground)' }} />
                </div>
              </div>
              <div className="px-6 pb-6 space-y-3">
                <div className="text-3xl font-bold" style={{ color: 'var(--foreground)' }}>{stat.value}</div>
                
                {stat.total && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm font-medium">
                      <span style={{ color: 'var(--muted-foreground)' }}>Occupancy Rate</span>
                      <span style={{ color: 'var(--muted-foreground)' }}>{occupancyRate}%</span>
                    </div>
                    <div className="relative">
                      <div 
                        className="h-2 rounded-full"
                        style={{ backgroundColor: 'var(--muted)' }}
                      >
                        <div 
                          className="h-2 rounded-full transition-all"
                          style={{ 
                            backgroundColor: stat.color,
                            width: `${occupancyRate}%`
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium" style={{ color: 'var(--muted-foreground)' }}>{stat.description}</p>
                  {stat.change && (
                    <div className="flex items-center text-sm font-semibold">
                      {stat.changeType === 'increase' ? (
                        <ArrowUp className="h-3 w-3 mr-1" style={{ color: 'var(--success)' }} />
                      ) : (
                        <ArrowDown className="h-3 w-3 mr-1" style={{ color: 'var(--error)' }} />
                      )}
                      <span style={{ color: stat.changeType === 'increase' ? 'var(--success)' : 'var(--error)' }}>
                        {stat.change}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {alertCards.map((alert, index) => {
          const Icon = alert.icon;
          return (
            <div
              key={index}
              className="shadow-card hover:shadow-elevated transition-all duration-300 rounded-xl"
              style={{ 
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderLeft: `4px solid ${alert.color}`
              }}
            >
              <div className="flex flex-row items-center justify-between space-y-0 pb-3 p-6">
                <h3 className="text-sm font-semibold" style={{ color: 'var(--muted-foreground)' }}>{alert.title}</h3>
                <div 
                  className="p-3 rounded-xl shadow-soft"
                  style={{ backgroundColor: alert.color }}
                >
                  <Icon className="h-5 w-5" style={{ color: 'var(--primary-foreground)' }} />
                </div>
              </div>
              <div className="px-6 pb-6">
                <div className="text-3xl font-bold mb-2" style={{ color: 'var(--foreground)' }}>{alert.value}</div>
                <p className="text-sm font-medium" style={{ color: 'var(--muted-foreground)' }}>{alert.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div
        className="shadow-card rounded-xl"
        style={{ 
          backgroundColor: 'var(--card)',
          border: '1px solid var(--border)'
        }}
      >
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div 
              className="p-2 rounded-lg"
              style={{ backgroundColor: 'var(--gold-primary)' }}
            >
              <Target className="h-5 w-5" style={{ color: 'var(--primary-foreground)' }} />
            </div>
            <span className="font-semibold" style={{ color: 'var(--foreground)' }}>Daily Revenue Performance</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 rounded-xl" style={{ backgroundColor: 'var(--surface-tertiary)' }}>
              <p className="text-sm font-semibold mb-2" style={{ color: 'var(--gold-primary)' }}>Current Revenue</p>
              <p className="text-3xl font-bold" style={{ color: 'var(--gold-primary)' }}>
                ${dashboardData.dailyRevenue.toLocaleString()}
              </p>
            </div>
            <div className="text-center p-6 rounded-xl" style={{ backgroundColor: 'var(--surface-tertiary)' }}>
              <p className="text-sm font-semibold mb-2" style={{ color: 'var(--gold-primary)' }}>Daily Target</p>
              <p className="text-3xl font-bold" style={{ color: 'var(--gold-primary)' }}>
                ${dashboardData.dailyRevenueTarget.toLocaleString()}
              </p>
            </div>
            <div className="text-center p-6 rounded-xl" style={{ backgroundColor: 'var(--surface-tertiary)' }}>
              <p className="text-sm font-semibold mb-2" style={{ color: 'var(--gold-primary)' }}>Variance</p>
              <div className="flex items-center justify-center">
                {isRevenueAboveTarget ? (
                  <ArrowUp className="h-4 w-4 mr-1" style={{ color: 'var(--success)' }} />
                ) : (
                  <ArrowDown className="h-4 w-4 mr-1" style={{ color: 'var(--error)' }} />
                )}
                <span className="text-3xl font-bold" style={{ color: isRevenueAboveTarget ? 'var(--success)' : 'var(--error)' }}>
                  {Math.abs(revenueVariance).toFixed(1)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="shadow-card rounded-xl"
        style={{ 
          backgroundColor: 'var(--card)',
          border: '1px solid var(--border)'
        }}
      >
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div 
              className="p-2 rounded-lg"
              style={{ backgroundColor: 'var(--gold-primary)' }}
            >
              <BarChart3 className="h-5 w-5" style={{ color: 'var(--primary-foreground)' }} />
            </div>
            <div>
              <span className="font-semibold" style={{ color: 'var(--foreground)' }}>Monthly Revenue Trend</span>
              <p className="text-sm font-medium" style={{ color: 'var(--muted-foreground)' }}>
                Last 6 months performance (Range: $25k - $35k)
              </p>
            </div>
          </div>
          
          <div className="mb-4">
            <p className="text-sm font-medium mb-2" style={{ color: 'var(--muted-foreground)' }}>
              Yearly Revenue (YTD): <span className="font-bold" style={{ color: 'var(--foreground)' }}>${yearlyRevenue.toLocaleString()}</span>
            </p>
          </div>
          
          <div className="h-64 relative">
            <div className="h-48 flex items-end justify-between space-x-2">
              {monthlyRevenueData.map((month, index) => {
                const maxHeight = 180;
                const minRevenue = 25000;
                const maxRevenue = 35000;
                const height = ((month.revenue - minRevenue) / (maxRevenue - minRevenue)) * maxHeight;
                return (
                  <div key={index} className="flex flex-col items-center flex-1">
                    <div 
                      className="w-full rounded-t-lg transition-all hover:opacity-80"
                      style={{ 
                        height: `${Math.max(height, 20)}px`,
                        backgroundColor: 'var(--gold-primary)',
                        maxHeight: `${maxHeight}px`
                      }}
                    />
                    <div className="mt-2 text-center">
                      <span className="text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>
                        {month.month.slice(0, 3)}
                      </span>
                      <div className="text-xs font-bold" style={{ color: 'var(--foreground)' }}>
                        ${(month.revenue / 1000).toFixed(0)}k
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div
          className="shadow-card rounded-xl"
          style={{ 
            backgroundColor: 'var(--card)',
            border: '1px solid var(--border)'
          }}
        >
          <div className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div 
                className="p-2 rounded-lg"
                style={{ backgroundColor: 'var(--gold-primary)' }}
              >
                <Globe className="h-5 w-5" style={{ color: 'var(--primary-foreground)' }} />
              </div>
              <span className="font-semibold" style={{ color: 'var(--foreground)' }}>Booking Sources Today</span>
            </div>
            <div className="space-y-4">
              {bookingSourceData.map((source, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: 'var(--surface-secondary)' }}>
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: source.color }}
                    />
                    <span className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>{source.source}</span>
                    <span className="text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>{source.percentage}%</span>
                  </div>
                  <Badge 
                    variant="outline" 
                    className="font-semibold"
                    style={{ borderColor: 'var(--border)', color: 'var(--foreground)' }}
                  >
                    {source.count}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className="shadow-card rounded-xl"
          style={{ 
            backgroundColor: 'var(--card)',
            border: '1px solid var(--border)'
          }}
        >
          <div className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div 
                className="p-2 rounded-lg"
                style={{ backgroundColor: 'var(--gold-primary)' }}
              >
                <Activity className="h-5 w-5" style={{ color: 'var(--primary-foreground)' }} />
              </div>
              <span className="font-semibold" style={{ color: 'var(--foreground)' }}>Recent Activity</span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 rounded-lg" style={{ backgroundColor: 'var(--surface-tertiary)' }}>
                <div 
                  className="p-2 rounded-lg"
                  style={{ backgroundColor: 'var(--gold-primary)' }}
                >
                  <UserPlus className="h-4 w-4" style={{ color: 'var(--primary-foreground)' }} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>New check-in: Room 101</p>
                  <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>John Smith • 2 mins ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-lg" style={{ backgroundColor: 'var(--surface-tertiary)' }}>
                <div 
                  className="p-2 rounded-lg"
                  style={{ backgroundColor: 'var(--gold-primary)' }}
                >
                  <Calendar className="h-4 w-4" style={{ color: 'var(--primary-foreground)' }} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>New reservation: Room 205</p>
                  <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Booking.com • 5 mins ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-lg" style={{ backgroundColor: 'var(--surface-tertiary)' }}>
                <div 
                  className="p-2 rounded-lg"
                  style={{ backgroundColor: 'var(--gold-primary)' }}
                >
                  <CheckCircle className="h-4 w-4" style={{ color: 'var(--primary-foreground)' }} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>Maintenance completed: Room 103</p>
                  <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Maintenance team • 8 mins ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
