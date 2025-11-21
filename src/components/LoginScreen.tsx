import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { AiyraLogo } from './AiyraLogo';
import { useSimpleAuth, DEMO_USERS } from '../utils/SimpleAuthContext';
import { toast } from 'sonner';
import { User, Lock, Eye, EyeOff } from 'lucide-react';

export default function LoginScreen() {
  const { login, isLoading } = useSimpleAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      toast.error('Please enter email and password');
      return;
    }

    try {
      await login({ email, password });
      toast.success('Login successful!');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Login failed');
    }
  };

  // Quick login function for demo users
  const quickLogin = async (userEmail: string, userPassword: string) => {
    try {
      await login({ email: userEmail, password: userPassword });
      toast.success('Login successful!');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Login failed');
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: 'var(--background)' }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0" style={{ 
        background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.05), rgba(26, 35, 126, 0.05))'
      }}></div>
      
      {/* Login Card */}
      <div className="relative w-full max-w-md">
        <div 
          className="shadow-elevated border-0 backdrop-blur-sm rounded-2xl"
          style={{ 
            backgroundColor: 'var(--card)',
            border: '1px solid var(--border)'
          }}
        >
          <div className="text-center pb-8 pt-8 px-8">
            {/* Logo */}
            <div className="flex justify-center mb-6">
              <AiyraLogo size="xl" />
            </div>
            
            <h1 className="text-2xl font-bold tracking-tight mb-2" style={{ color: 'var(--foreground)' }}>
              Welcome to Aiyra
            </h1>
            <p className="font-medium" style={{ color: 'var(--muted-foreground)' }}>
              Luxury Hotel Management System
            </p>
          </div>
          
          <div className="space-y-6 px-8 pb-8">
            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>
                Email
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4" style={{ color: 'var(--muted-foreground)' }} />
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                  className="pl-10 h-12 rounded-lg transition-all"
                  style={{ 
                    border: '1px solid var(--border)',
                    backgroundColor: 'var(--input-background)'
                  }}
                />
              </div>
            </div>
            
            {/* Password Field */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4" style={{ color: 'var(--muted-foreground)' }} />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                  className="pl-10 pr-10 h-12 rounded-lg transition-all"
                  style={{ 
                    border: '1px solid var(--border)',
                    backgroundColor: 'var(--input-background)'
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 transition-colors"
                  style={{ color: 'var(--muted-foreground)' }}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            
            {/* Sign In Button */}
            <Button 
              onClick={handleLogin} 
              disabled={isLoading || !email || !password}
              className="w-full h-12 font-medium shadow-soft hover:shadow-card transition-all duration-200 rounded-lg"
              style={{
                backgroundColor: 'var(--gold-primary)',
                color: 'var(--primary-foreground)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--gold-dark)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--gold-primary)';
              }}
            >
              {isLoading ? 'Signing In...' : 'Sign In to Dashboard'}
            </Button>
            
            {/* Demo Users Quick Login */}
            <div 
              className="mt-6 p-4 rounded-lg"
              style={{ 
                backgroundColor: 'var(--surface-tertiary)',
                border: '1px solid var(--border)'
              }}
            >
              <p className="text-center text-sm font-medium mb-3" style={{ color: 'var(--gold-primary)' }}>
                Demo Accounts - Quick Login
              </p>
              <div className="grid grid-cols-1 gap-2">
                {DEMO_USERS.map((user) => (
                  <Button
                    key={user.email}
                    variant="outline"
                    size="sm"
                    onClick={() => quickLogin(user.email, user.password)}
                    disabled={isLoading}
                    className="text-xs h-9 rounded-lg"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    {user.firstName} {user.lastName}
                  </Button>
                ))}
              </div>
              <p className="text-xs text-center mt-3" style={{ color: 'var(--muted-foreground)' }}>
                Or use: admin@aiyra.com / admin123
              </p>
            </div>
            
            {/* Additional Links */}
            <div className="flex justify-center space-x-6 pt-4">
              <button className="text-xs transition-colors" style={{ color: 'var(--muted-foreground)' }}>
                Forgot Password?
              </button>
              <button className="text-xs transition-colors" style={{ color: 'var(--muted-foreground)' }}>
                Support
              </button>
            </div>
          </div>
        </div>
        
        {/* Version Info */}
        <div className="text-center mt-6">
          <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
            Aiyra v2.0 • Luxury & Secure
          </p>
        </div>
      </div>
    </div>
  );
}