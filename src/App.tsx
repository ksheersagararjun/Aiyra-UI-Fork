import { Suspense } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import { SimpleAuthProvider, useSimpleAuth } from './utils/SimpleAuthContext';
import { ThemeProvider } from './utils/ThemeContext';
import { Button } from './components/ui/button';
import { Toaster } from './components/ui/sonner';
import { ThemeToggle } from './components/ThemeToggle';
import LoginScreen from './components/LoginScreen';
import Dashboard from './components/Dashboard';
import FrontDesk from './components/FrontDesk';
import Rates from './components/Rates';
import Housekeeping from './components/Housekeeping';
import Reports from './components/Reports';
import Administration from './components/Administration';
import SafetyMonitor from './components/SafetyMonitorComplete';
import AiyraAssistant from './components/AiyraAssistant';
import LoadingFallback from './components/LoadingFallback';
import { AiyraLogo } from './components/AiyraLogo';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { navigationConfig } from './routes';
import { 
  Home, 
  Users, 
  DollarSign, 
  ClipboardCheck, 
  BarChart3, 
  Settings,
  LogOut,
  Bell,
  Search,
  ChevronDown,
  User,
  Shield
} from 'lucide-react';
import type { IconMap } from './types';
import './utils/i18n';

const iconMap: IconMap = {
  Home,
  Users,
  DollarSign,
  ClipboardCheck,
  BarChart3,
  Settings,
  Shield,
};

function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useSimpleAuth();
  
  const currentHotel = {
    name: user?.propertyName || 'Bluebird Inn',
    location: 'San Diego, CA',
    rooms: 50
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--background)' }}>
      <header className="shadow-soft border-b" style={{ backgroundColor: 'var(--primary)', borderColor: 'var(--border)' }}>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <AiyraLogo size="md" />
              <div className="border-l pl-4" style={{ borderColor: 'rgba(255,255,255,0.2)' }}>
                <h2 className="text-lg" style={{ color: 'var(--primary-foreground)' }}>
                  {currentHotel.name}
                </h2>
                <p className="text-xs" style={{ color: 'rgba(255,255,255,0.7)' }}>
                  {currentHotel.location}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center relative">
                <Search 
                  className="absolute left-3 h-4 w-4" 
                  style={{ color: 'rgba(255,255,255,0.5)' }}
                />
                <input
                  type="text"
                  placeholder="Search guests, rooms..."
                  className="pl-10 pr-4 py-2 rounded-lg w-64 focus:outline-none focus:ring-2"
                  style={{ 
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    color: 'var(--primary-foreground)',
                    backdropFilter: 'blur(10px)'
                  }}
                />
              </div>

              <LanguageSwitcher />
              <ThemeToggle />

              <Button 
                variant="outline" 
                size="sm" 
                className="relative hover:shadow-soft transition-all"
                style={{ 
                  borderColor: 'rgba(255,255,255,0.2)',
                  color: 'var(--primary-foreground)',
                  backgroundColor: 'rgba(255,255,255,0.1)'
                }}
              >
                <Bell className="h-4 w-4" />
                <span 
                  className="absolute -top-1 -right-1 h-2 w-2 rounded-full"
                  style={{ backgroundColor: 'var(--error)' }}
                />
              </Button>

              <AiyraAssistant hotelData={currentHotel} />

              <div className="flex items-center space-x-3 pl-4 border-l" style={{ borderColor: 'rgba(255,255,255,0.2)' }}>
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium" style={{ color: 'var(--primary-foreground)' }}>{user?.firstName} {user?.lastName}</p>
                  <p className="text-xs" style={{ color: 'rgba(255,255,255,0.7)' }}>{user?.email}</p>
                </div>
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'var(--primary-foreground)' }}
                >
                  <User className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                </div>
                <Button variant="ghost" size="sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </div>

              <Button 
                variant="outline" 
                size="sm" 
                onClick={logout}
                className="hover:shadow-soft transition-all"
                style={{ 
                  borderColor: 'rgba(255,255,255,0.2)',
                  color: 'var(--primary-foreground)',
                  backgroundColor: 'rgba(255,255,255,0.1)'
                }}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <nav className="border-b" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 overflow-x-auto">
            {navigationConfig.map((item) => {
              const Icon = iconMap[item.icon];
              const isActive = location.pathname === item.path;
              
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.path)}
                  className="flex items-center space-x-2 px-4 py-3 transition-all whitespace-nowrap"
                  style={{
                    color: isActive ? 'var(--gold-primary)' : 'var(--muted-foreground)',
                    borderBottom: isActive ? '2px solid var(--gold-primary)' : '2px solid transparent',
                    backgroundColor: isActive ? 'rgba(212, 175, 55, 0.05)' : 'transparent'
                  }}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <main className="w-full px-4 sm:px-6 lg:px-8 py-8 flex-1" style={{ backgroundColor: 'var(--surface-secondary)' }}>
        <div className="max-w-[1400px] mx-auto">
          <Suspense fallback={<LoadingFallback message="Loading module..." fullScreen />}>
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/front-desk" element={<FrontDesk hotelData={currentHotel} />} />
              <Route path="/rates" element={<Rates />} />
              <Route path="/housekeeping" element={<Housekeeping hotelData={currentHotel} />} />
              <Route path="/reports" element={<Reports hotelData={currentHotel} />} />
              <Route path="/administration" element={<Administration />} />
              <Route path="/safety-monitor" element={<SafetyMonitor hotelData={currentHotel} />} />
            
              <Route 
                path="/guests/:guestId" 
                element={
                  <div className="p-6">
                    <h2 className="text-2xl mb-4" style={{ color: 'var(--foreground)' }}>Guest Details</h2>
                    <p style={{ color: 'var(--muted-foreground)' }}>Coming soon...</p>
                  </div>
                } 
              />
              <Route 
                path="/rooms/:roomNumber" 
                element={
                  <div className="p-6">
                    <h2 className="text-2xl mb-4" style={{ color: 'var(--foreground)' }}>Room Details</h2>
                    <p style={{ color: 'var(--muted-foreground)' }}>Coming soon...</p>
                  </div>
                } 
              />
              <Route 
                path="/reservations/:reservationId" 
                element={
                  <div className="p-6">
                    <h2 className="text-2xl mb-4" style={{ color: 'var(--foreground)' }}>Reservation Details</h2>
                    <p style={{ color: 'var(--muted-foreground)' }}>Coming soon...</p>
                  </div>
                } 
              />
              
              <Route 
                path="*" 
                element={
                  <div className="flex items-center justify-center py-20">
                    <div className="text-center space-y-4">
                      <h1 className="text-6xl" style={{ color: 'var(--gold-primary)' }}>404</h1>
                      <h2 className="text-2xl" style={{ color: 'var(--foreground)' }}>Page Not Found</h2>
                      <p style={{ color: 'var(--muted-foreground)' }}>
                        The page you're looking for doesn't exist.
                      </p>
                      <Button onClick={() => navigate('/dashboard')}>
                        Go to Dashboard
                      </Button>
                    </div>
                  </div>
                } 
              />
            </Routes>
          </Suspense>
        </div>
      </main>

      <footer className="border-t mt-auto" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-4" style={{ color: 'var(--muted-foreground)' }}>
              <span>© 2025 Aiyra</span>
              <span>•</span>
              <span>{currentHotel.location}</span>
              <span>•</span>
              <span>{currentHotel.rooms} Rooms</span>
            </div>
            <div className="flex items-center space-x-2">
              <div 
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: 'var(--success)' }}
              />
              <span style={{ color: 'var(--muted-foreground)' }}>System Online</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function AppRoutes() {
  const { isAuthenticated, isLoading } = useSimpleAuth();

  if (isLoading) {
    return <LoadingFallback message="Initializing Aiyra PMS..." fullScreen />;
  }

  return (
    <Suspense fallback={<LoadingFallback message="Loading..." fullScreen />}>
      {!isAuthenticated ? (
        <Routes>
          <Route path="*" element={<LoginScreen />} />
        </Routes>
      ) : (
        <AppLayout />
      )}
    </Suspense>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <SimpleAuthProvider>
        <ThemeProvider defaultTheme="light">
          <BrowserRouter>
            <AppRoutes />
            <Toaster />
          </BrowserRouter>
        </ThemeProvider>
      </SimpleAuthProvider>
    </Provider>
  );
}
