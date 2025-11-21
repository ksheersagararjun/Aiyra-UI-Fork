import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Separator } from './ui/separator';
import { Progress } from './ui/progress';
import { FormField, FormErrorSummary, FormSection } from './FormField';
import { checkInFormSchema, CheckInFormData } from '../utils/validationSchemas';
import { useAppDispatch } from '../store/hooks';
import { checkInGuest } from '../store/slices/guestsSlice';
import { assignGuestToRoom, updateRoomStatus } from '../store/slices/roomsSlice';
import { incrementOccupancy, updateRevenue } from '../store/slices/dashboardSlice';
import { addReservation } from '../store/slices/reservationsSlice';
import { addTask } from '../store/slices/housekeepingSlice';
import { addAuditLog } from '../store/slices/auditSlice';
import { toast } from 'sonner';
import { 
  User,
  Phone,
  Mail,
  MapPin,
  Globe,
  Calendar,
  CreditCard,
  DollarSign,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  Loader2,
  Home,
  Building2,
  Hash,
  Shield
} from 'lucide-react';

interface CheckInFlowValidatedProps {
  isOpen: boolean;
  onClose: () => void;
  selectedRoom: any;
  onCheckInComplete?: (guestData: any, roomNumber: string) => void;
}

export default function CheckInFlowValidated({ 
  isOpen, 
  onClose, 
  selectedRoom, 
  onCheckInComplete 
}: CheckInFlowValidatedProps) {
  const dispatch = useAppDispatch();
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  // Initialize React Hook Form with Zod validation
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, touchedFields },
    watch,
    reset,
    trigger,
  } = useForm<CheckInFormData>({
    resolver: zodResolver(checkInFormSchema),
    mode: 'onChange', // Real-time validation
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      streetAddress: '',
      aptSuite: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'United States',
      numberOfNights: 1,
      numberOfGuests: 1,
      checkInDate: new Date().toISOString().split('T')[0],
      checkOutDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      cardNumber: '',
      cardName: '',
      expiryDate: '',
      cvv: '',
      specialRequests: '',
      idType: 'Passport',
      idNumber: '',
    },
  });

  // Watch form values for calculations
  const numberOfNights = watch('numberOfNights');
  const baseRate = selectedRoom?.rate || 200;
  const totalAmount = baseRate * numberOfNights;

  // Reset form when dialog opens
  useEffect(() => {
    if (isOpen) {
      reset();
      setCurrentStep(1);
    }
  }, [isOpen, reset]);

  // Step validation
  const validateStep = async (step: number): Promise<boolean> => {
    let fieldsToValidate: (keyof CheckInFormData)[] = [];

    switch (step) {
      case 1: // Guest Information
        fieldsToValidate = ['fullName', 'email', 'phone'];
        break;
      case 2: // Address & Stay Details
        fieldsToValidate = ['streetAddress', 'city', 'state', 'zipCode', 'country', 'numberOfNights', 'numberOfGuests'];
        break;
      case 3: // Payment
        fieldsToValidate = ['cardNumber', 'cardName', 'expiryDate', 'cvv'];
        break;
    }

    const result = await trigger(fieldsToValidate);
    return result;
  };

  // Handle next step
  const handleNextStep = async () => {
    const isStepValid = await validateStep(currentStep);
    
    if (isStepValid) {
      if (currentStep === 3) {
        // On last step, submit the form
        handleSubmit(onSubmit)();
      } else {
        setCurrentStep(currentStep + 1);
      }
    } else {
      toast.error('Please correct the errors before continuing');
    }
  };

  // Handle previous step
  const handlePrevStep = () => {
    setCurrentStep(currentStep - 1);
  };

  // Form submission
  const onSubmit = async (data: CheckInFormData) => {
    setIsProcessing(true);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const guestId = `guest-${Date.now()}`;
      
      const guest = {
        id: guestId,
        name: data.fullName,
        email: data.email,
        phone: data.phone,
        roomNumber: selectedRoom?.number,
        checkIn: data.checkInDate,
        checkOut: data.checkOutDate,
        address: `${data.streetAddress}${data.aptSuite ? ', ' + data.aptSuite : ''}, ${data.city}, ${data.state} ${data.zipCode}, ${data.country}`,
        specialRequests: data.specialRequests,
        status: 'checked-in' as const,
        totalAmount,
        finalRate: baseRate,
        paymentMethod: 'Credit Card',
      };

      // Dispatch Redux actions
      dispatch(checkInGuest(guest));
      dispatch(assignGuestToRoom({ roomNumber: selectedRoom?.number, guestId }));
      dispatch(updateRoomStatus({ roomNumber: selectedRoom?.number, status: 'occupied' }));
      dispatch(incrementOccupancy());
      dispatch(updateRevenue(totalAmount));
      
      dispatch(addReservation({
        id: `reservation-${Date.now()}`,
        guestName: data.fullName,
        guestEmail: data.email,
        guestPhone: data.phone,
        roomNumber: selectedRoom?.number,
        roomType: selectedRoom?.type || 'Standard Room',
        checkIn: data.checkInDate,
        checkOut: data.checkOutDate,
        status: 'checked-in',
        numberOfGuests: data.numberOfGuests,
        specialRequests: data.specialRequests,
        totalAmount,
        source: 'Walk-in',
        createdAt: new Date().toISOString(),
      }));
      
      dispatch(addTask({
        id: `task-${Date.now()}`,
        roomNumber: selectedRoom?.number,
        status: 'clean',
        priority: 'medium',
        estimatedTime: 30,
        notes: `Guest: ${data.fullName} - Check-out: ${data.checkOutDate}`,
        createdAt: new Date().toISOString(),
      }));
      
      dispatch(addAuditLog({
        user: 'Front Desk Agent',
        action: 'Check-In',
        module: 'Front Desk',
        details: `Checked in ${data.fullName} to Room ${selectedRoom?.number}`,
      }));
      
      if (onCheckInComplete) {
        onCheckInComplete(guest, selectedRoom?.number);
      }
      
      toast.success(`${data.fullName} has been checked into Room ${selectedRoom?.number}!`);
      onClose();
      
    } catch (error) {
      toast.error('An error occurred during check-in. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const steps = [
    { number: 1, title: 'Guest Info', icon: User },
    { number: 2, title: 'Details', icon: MapPin },
    { number: 3, title: 'Payment', icon: CreditCard },
    { number: 4, title: 'Complete', icon: CheckCircle },
  ];

  const progress = (currentStep / 4) * 100;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className="max-w-3xl max-h-[90vh] overflow-y-auto"
        style={{ backgroundColor: 'var(--card)' }}
      >
        <DialogHeader>
          <DialogTitle style={{ color: 'var(--foreground)' }}>
            Check-In Guest - Room {selectedRoom?.number}
          </DialogTitle>
          <DialogDescription style={{ color: 'var(--muted-foreground)' }}>
            Complete the guest check-in process
          </DialogDescription>
        </DialogHeader>

        {/* Progress Bar */}
        <div className="space-y-4">
          <Progress value={progress} className="h-2" />
          
          {/* Step Indicators */}
          <div className="flex justify-between">
            {steps.map((step) => {
              const StepIcon = step.icon;
              const isActive = currentStep === step.number;
              const isCompleted = currentStep > step.number;
              
              return (
                <div key={step.number} className="flex flex-col items-center flex-1">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
                    style={{
                      backgroundColor: isActive 
                        ? 'var(--gold-primary)' 
                        : isCompleted 
                          ? 'var(--success)' 
                          : 'var(--muted)',
                      color: isActive || isCompleted ? 'var(--primary)' : 'var(--muted-foreground)',
                    }}
                  >
                    <StepIcon className="h-5 w-5" />
                  </div>
                  <span 
                    className="text-xs mt-2"
                    style={{ 
                      color: isActive ? 'var(--gold-primary)' : 'var(--muted-foreground)' 
                    }}
                  >
                    {step.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <Separator />

        {/* Form Error Summary */}
        {Object.keys(errors).length > 0 && (
          <FormErrorSummary errors={errors} />
        )}

        {/* Form Steps */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          
          {/* Step 1: Guest Information */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-in fade-in-50 duration-300">
              <FormSection 
                title="Guest Information"
                description="Enter the primary guest's contact details"
              >
                <FormField
                  name="fullName"
                  label="Full Name"
                  placeholder="John Doe"
                  register={register}
                  error={errors.fullName}
                  required
                  icon={<User className="h-4 w-4" />}
                  showValidIcon
                  autoComplete="name"
                />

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
                  helpText="We'll send the confirmation to this email"
                />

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
                  helpText="Include country code (e.g., +1 for US)"
                />
              </FormSection>
            </div>
          )}

          {/* Step 2: Address & Stay Details */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-in fade-in-50 duration-300">
              <FormSection 
                title="Address Information"
                description="Guest's current address"
              >
                <FormField
                  name="streetAddress"
                  label="Street Address"
                  placeholder="123 Main Street"
                  register={register}
                  error={errors.streetAddress}
                  required
                  icon={<Home className="h-4 w-4" />}
                  autoComplete="street-address"
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    name="aptSuite"
                    label="Apt/Suite (Optional)"
                    placeholder="Apt 4B"
                    register={register}
                    error={errors.aptSuite}
                    icon={<Building2 className="h-4 w-4" />}
                  />

                  <FormField
                    name="city"
                    label="City"
                    placeholder="New York"
                    register={register}
                    error={errors.city}
                    required
                    autoComplete="address-level2"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <FormField
                    name="state"
                    label="State/Province"
                    placeholder="NY"
                    register={register}
                    error={errors.state}
                    required
                    autoComplete="address-level1"
                  />

                  <FormField
                    name="zipCode"
                    label="ZIP Code"
                    placeholder="10001"
                    register={register}
                    error={errors.zipCode}
                    required
                    icon={<Hash className="h-4 w-4" />}
                    autoComplete="postal-code"
                  />

                  <FormField
                    name="country"
                    label="Country"
                    placeholder="United States"
                    register={register}
                    error={errors.country}
                    required
                    icon={<Globe className="h-4 w-4" />}
                    autoComplete="country-name"
                  />
                </div>
              </FormSection>

              <Separator />

              <FormSection 
                title="Stay Details"
                description="Check-in and check-out information"
              >
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    name="checkInDate"
                    label="Check-In Date"
                    type="date"
                    register={register}
                    error={errors.checkInDate}
                    required
                    icon={<Calendar className="h-4 w-4" />}
                  />

                  <FormField
                    name="checkOutDate"
                    label="Check-Out Date"
                    type="date"
                    register={register}
                    error={errors.checkOutDate}
                    required
                    icon={<Calendar className="h-4 w-4" />}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    name="numberOfNights"
                    label="Number of Nights"
                    type="number"
                    min={1}
                    max={365}
                    register={register}
                    error={errors.numberOfNights}
                    required
                  />

                  <FormField
                    name="numberOfGuests"
                    label="Number of Guests"
                    type="number"
                    min={1}
                    max={10}
                    register={register}
                    error={errors.numberOfGuests}
                    required
                  />
                </div>

                <FormField
                  name="specialRequests"
                  label="Special Requests (Optional)"
                  type="textarea"
                  placeholder="Any special requests or preferences..."
                  rows={3}
                  register={register}
                  error={errors.specialRequests}
                  helpText="Maximum 500 characters"
                />
              </FormSection>
            </div>
          )}

          {/* Step 3: Payment */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-in fade-in-50 duration-300">
              <FormSection 
                title="Payment Information"
                description="Secure payment processing"
              >
                {/* Total Amount Display */}
                <Card style={{ backgroundColor: 'rgba(212, 175, 55, 0.1)', borderColor: 'var(--gold-primary)' }}>
                  <CardContent className="pt-6">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Total Amount</p>
                        <p className="text-3xl font-bold" style={{ color: 'var(--gold-primary)' }}>
                          ${totalAmount.toFixed(2)}
                        </p>
                        <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                          {numberOfNights} night{numberOfNights > 1 ? 's' : ''} × ${baseRate}/night
                        </p>
                      </div>
                      <DollarSign className="h-12 w-12" style={{ color: 'var(--gold-primary)' }} />
                    </div>
                  </CardContent>
                </Card>

                <FormField
                  name="cardNumber"
                  label="Card Number"
                  placeholder="1234 5678 9012 3456"
                  register={register}
                  error={errors.cardNumber}
                  required
                  icon={<CreditCard className="h-4 w-4" />}
                  autoComplete="cc-number"
                  helpText="We accept Visa, Mastercard, and American Express"
                />

                <FormField
                  name="cardName"
                  label="Cardholder Name"
                  placeholder="John Doe"
                  register={register}
                  error={errors.cardName}
                  required
                  icon={<User className="h-4 w-4" />}
                  autoComplete="cc-name"
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    name="expiryDate"
                    label="Expiry Date"
                    placeholder="MM/YY"
                    register={register}
                    error={errors.expiryDate}
                    required
                    autoComplete="cc-exp"
                    helpText="Format: MM/YY"
                  />

                  <FormField
                    name="cvv"
                    label="CVV"
                    placeholder="123"
                    register={register}
                    error={errors.cvv}
                    required
                    icon={<Shield className="h-4 w-4" />}
                    autoComplete="cc-csc"
                    helpText="3-4 digits on back"
                  />
                </div>
              </FormSection>
            </div>
          )}

          {/* Step 4: Success */}
          {currentStep === 4 && (
            <div className="text-center py-8 space-y-4 animate-in fade-in-50 duration-300">
              <div 
                className="w-20 h-20 rounded-full mx-auto flex items-center justify-center"
                style={{ backgroundColor: 'var(--success)' }}
              >
                <CheckCircle className="h-10 w-10" style={{ color: 'white' }} />
              </div>
              <h3 className="text-2xl" style={{ color: 'var(--foreground)' }}>
                Check-In Complete!
              </h3>
              <p style={{ color: 'var(--muted-foreground)' }}>
                Guest successfully checked into Room {selectedRoom?.number}
              </p>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
            <Button
              type="button"
              variant="outline"
              onClick={currentStep === 1 ? onClose : handlePrevStep}
              disabled={isProcessing}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              {currentStep === 1 ? 'Cancel' : 'Previous'}
            </Button>

            <Button
              type="button"
              onClick={handleNextStep}
              disabled={isProcessing}
              style={{
                backgroundColor: 'var(--gold-primary)',
                color: 'var(--primary)',
              }}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : currentStep === 3 ? (
                <>
                  Complete Check-In
                  <CheckCircle className="h-4 w-4 ml-2" />
                </>
              ) : (
                <>
                  Next
                  <ArrowRight className="h-4 w-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
