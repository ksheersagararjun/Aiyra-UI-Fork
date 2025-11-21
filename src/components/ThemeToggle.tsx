import { Sun, Moon, Monitor } from 'lucide-react';
import { useTheme } from '../utils/ThemeContext';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import type { ThemeToggleProps } from '../types/theme';

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  size = 'md',
  showLabel = false,
  className = '',
}) => {
  const { theme, setTheme, resolvedTheme } = useTheme();

  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-9 w-9',
    lg: 'h-10 w-10',
  };

  const iconSize = {
    sm: 16,
    md: 18,
    lg: 20,
  };

  const ThemeIcon = resolvedTheme === 'dark' ? Moon : Sun;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={`${sizeClasses[size]} ${className}`}
          aria-label="Toggle theme"
        >
          <ThemeIcon 
            size={iconSize[size]} 
            style={{ color: 'var(--gold-primary)' }}
          />
          {showLabel && (
            <span className="ml-2 text-sm">
              {theme === 'system' ? 'Auto' : theme === 'dark' ? 'Dark' : 'Light'}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme('light')}>
          <Sun className="mr-2 h-4 w-4" />
          <span>Light</span>
          {theme === 'light' && (
            <span className="ml-auto" style={{ color: 'var(--gold-primary)' }}>✓</span>
          )}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme('dark')}>
          <Moon className="mr-2 h-4 w-4" />
          <span>Dark</span>
          {theme === 'dark' && (
            <span className="ml-auto" style={{ color: 'var(--gold-primary)' }}>✓</span>
          )}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme('system')}>
          <Monitor className="mr-2 h-4 w-4" />
          <span>System</span>
          {theme === 'system' && (
            <span className="ml-auto" style={{ color: 'var(--gold-primary)' }}>✓</span>
          )}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export const SimpleThemeToggle: React.FC<ThemeToggleProps> = ({
  size = 'md',
  showLabel = false,
  className = '',
}) => {
  const { toggleTheme, resolvedTheme } = useTheme();

  const sizeClasses = {
    sm: 'h-8 w-8 p-1',
    md: 'h-9 w-9 p-2',
    lg: 'h-10 w-10 p-2',
  };

  const iconSize = {
    sm: 16,
    md: 18,
    lg: 20,
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className={`${sizeClasses[size]} ${className} transition-transform hover:scale-110`}
      aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {resolvedTheme === 'dark' ? (
        <>
          <Moon size={iconSize[size]} style={{ color: 'var(--gold-primary)' }} />
          {showLabel && <span className="ml-2 text-sm">Dark</span>}
        </>
      ) : (
        <>
          <Sun size={iconSize[size]} style={{ color: 'var(--gold-primary)' }} />
          {showLabel && <span className="ml-2 text-sm">Light</span>}
        </>
      )}
    </Button>
  );
};

export const HeaderThemeToggle: React.FC = () => {
  const { toggleTheme, resolvedTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative flex items-center justify-center w-9 h-9 rounded-lg transition-all duration-200 hover:scale-105"
      style={{
        backgroundColor: 'var(--surface-secondary)',
        border: '1px solid var(--border)',
      }}
      aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {resolvedTheme === 'dark' ? (
        <Moon size={18} style={{ color: 'var(--gold-primary)' }} />
      ) : (
        <Sun size={18} style={{ color: 'var(--gold-primary)' }} />
      )}
    </button>
  );
};

export default ThemeToggle;
