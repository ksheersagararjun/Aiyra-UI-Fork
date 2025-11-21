import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { checkInGuest } from '../store/slices/guestsSlice';
import { assignGuestToRoom, updateRoomStatus, updateHousekeepingStatus } from '../store/slices/roomsSlice';
import { incrementOccupancy, updateRevenue, updateADR } from '../store/slices/dashboardSlice';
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
  Scan,
  Percent,
  Edit
} from 'lucide-react';

interface CheckInFlowProps {
  isOpen: boolean;
  onClose: () => void;
  selectedRoom: any;
  onCheckInComplete: (guestData: any, roomNumber: string) => void;
}

export default function CheckInFlow({ isOpen, onClose, selectedRoom, onCheckInComplete }: CheckInFlowProps) {
  // Redux hooks
  const dispatch = useAppDispatch();
  const rooms = useAppSelector(state => state.rooms.rooms);
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Enhanced guest details state with detailed address
  const [guestData, setGuestData] = useState({
    fullName: '',
    phone: '',
    email: '',
    // Detailed address fields
    streetAddress: '',
    aptSuite: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    numberOfNights: 1,
    specialRequests: ''
  });

  // Enhanced payment details state
  const [paymentData, setPaymentData] = useState({
    method: 'card',
    cardholderName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    saveCard: false
  });

  // Enhanced pricing with discounts and manual rate adjustment
  const [pricingData, setPricingData] = useState({
    baseRate: 160, // Default rate
    customRate: 160, // Manual adjustment
    isCustomRate: false,
    discounts: {
      senior: false,
      veteran: false,
      aaa: false
    },
    discountPercentages: {
      senior: 15,
      veteran: 12,
      aaa: 10
    }
  });

  // Calculate final rate with discounts
  const calculateFinalRate = () => {
    let rate = pricingData.isCustomRate ? pricingData.customRate : pricingData.baseRate;
    
    // Apply active discounts
    const activeDiscounts = Object.entries(pricingData.discounts)
      .filter(([_, active]) => active)
      .map(([type]) => pricingData.discountPercentages[type as keyof typeof pricingData.discountPercentages]);
    
    if (activeDiscounts.length > 0) {
      // Apply highest discount only
      const maxDiscount = Math.max(...activeDiscounts);
      rate = rate * (1 - maxDiscount / 100);
    }
    
    return Math.round(rate);
  };

  const finalRate = calculateFinalRate();
  const totalAmount = guestData.numberOfNights * finalRate;

  useEffect(() => {
    if (isOpen) {
      setCurrentStep(1);
      setGuestData({
        fullName: '',
        phone: '',
        email: '',
        streetAddress: '',
        aptSuite: '',
        city: '',
        state: '',
        zipCode: '',
        country: '',
        numberOfNights: 1,
        specialRequests: ''
      });
      setPaymentData({
        method: 'card',
        cardholderName: '',
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        saveCard: false
      });
      setPricingData({
        baseRate: 160,
        customRate: 160,
        isCustomRate: false,
        discounts: {
          senior: false,
          veteran: false,
          aaa: false
        },
        discountPercentages: {
          senior: 15,
          veteran: 12,
          aaa: 10
        }
      });
    }
  }, [isOpen]);

  const handleGuestDataChange = (field: string, value: string | number) => {
    setGuestData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePaymentDataChange = (field: string, value: string | boolean) => {
    setPaymentData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleDiscountChange = (discountType: keyof typeof pricingData.discounts, checked: boolean) => {
    setPricingData(prev => ({
      ...prev,
      discounts: {
        ...prev.discounts,
        [discountType]: checked
      }
    }));
  };

  const handleCustomRateChange = (value: string) => {
    const numValue = parseFloat(value) || 0;
    setPricingData(prev => ({
      ...prev,
      customRate: numValue,
      isCustomRate: numValue !== prev.baseRate
    }));
  };

  const validateGuestDetails = () => {
    if (!guestData.fullName.trim()) {
      toast.error('Please enter guest name');
      return false;
    }
    if (!guestData.phone.trim()) {
      toast.error('Please enter phone number');
      return false;
    }
    if (!guestData.email.trim()) {
      toast.error('Please enter email address');
      return false;
    }
    return true;
  };

  const validatePaymentDetails = () => {
    if (paymentData.method === 'card') {
      if (!paymentData.cardholderName.trim()) {
        toast.error('Please enter cardholder name');
        return false;
      }
      if (!paymentData.cardNumber.trim()) {
        toast.error('Please enter card number');
        return false;
      }
      if (!paymentData.expiryDate.trim()) {
        toast.error('Please enter expiry date');
        return false;
      }
      if (!paymentData.cvv.trim()) {
        toast.error('Please enter CVV');
        return false;
      }
    }
    return true;
  };

  const handleNextStep = () => {
    if (currentStep === 2 && !validateGuestDetails()) return;
    if (currentStep === 3 && !validatePaymentDetails()) return;
    
    setCurrentStep(prev => prev + 1);
  };

  const handlePreviousStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleProcessPayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    setCurrentStep(4);
    toast.success('Payment processed successfully!');
  };

  const handleCompleteCheckIn = async () => {
    setIsProcessing(true);
    
    // Simulate check-in processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const guestId = `guest-${Date.now()}`;
    const checkInDate = new Date().toISOString().split('T')[0];
    const checkOutDate = new Date(Date.now() + guestData.numberOfNights * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    
    const guest = {
      id: guestId,
      name: guestData.fullName,
      email: guestData.email,
      phone: guestData.phone,
      roomNumber: selectedRoom?.number,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      address: `${guestData.streetAddress}${guestData.aptSuite ? ', ' + guestData.aptSuite : ''}, ${guestData.city}, ${guestData.state} ${guestData.zipCode}, ${guestData.country}`,
      specialRequests: guestData.specialRequests,
      status: 'checked-in' as const,
      totalAmount,
      finalRate,
      paymentMethod: paymentData.method,
      appliedDiscounts: Object.entries(pricingData.discounts)
        .filter(([_, active]) => active)
        .map(([type, _]) => type),
    };

    // Dispatch Redux actions to update entire system
    dispatch(checkInGuest(guest));
    dispatch(assignGuestToRoom({ roomNumber: selectedRoom?.number, guestId }));
    dispatch(updateRoomStatus({ roomNumber: selectedRoom?.number, status: 'occupied' }));
    dispatch(incrementOccupancy());
    dispatch(updateRevenue(totalAmount));
    
    // Create reservation record
    dispatch(addReservation({
      id: `reservation-${Date.now()}`,
      guestName: guestData.fullName,
      guestEmail: guestData.email,
      guestPhone: guestData.phone,
      roomNumber: selectedRoom?.number,
      roomType: selectedRoom?.type || 'Standard Room',
      checkIn: checkInDate,
      checkOut: checkOutDate,
      status: 'checked-in',
      numberOfGuests: 1,
      specialRequests: guestData.specialRequests,
      totalAmount,
      source: 'Walk-in',
      createdAt: new Date().toISOString(),
    }));
    
    // Create housekeeping task for checkout
    dispatch(addTask({
      id: `task-${Date.now()}`,
      roomNumber: selectedRoom?.number,
      status: 'clean',
      priority: 'medium',
      assignedTo: undefined,
      estimatedTime: 30,
      notes: `Guest: ${guestData.fullName} - Check-out: ${checkOutDate}`,
      createdAt: new Date().toISOString(),
    }));
    
    // Add audit log
    dispatch(addAuditLog({
      user: 'Front Desk Agent',
      action: 'Check-In',
      module: 'Front Desk',
      details: `Checked in ${guestData.fullName} to Room ${selectedRoom?.number}`,
    }));
    
    // Also call the onCheckInComplete callback for FrontDesk component (backward compatibility)
    if (onCheckInComplete) {
      onCheckInComplete(guest, selectedRoom?.number);
    }
    
    setIsProcessing(false);
    onClose();
    toast.success(`${guestData.fullName} has been checked into Room ${selectedRoom?.number}!`);
    
    // Reset form
    setCurrentStep(1);
    setGuestData({
      fullName: '',
      phone: '',
      email: '',
      streetAddress: '',
      aptSuite: '',
      city: '',
      state: '',
      zipCode: '',
      country: '',
      numberOfNights: 1,
      specialRequests: ''
    });
    setPaymentData({
      method: 'card',
      cardholderName: '',
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      saveCard: false
    });
  };

  // Mock scan functions
  const handleScanID = () => {
    toast.info('ID Scanner activated', {
      description: 'Scan guest ID to auto-fill information'
    });
    // Simulate auto-filling some data
    setTimeout(() => {
      setGuestData(prev => ({
        ...prev,
        fullName: 'John Doe',
        streetAddress: '123 Main Street',
        city: 'New York',
        state: 'NY',
        zipCode: '10001'
      }));
      toast.success('ID information captured successfully');
    }, 2000);
  };

  const handleScanCard = () => {
    toast.info('Card Scanner activated', {
      description: 'Scan credit/debit card to save on file'
    });
    // Simulate card scanning
    setTimeout(() => {
      setPaymentData(prev => ({
        ...prev,
        cardNumber: '**** **** **** 1234',
        cardholderName: guestData.fullName || 'John Doe',
        expiryDate: '12/26'
      }));
      toast.success('Card information captured and saved');
    }, 2000);
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 1: return 'Select Room';
      case 2: return 'Guest Details';
      case 3: return 'Payment Information';
      case 4: return 'Confirmation';
      default: return 'Check-In';
    }
  };

  const getStepDescription = () => {
    switch (currentStep) {
      case 1: return `Review room details for Room ${selectedRoom?.number} and confirm selection`;
      case 2: return 'Enter guest information and stay preferences';
      case 3: return 'Complete payment information to secure the booking';
      case 4: return 'Review booking details and complete the check-in process';
      default: return 'Complete the guest check-in process';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl" style={{ backgroundColor: '#FFFFFF' }}>
        <DialogHeader className="pb-6">
          <DialogTitle className="flex items-center space-x-3" style={{ color: '#1F2937' }}>
            <div 
              className="p-2 rounded-lg"
              style={{ backgroundColor: '#3B82F6' }}
            >
              <User className="h-5 w-5 text-white" />
            </div>
            <span>{getStepTitle()}</span>
          </DialogTitle>
          <DialogDescription style={{ color: '#6B7280' }}>
            {getStepDescription()}
          </DialogDescription>
          
          {/* Progress Indicator */}
          <div className="flex items-center space-x-2 mt-4">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div 
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                    currentStep >= step 
                      ? 'text-white shadow-soft' 
                      : 'border-2 text-gray-400'
                  }`}
                  style={{
                    backgroundColor: currentStep >= step ? '#3B82F6' : 'transparent',
                    borderColor: currentStep >= step ? '#3B82F6' : '#E5E7EB'
                  }}
                >
                  {currentStep > step ? <CheckCircle className="h-4 w-4" /> : step}
                </div>
                {step < 4 && (
                  <div 
                    className="w-12 h-0.5 ml-2"
                    style={{ 
                      backgroundColor: currentStep > step ? '#3B82F6' : '#E5E7EB' 
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </DialogHeader>

        {/* Step 1: Room Selection */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div 
              className="p-6 rounded-xl border"
              style={{ backgroundColor: '#EFF6FF', borderColor: '#DBEAFE' }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-lg" style={{ color: '#1E3A8A' }}>
                    Room {selectedRoom?.number}
                  </h3>
                  <p style={{ color: '#6B7280' }}>{selectedRoom?.type}</p>
                </div>
                <Badge 
                  className="text-white"
                  style={{ backgroundColor: '#10B981' }}
                >
                  Available
                </Badge>
              </div>
              
              {/* Manual Rate Adjustment */}
              <div className="mt-4 p-4 rounded-lg" style={{ backgroundColor: '#FFFFFF', border: '1px solid #DBEAFE' }}>
                <div className="flex items-center justify-between mb-3">
                  <Label className="flex items-center space-x-2">
                    <DollarSign className="h-4 w-4" style={{ color: '#6B7280' }} />
                    <span>Room Rate</span>
                  </Label>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPricingData(prev => ({ ...prev, isCustomRate: !prev.isCustomRate }))}
                    className="rounded-lg"
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    {pricingData.isCustomRate ? 'Use Default' : 'Custom Rate'}
                  </Button>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm" style={{ color: '#6B7280' }}>Default Rate</Label>
                    <div className="text-lg font-semibold" style={{ color: '#1F2937' }}>
                      ${pricingData.baseRate}/night
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm" style={{ color: '#6B7280' }}>
                      {pricingData.isCustomRate ? 'Custom Rate' : 'Current Rate'}
                    </Label>
                    {pricingData.isCustomRate ? (
                      <Input
                        type="number"
                        value={pricingData.customRate}
                        onChange={(e) => handleCustomRateChange(e.target.value)}
                        className="mt-1 rounded-lg"
                        style={{ border: '1px solid #E5E7EB' }}
                      />
                    ) : (
                      <div className="text-lg font-semibold" style={{ color: '#3B82F6' }}>
                        ${finalRate}/night
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span style={{ color: '#6B7280' }}>Floor:</span>
                  <span className="ml-2 font-medium" style={{ color: '#1F2937' }}>
                    {selectedRoom?.floor}
                  </span>
                </div>
                <div>
                  <span style={{ color: '#6B7280' }}>Max Occupancy:</span>
                  <span className="ml-2 font-medium" style={{ color: '#1F2937' }}>
                    {selectedRoom?.maxOccupancy || 2} guests
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3">
              <Button 
                variant="outline" 
                onClick={onClose}
                className="rounded-lg"
                style={{ borderColor: '#E5E7EB' }}
              >
                Cancel
              </Button>
              <Button 
                onClick={handleNextStep}
                className="rounded-lg"
                style={{ backgroundColor: '#3B82F6', color: '#FFFFFF' }}
              >
                Continue with Room {selectedRoom?.number}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Enhanced Guest Details */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="flex items-center space-x-2">
                  <User className="h-4 w-4" style={{ color: '#6B7280' }} />
                  <span>Full Name *</span>
                </Label>
                <div className="flex mt-2 space-x-2">
                  <Input
                    value={guestData.fullName}
                    onChange={(e) => handleGuestDataChange('fullName', e.target.value)}
                    placeholder="Enter guest's full name"
                    className="rounded-lg flex-1"
                    style={{ border: '1px solid #E5E7EB' }}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleScanID}
                    className="rounded-lg"
                    style={{ borderColor: '#E5E7EB' }}
                  >
                    <Scan className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div>
                <Label className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" style={{ color: '#6B7280' }} />
                  <span>Phone Number *</span>
                </Label>
                <Input
                  value={guestData.phone}
                  onChange={(e) => handleGuestDataChange('phone', e.target.value)}
                  placeholder="+1 (555) 123-4567"
                  className="mt-2 rounded-lg"
                  style={{ border: '1px solid #E5E7EB' }}
                />
              </div>
            </div>

            <div>
              <Label className="flex items-center space-x-2">
                <Mail className="h-4 w-4" style={{ color: '#6B7280' }} />
                <span>Email Address *</span>
              </Label>
              <Input
                type="email"
                value={guestData.email}
                onChange={(e) => handleGuestDataChange('email', e.target.value)}
                placeholder="guest@example.com"
                className="mt-2 rounded-lg"
                style={{ border: '1px solid #E5E7EB' }}
              />
            </div>

            {/* Enhanced Address Fields */}
            <div>
              <Label className="flex items-center space-x-2 mb-3">
                <MapPin className="h-4 w-4" style={{ color: '#6B7280' }} />
                <span>Residential Address</span>
              </Label>
              
              <div className="space-y-3">
                <Input
                  value={guestData.streetAddress}
                  onChange={(e) => handleGuestDataChange('streetAddress', e.target.value)}
                  placeholder="Street address"
                  className="rounded-lg"
                  style={{ border: '1px solid #E5E7EB' }}
                />
                
                <Input
                  value={guestData.aptSuite}
                  onChange={(e) => handleGuestDataChange('aptSuite', e.target.value)}
                  placeholder="Apt/Suite (optional)"
                  className="rounded-lg"
                  style={{ border: '1px solid #E5E7EB' }}
                />
                
                <div className="grid grid-cols-3 gap-3">
                  <Input
                    value={guestData.city}
                    onChange={(e) => handleGuestDataChange('city', e.target.value)}
                    placeholder="City"
                    className="rounded-lg"
                    style={{ border: '1px solid #E5E7EB' }}
                  />
                  <Input
                    value={guestData.state}
                    onChange={(e) => handleGuestDataChange('state', e.target.value)}
                    placeholder="State"
                    className="rounded-lg"
                    style={{ border: '1px solid #E5E7EB' }}
                  />
                  <Input
                    value={guestData.zipCode}
                    onChange={(e) => handleGuestDataChange('zipCode', e.target.value)}
                    placeholder="Zip Code"
                    className="rounded-lg"
                    style={{ border: '1px solid #E5E7EB' }}
                  />
                </div>
                
                <Select 
                  value={guestData.country} 
                  onValueChange={(value) => handleGuestDataChange('country', value)}
                >
                  <SelectTrigger className="rounded-lg" style={{ border: '1px solid #E5E7EB' }}>
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="us">United States</SelectItem>
                    <SelectItem value="ca">Canada</SelectItem>
                    <SelectItem value="uk">United Kingdom</SelectItem>
                    <SelectItem value="au">Australia</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Discount Options */}
            <div 
              className="p-4 rounded-lg"
              style={{ backgroundColor: '#F1F5F9', border: '1px solid #E5E7EB' }}
            >
              <Label className="flex items-center space-x-2 mb-3">
                <Percent className="h-4 w-4" style={{ color: '#6B7280' }} />
                <span>Available Discounts</span>
              </Label>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="senior"
                    checked={pricingData.discounts.senior}
                    onCheckedChange={(checked) => handleDiscountChange('senior', checked === true)}
                  />
                  <Label htmlFor="senior" className="text-sm">
                    Senior Discount ({pricingData.discountPercentages.senior}%)
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="veteran"
                    checked={pricingData.discounts.veteran}
                    onCheckedChange={(checked) => handleDiscountChange('veteran', checked === true)}
                  />
                  <Label htmlFor="veteran" className="text-sm">
                    Veteran Discount ({pricingData.discountPercentages.veteran}%)
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="aaa"
                    checked={pricingData.discounts.aaa}
                    onCheckedChange={(checked) => handleDiscountChange('aaa', checked === true)}
                  />
                  <Label htmlFor="aaa" className="text-sm">
                    AAA Discount ({pricingData.discountPercentages.aaa}%)
                  </Label>
                </div>
              </div>
            </div>

            {/* Stay Duration and Pricing */}
            <div 
              className="p-4 rounded-lg"
              style={{ backgroundColor: '#F1F5F9', border: '1px solid #E5E7EB' }}
            >
              <Label className="flex items-center space-x-2 mb-3">
                <Calendar className="h-4 w-4" style={{ color: '#6B7280' }} />
                <span>Stay Duration</span>
              </Label>
              <div className="flex items-center space-x-4">
                <div>
                  <Label className="text-sm" style={{ color: '#6B7280' }}>Number of Nights</Label>
                  <Select 
                    value={guestData.numberOfNights.toString()} 
                    onValueChange={(value) => handleGuestDataChange('numberOfNights', parseInt(value))}
                  >
                    <SelectTrigger className="mt-1 w-32 rounded-lg" style={{ border: '1px solid #E5E7EB' }}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6, 7, 14, 21, 30].map(nights => (
                        <SelectItem key={nights} value={nights.toString()}>
                          {nights} {nights === 1 ? 'night' : 'nights'}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex-1">
                  <div className="text-right">
                    <div className="text-sm" style={{ color: '#6B7280' }}>Total Amount</div>
                    <div className="text-2xl font-bold" style={{ color: '#3B82F6' }}>
                      ${totalAmount}
                    </div>
                    <div className="text-xs" style={{ color: '#6B7280' }}>
                      {guestData.numberOfNights} × ${finalRate}/night
                      {finalRate !== pricingData.baseRate && (
                        <span> (${pricingData.baseRate} base rate)</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <Label>Special Requests</Label>
              <Textarea
                value={guestData.specialRequests}
                onChange={(e) => handleGuestDataChange('specialRequests', e.target.value)}
                placeholder="Any special requests or notes..."
                rows={2}
                className="mt-2 rounded-lg"
                style={{ border: '1px solid #E5E7EB' }}
              />
            </div>

            <div className="flex justify-between space-x-3">
              <Button 
                variant="outline" 
                onClick={handlePreviousStep}
                className="rounded-lg"
                style={{ borderColor: '#E5E7EB' }}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <Button 
                onClick={handleNextStep}
                className="rounded-lg"
                style={{ backgroundColor: '#3B82F6', color: '#FFFFFF' }}
              >
                Continue to Payment
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Enhanced Payment */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div>
              <Label>Payment Method</Label>
              <Select 
                value={paymentData.method} 
                onValueChange={(value) => handlePaymentDataChange('method', value)}
              >
                <SelectTrigger className="mt-2 rounded-lg" style={{ border: '1px solid #E5E7EB' }}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="card">Credit/Debit Card</SelectItem>
                  <SelectItem value="cash">Cash</SelectItem>
                  <SelectItem value="check">Check</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {paymentData.method === 'card' && (
              <div className="space-y-4">
                <div>
                  <Label>Cardholder Name</Label>
                  <Input
                    value={paymentData.cardholderName}
                    onChange={(e) => handlePaymentDataChange('cardholderName', e.target.value)}
                    placeholder="Name as it appears on card"
                    className="mt-2 rounded-lg"
                    style={{ border: '1px solid #E5E7EB' }}
                  />
                </div>

                <div>
                  <Label>Card Number</Label>
                  <div className="flex mt-2 space-x-2">
                    <Input
                      value={paymentData.cardNumber}
                      onChange={(e) => handlePaymentDataChange('cardNumber', e.target.value)}
                      placeholder="1234 5678 9012 3456"
                      className="rounded-lg flex-1"
                      style={{ border: '1px solid #E5E7EB' }}
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleScanCard}
                      className="rounded-lg"
                      style={{ borderColor: '#E5E7EB' }}
                    >
                      <Scan className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Expiry Date</Label>
                    <Input
                      value={paymentData.expiryDate}
                      onChange={(e) => handlePaymentDataChange('expiryDate', e.target.value)}
                      placeholder="MM/YY"
                      className="mt-2 rounded-lg"
                      style={{ border: '1px solid #E5E7EB' }}
                    />
                  </div>
                  <div>
                    <Label>CVV</Label>
                    <Input
                      value={paymentData.cvv}
                      onChange={(e) => handlePaymentDataChange('cvv', e.target.value)}
                      placeholder="123"
                      className="mt-2 rounded-lg"
                      style={{ border: '1px solid #E5E7EB' }}
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="saveCard"
                    checked={paymentData.saveCard}
                    onCheckedChange={(checked) => handlePaymentDataChange('saveCard', checked === true)}
                  />
                  <Label htmlFor="saveCard" className="text-sm">
                    Save card on file for future bookings
                  </Label>
                </div>
              </div>
            )}

            {paymentData.method === 'cash' && (
              <div 
                className="p-4 rounded-lg text-center"
                style={{ backgroundColor: '#FEF3C7', border: '1px solid #FDE68A' }}
              >
                <p style={{ color: '#92400E' }}>
                  Cash payment will be collected at the front desk
                </p>
              </div>
            )}

            {paymentData.method === 'check' && (
              <div 
                className="p-4 rounded-lg text-center"
                style={{ backgroundColor: '#EFF6FF', border: '1px solid #DBEAFE' }}
              >
                <p style={{ color: '#1E3A8A' }}>
                  Check payment will be processed at the front desk
                </p>
              </div>
            )}

            <div 
              className="p-6 rounded-xl"
              style={{ backgroundColor: '#F1F5F9', border: '1px solid #E5E7EB' }}
            >
              <h3 className="font-semibold mb-4" style={{ color: '#1F2937' }}>Payment Summary</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span style={{ color: '#6B7280' }}>Room {selectedRoom?.number} × {guestData.numberOfNights} nights</span>
                  <span style={{ color: '#1F2937' }}>${guestData.numberOfNights * pricingData.baseRate}</span>
                </div>
                
                {/* Show discounts */}
                {Object.entries(pricingData.discounts).map(([type, active]) => {
                  if (!active) return null;
                  const key = type as keyof typeof pricingData.discountPercentages;
                  const discount = (guestData.numberOfNights * pricingData.baseRate) * (pricingData.discountPercentages[key] / 100);
                  return (
                    <div key={type} className="flex justify-between">
                      <span style={{ color: '#6B7280' }} className="capitalize">
                        {type} Discount ({pricingData.discountPercentages[key]}%)
                      </span>
                      <span style={{ color: '#10B981' }}>-${Math.round(discount)}</span>
                    </div>
                  );
                })}
                
                {/* Custom rate adjustment */}
                {pricingData.isCustomRate && (
                  <div className="flex justify-between">
                    <span style={{ color: '#6B7280' }}>Rate Adjustment</span>
                    <span style={{ color: pricingData.customRate < pricingData.baseRate ? '#10B981' : '#EF4444' }}>
                      {pricingData.customRate < pricingData.baseRate ? '-' : '+'}
                      ${Math.abs((pricingData.customRate - pricingData.baseRate) * guestData.numberOfNights)}
                    </span>
                  </div>
                )}
                
                <div className="flex justify-between">
                  <span style={{ color: '#6B7280' }}>Taxes & Fees</span>
                  <span style={{ color: '#1F2937' }}>$0</span>
                </div>
                <div 
                  className="border-t pt-2 flex justify-between font-bold"
                  style={{ borderColor: '#E5E7EB' }}
                >
                  <span style={{ color: '#1F2937' }}>Total Amount</span>
                  <span style={{ color: '#3B82F6' }}>${totalAmount}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-between space-x-3">
              <Button 
                variant="outline" 
                onClick={handlePreviousStep}
                className="rounded-lg"
                style={{ borderColor: '#E5E7EB' }}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <Button 
                onClick={handleProcessPayment}
                disabled={isProcessing}
                className="rounded-lg"
                style={{ backgroundColor: '#10B981', color: '#FFFFFF' }}
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard className="mr-2 h-4 w-4" />
                    Process Payment
                  </>
                )}
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: Enhanced Confirmation */}
        {currentStep === 4 && (
          <div className="space-y-6 text-center">
            <div 
              className="p-8 rounded-xl"
              style={{ backgroundColor: '#D1FAE5', border: '1px solid #A7F3D0' }}
            >
              <div 
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                style={{ backgroundColor: '#10B981' }}
              >
                <CheckCircle className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2" style={{ color: '#065F46' }}>
                Payment Successful!
              </h3>
              <p style={{ color: '#047857' }}>
                Ready to check in {guestData.fullName} to Room {selectedRoom?.number}
              </p>
            </div>

            <div 
              className="p-6 rounded-xl text-left"
              style={{ backgroundColor: '#F9FAFB', border: '1px solid #E5E7EB' }}
            >
              <h4 className="font-semibold mb-4" style={{ color: '#1F2937' }}>Check-in Summary</h4>
              <div className="space-y-2 text-sm">
                <div className="grid grid-cols-2 gap-4">
                  <span style={{ color: '#6B7280' }}>Guest Name:</span>
                  <span style={{ color: '#1F2937' }}>{guestData.fullName}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <span style={{ color: '#6B7280' }}>Room Number:</span>
                  <span style={{ color: '#1F2937' }}>{selectedRoom?.number}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <span style={{ color: '#6B7280' }}>Check-in Date:</span>
                  <span style={{ color: '#1F2937' }}>{new Date().toLocaleDateString()}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <span style={{ color: '#6B7280' }}>Check-out Date:</span>
                  <span style={{ color: '#1F2937' }}>
                    {new Date(Date.now() + guestData.numberOfNights * 24 * 60 * 60 * 1000).toLocaleDateString()}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <span style={{ color: '#6B7280' }}>Number of Nights:</span>
                  <span style={{ color: '#1F2937' }}>{guestData.numberOfNights}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <span style={{ color: '#6B7280' }}>Final Rate:</span>
                  <span style={{ color: '#1F2937' }}>${finalRate}/night</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <span style={{ color: '#6B7280' }}>Total Amount:</span>
                  <span style={{ color: '#1F2937' }} className="font-semibold">${totalAmount}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <span style={{ color: '#6B7280' }}>Payment Method:</span>
                  <span style={{ color: '#1F2937' }} className="capitalize">{paymentData.method}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-center space-x-4">
              <Button 
                variant="outline" 
                onClick={onClose}
                className="rounded-lg"
                style={{ borderColor: '#E5E7EB' }}
              >
                Cancel
              </Button>
              <Button 
                onClick={handleCompleteCheckIn}
                disabled={isProcessing}
                className="rounded-lg px-8"
                style={{ backgroundColor: '#3B82F6', color: '#FFFFFF' }}
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Checking In...
                  </>
                ) : (
                  <>
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Complete Check-In
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}