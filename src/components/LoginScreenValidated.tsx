import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { FormField, FormErrorSummary } from './FormField';
import { loginFormSchema, LoginFormData } from '../utils/validationSchemas';
import { AiyraLogo } from './AiyraLogo';
import { toast } from 'sonner';
import { Mail, Lock, Loader2, Building2, MapPin } from 'lucide-react';

interface LoginScreenValidatedProps {
  onLogin: (hotel: any, user: any) => void;
}

export default function LoginScreenValidated({ onLogin }: LoginScreenValidatedProps) {
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // Initialize React Hook Form with Zod validation
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    setError,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginFormSchema),
    mode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  // Mock hotel data
  const mockHotels = [
    {
      id: 'hotel-1',
      name: 'Grand Luxury Hotel',
      location: 'New York, NY',
      rooms: 50,
      type: 'Luxury Resort',
    },
    {
      id: 'hotel-2',
      name: 'Seaside Paradise Resort',
      location: 'Miami, FL',
      rooms: 75,
      type: 'Beach Resort',
    },
  ];

  const onSubmit = async (data: LoginFormData) => {
    setIsLoggingIn(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Demo credentials validation
      if (data.email === 'demo@aiyra.com' && data.password === 'demo123') {
        const selectedHotel = mockHotels[0];
        const user = {
          id: 'user-1',
          name: 'Admin User',
          email: data.email,
          role: 'Administrator',
          avatar: null,
        };
        
        toast.success('Login successful! Welcome back.');
        onLogin(selectedHotel, user);
      } else {
        // Invalid credentials
        setError('root', {
          type: 'manual',
          message: 'Invalid email or password. Try demo@aiyra.com / demo123',
        });
        toast.error('Login failed. Please check your credentials.');
      }
    } catch (error) {
      setError('root', {
        type: 'manual',
        message: 'An error occurred during login. Please try again.',
      });
      toast.error('An error occurred. Please try again.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: 'var(--background)' }}
    >
      <div className="w-full max-w-md">
        {/* Logo & Title */}
        <div className="text-center mb-8 space-y-4">
          <div className="flex justify-center">
            <AiyraLogo size="xl" />
          </div>
          <div>
            <h1 className="text-3xl" style={{ color: 'var(--foreground)' }}>
              Welcome to Aiyra
            </h1>
            <p className="text-sm mt-2" style={{ color: 'var(--muted-foreground)' }}>
              Property Management System
            </p>
          </div>
        </div>

        {/* Login Card */}
        <Card style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}>
          <CardHeader>
            <CardTitle style={{ color: 'var(--foreground)' }}>Sign In</CardTitle>
            <CardDescription style={{ color: 'var(--muted-foreground)' }}>
              Enter your credentials to access your hotel dashboard
            </CardDescription>
          </CardHeader>

          <CardContent>
            {/* Form Error Summary */}
            {errors.root && (
              <FormErrorSummary 
                errors={{ credentials: errors.root }} 
                title="Login Failed"
              />
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Email Field */}
              <FormField
                name="email"
                label="Email Address"
                type="email"
                placeholder="demo@aiyra.com"
                register={register}
                error={errors.email}
                required
                icon={<Mail className="h-4 w-4" />}
                autoComplete="email"
                showValidIcon
              />

              {/* Password Field */}
              <FormField
                name="password"
                label="Password"
                type="password"
                placeholder="Enter your password"
                register={register}
                error={errors.password}
                required
                icon={<Lock className="h-4 w-4" />}
                autoComplete="current-password"
                helpText="Demo password: demo123"
              />

              {/* Remember Me Checkbox */}
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="rememberMe"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                  aria-label="Remember me"
                />
                <Label
                  htmlFor="rememberMe"
                  className="text-sm cursor-pointer"
                  style={{ color: 'var(--foreground)' }}
                >
                  Remember me for 30 days
                </Label>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full"
                disabled={isLoggingIn}
                style={{
                  backgroundColor: 'var(--gold-primary)',
                  color: 'var(--primary)',
                }}
              >
                {isLoggingIn ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  'Sign In'
                )}
              </Button>

              {/* Forgot Password Link */}
              <div className="text-center">
                <a
                  href="#"
                  className="text-sm hover:underline"
                  style={{ color: 'var(--gold-primary)' }}
                  onClick={(e) => {
                    e.preventDefault();
                    toast.info('Password reset functionality coming soon!');
                  }}
                >
                  Forgot your password?
                </a>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Demo Credentials Info */}
        <Card className="mt-4" style={{ backgroundColor: 'rgba(212, 175, 55, 0.1)', borderColor: 'var(--gold-primary)' }}>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <p className="text-sm font-medium" style={{ color: 'var(--gold-primary)' }}>
                Demo Credentials
              </p>
              <div className="text-xs space-y-1" style={{ color: 'var(--muted-foreground)' }}>
                <p><strong>Email:</strong> demo@aiyra.com</p>
                <p><strong>Password:</strong> demo123</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Available Hotels */}
        <div className="mt-6 space-y-3">
          <p className="text-sm text-center" style={{ color: 'var(--muted-foreground)' }}>
            Available Properties
          </p>
          <div className="grid grid-cols-1 gap-2">
            {mockHotels.map((hotel) => (
              <Card 
                key={hotel.id}
                className="transition-all hover:shadow-md cursor-pointer"
                style={{ 
                  backgroundColor: 'var(--card)', 
                  borderColor: 'var(--border)',
                }}
              >
                <CardContent className="p-3">
                  <div className="flex items-start gap-3">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: 'var(--gold-primary)' }}
                    >
                      <Building2 className="h-5 w-5" style={{ color: 'var(--primary)' }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate" style={{ color: 'var(--foreground)' }}>
                        {hotel.name}
                      </p>
                      <div className="flex items-center gap-1 mt-1">
                        <MapPin className="h-3 w-3" style={{ color: 'var(--muted-foreground)' }} />
                        <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                          {hotel.location}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                        {hotel.rooms} Rooms
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-xs" style={{ color: 'var(--muted-foreground)' }}>
          <p>© 2025 Aiyra. All rights reserved.</p>
          <p className="mt-1">
            <a href="#" className="hover:underline" style={{ color: 'var(--gold-primary)' }}>Privacy Policy</a>
            {' · '}
            <a href="#" className="hover:underline" style={{ color: 'var(--gold-primary)' }}>Terms of Service</a>
          </p>
        </div>
      </div>
    </div>
  );
}
