import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  Menu, 
  X,
  Home,
  Users,
  DollarSign,
  ClipboardCheck,
  BarChart3,
  Settings,
  LogOut,
  User
} from 'lucide-react';
import { navigationConfig } from '../routes';

const iconMap: Record<string, any> = {
  Home,
  Users,
  DollarSign,
  ClipboardCheck,
  BarChart3,
  Settings,
};

interface MobileMenuProps {
  currentUser: any;
  onLogout: () => void;
}

export function MobileMenu({ currentUser, onLogout }: MobileMenuProps) {
  const [open, setOpen] = React.useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (path: string) => {
    navigate(path);
    setOpen(false);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="md:hidden"
          style={{ color: 'var(--primary-foreground)' }}
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72" style={{ backgroundColor: 'var(--card)' }}>
        <SheetHeader>
          <SheetTitle style={{ color: 'var(--foreground)' }}>
            Navigation
          </SheetTitle>
        </SheetHeader>

        {/* User Profile */}
        <div className="mt-6 mb-4">
          <div className="flex items-center space-x-3 p-3 rounded-lg" style={{ backgroundColor: 'var(--surface-tertiary)' }}>
            <div 
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: 'var(--primary)' }}
            >
              <User className="h-5 w-5" style={{ color: 'var(--primary-foreground)' }} />
            </div>
            <div className="flex-1">
              <p className="font-medium" style={{ color: 'var(--foreground)' }}>
                {currentUser?.name}
              </p>
              <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                {currentUser?.role}
              </p>
            </div>
          </div>
        </div>

        <Separator className="my-4" />

        {/* Navigation Items */}
        <nav className="space-y-1">
          {navigationConfig.map((item) => {
            const Icon = iconMap[item.icon];
            const isActive = location.pathname === item.path;

            return (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.path)}
                className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all"
                style={{
                  backgroundColor: isActive ? 'var(--gold-light)' : 'transparent',
                  color: isActive ? 'var(--gold-primary)' : 'var(--foreground)',
                }}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <Separator className="my-4" />

        {/* Logout Button */}
        <Button
          variant="outline"
          className="w-full"
          onClick={() => {
            onLogout();
            setOpen(false);
          }}
          style={{
            borderColor: 'var(--border)',
            color: 'var(--foreground)',
          }}
        >
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>

        {/* Footer Info */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center justify-center space-x-2 text-xs" style={{ color: 'var(--muted-foreground)' }}>
            <div 
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ backgroundColor: 'var(--success)' }}
            ></div>
            <span>System Online</span>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
