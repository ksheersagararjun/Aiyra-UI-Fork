import { Loader2 } from 'lucide-react';
import { AiyraLogo } from './AiyraLogo';

interface LoadingFallbackProps {
  message?: string;
  fullScreen?: boolean;
}

export default function LoadingFallback({ 
  message = 'Loading...', 
  fullScreen = false 
}: LoadingFallbackProps) {
  if (fullScreen) {
    return (
      <div 
        className="min-h-screen flex flex-col items-center justify-center"
        style={{ backgroundColor: 'var(--background)' }}
      >
        <div className="text-center space-y-6">
          <div className="flex justify-center mb-4">
            <AiyraLogo size="lg" />
          </div>
          
          <div className="flex justify-center">
            <Loader2 
              className="h-12 w-12 animate-spin" 
              style={{ color: 'var(--gold-primary)' }}
            />
          </div>
          
          <div>
            <p 
              className="text-lg"
              style={{ color: 'var(--foreground)' }}
            >
              {message}
            </p>
            <p 
              className="text-sm mt-2"
              style={{ color: 'var(--muted-foreground)' }}
            >
              Please wait while we prepare your experience
            </p>
          </div>
          
          <div className="w-64 mx-auto">
            <div 
              className="h-1 rounded-full overflow-hidden"
              style={{ backgroundColor: 'var(--border)' }}
            >
              <div 
                className="h-full animate-pulse"
                style={{ 
                  backgroundColor: 'var(--gold-primary)',
                  width: '60%',
                  animation: 'pulse 1.5s ease-in-out infinite'
                }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-12">
      <div className="text-center space-y-4">
        <Loader2 
          className="h-8 w-8 animate-spin mx-auto" 
          style={{ color: 'var(--gold-primary)' }}
        />
        <p style={{ color: 'var(--muted-foreground)' }}>{message}</p>
      </div>
    </div>
  );
}

export function ContentSkeleton() {
  return (
    <div className="space-y-4 p-6 animate-pulse">
      <div 
        className="h-8 rounded"
        style={{ backgroundColor: 'var(--border)', width: '40%' }}
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div 
            key={i}
            className="h-32 rounded-lg"
            style={{ backgroundColor: 'var(--border)' }}
          />
        ))}
      </div>
      <div 
        className="h-64 rounded-lg"
        style={{ backgroundColor: 'var(--border)' }}
      />
    </div>
  );
}
