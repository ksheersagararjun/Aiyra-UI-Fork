import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { FormField, FormErrorSummary } from '../FormField';
import { guestFormSchema, GuestFormData } from '../../utils/validationSchemas';
import { useAppDispatch } from '../../store/hooks';
import { addGuest } from '../../store/slices/guestsSlice';
import { addAuditLog } from '../../store/slices/auditSlice';
import { toast } from 'sonner';
import { User, Mail, Phone, MapPin, Save } from 'lucide-react';

/**
 * Example: Quick Add Guest Form
 * Demonstrates form validation with React Hook Form + Zod
 */

interface QuickAddGuestFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

export default function QuickAddGuestForm({ onSuccess, onCancel }: QuickAddGuestFormProps) {
  const dispatch = useAppDispatch();

  // Initialize form with validation
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    reset,
  } = useForm<GuestFormData>({
    resolver: zodResolver(guestFormSchema),
    mode: 'onChange', // Real-time validation
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      address: '',
      specialRequests: '',
    },
  });

  // Form submission handler
  const onSubmit = async (data: GuestFormData) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Create guest
      const guest = {
        id: `guest-${Date.now()}`,
        name: data.name,
        email: data.email,
        phone: data.phone,
        roomNumber: '', // Will be assigned later
        checkIn: '',
        checkOut: '',
        address: data.address,
        specialRequests: data.specialRequests,
        status: 'reserved' as const,
        totalAmount: 0,
      };

      // Dispatch to Redux
      dispatch(addGuest(guest));
      
      // Add audit log
      dispatch(addAuditLog({
        user: 'Front Desk Agent',
        action: 'Guest Added',
        module: 'Guests',
        details: `Added guest: ${data.name}`,
      }));

      // Show success message
      toast.success(`Guest ${data.name} has been added successfully!`);

      // Reset form
      reset();

      // Call success callback
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      toast.error('Failed to add guest. Please try again.');
    }
  };

  return (
    <Card style={{ backgroundColor: 'var(--card)' }}>
      <CardHeader>
        <CardTitle style={{ color: 'var(--foreground)' }}>
          Add New Guest
        </CardTitle>
      </CardHeader>

      <CardContent>
        {/* Error Summary */}
        {Object.keys(errors).length > 0 && (
          <FormErrorSummary errors={errors} />
        )}

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name Field */}
          <FormField
            name="name"
            label="Full Name"
            placeholder="John Doe"
            register={register}
            error={errors.name}
            required
            icon={<User className="h-4 w-4" />}
            showValidIcon
            autoComplete="name"
          />

          {/* Email Field */}
          <FormField
            name="email"
            label="Email Address"
            type="email"
            placeholder="john.doe@example.com"
            register={register}
            error={errors.email}
            required
            icon={<Mail className="h-4 w-4" />}
            showValidIcon
            autoComplete="email"
            helpText="We'll send booking confirmations to this email"
          />

          {/* Phone Field */}
          <FormField
            name="phone"
            label="Phone Number"
            type="tel"
            placeholder="+1 234 567 8900"
            register={register}
            error={errors.phone}
            required
            icon={<Phone className="h-4 w-4" />}
            showValidIcon
            autoComplete="tel"
            helpText="Include country code (e.g., +1)"
          />

          {/* Address Field (Optional) */}
          <FormField
            name="address"
            label="Address (Optional)"
            placeholder="123 Main Street, City, State, ZIP"
            register={register}
            error={errors.address}
            icon={<MapPin className="h-4 w-4" />}
            autoComplete="street-address"
          />

          {/* Special Requests (Optional) */}
          <FormField
            name="specialRequests"
            label="Special Requests (Optional)"
            type="textarea"
            placeholder="Any special accommodations or preferences..."
            rows={3}
            register={register}
            error={errors.specialRequests}
            helpText="Maximum 500 characters"
          />

          {/* Action Buttons */}
          <div className="flex justify-end gap-2 pt-4">
            {onCancel && (
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
            )}

            <Button
              type="submit"
              disabled={isSubmitting || !isValid}
              style={{
                backgroundColor: 'var(--gold-primary)',
                color: 'var(--primary)',
              }}
            >
              {isSubmitting ? (
                <>
                  <span className="animate-spin mr-2">⏳</span>
                  Adding...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Add Guest
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
