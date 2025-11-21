# Form Validation Quick Start Guide
## React Hook Form + Zod in Aiyra PMS

**⏱️ 5-Minute Setup Guide**

---

## 🚀 Quick Start

### 1. Import Required Modules

```tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormField } from './components/FormField';
import { emailSchema, phoneSchema } from './utils/validationSchemas';
import { z } from 'zod';
```

### 2. Create Your Schema

```tsx
// Define validation rules
const myFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: emailSchema, // Reuse existing email validation
  phone: phoneSchema, // Reuse existing phone validation
  age: z.number().min(18, 'Must be 18 or older'),
});

// Infer TypeScript type
type MyFormData = z.infer<typeof myFormSchema>;
```

### 3. Initialize Form

```tsx
const {
  register,
  handleSubmit,
  formState: { errors },
} = useForm<MyFormData>({
  resolver: zodResolver(myFormSchema),
  mode: 'onChange', // Real-time validation
});
```

### 4. Create Form Fields

```tsx
<form onSubmit={handleSubmit(onSubmit)}>
  <FormField
    name="name"
    label="Full Name"
    register={register}
    error={errors.name}
    required
  />

  <FormField
    name="email"
    label="Email"
    type="email"
    register={register}
    error={errors.email}
    required
  />

  <button type="submit">Submit</button>
</form>
```

### 5. Handle Submission

```tsx
const onSubmit = (data: MyFormData) => {
  console.log('Valid data:', data);
  // Process form data
};
```

---

## 📋 Common Patterns

### Pattern 1: Simple Text Field

```tsx
<FormField
  name="username"
  label="Username"
  placeholder="Enter username"
  register={register}
  error={errors.username}
  required
/>
```

### Pattern 2: Email with Icon

```tsx
<FormField
  name="email"
  label="Email Address"
  type="email"
  icon={<Mail className="h-4 w-4" />}
  showValidIcon
  register={register}
  error={errors.email}
  required
/>
```

### Pattern 3: Phone with Help Text

```tsx
<FormField
  name="phone"
  label="Phone Number"
  type="tel"
  placeholder="+1 234 567 8900"
  icon={<Phone className="h-4 w-4" />}
  helpText="Include country code"
  register={register}
  error={errors.phone}
  required
/>
```

### Pattern 4: Number Input with Range

```tsx
<FormField
  name="age"
  label="Age"
  type="number"
  min={18}
  max={120}
  register={register}
  error={errors.age}
  required
/>
```

### Pattern 5: Textarea

```tsx
<FormField
  name="comments"
  label="Comments"
  type="textarea"
  rows={4}
  placeholder="Enter your comments..."
  helpText="Maximum 500 characters"
  register={register}
  error={errors.comments}
/>
```

### Pattern 6: Select Dropdown

```tsx
<FormField
  name="roomType"
  label="Room Type"
  type="select"
  options={[
    { value: 'standard', label: 'Standard Room' },
    { value: 'deluxe', label: 'Deluxe Suite' },
  ]}
  register={register}
  error={errors.roomType}
  required
/>
```

---

## 🎯 Validation Examples

### Required Field

```tsx
const schema = z.object({
  name: z.string().min(1, 'Name is required'),
});
```

### Email Validation

```tsx
import { emailSchema } from './utils/validationSchemas';

const schema = z.object({
  email: emailSchema,
});
```

### Phone with Country Code

```tsx
import { phoneSchema } from './utils/validationSchemas';

const schema = z.object({
  phone: phoneSchema,
});
```

### Min/Max Length

```tsx
const schema = z.object({
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .max(20, 'Username must be less than 20 characters'),
});
```

### Number Range

```tsx
const schema = z.object({
  age: z
    .number()
    .min(18, 'Must be at least 18')
    .max(120, 'Invalid age'),
});
```

### Optional Field

```tsx
const schema = z.object({
  middleName: z.string().optional(),
  website: z.string().url().optional(),
});
```

### Custom Regex Pattern

```tsx
const schema = z.object({
  zipCode: z
    .string()
    .regex(/^\d{5}(-\d{4})?$/, 'Invalid ZIP code format'),
});
```

### Matching Passwords

```tsx
const schema = z.object({
  password: z.string().min(6),
  confirmPassword: z.string(),
}).refine(
  (data) => data.password === data.confirmPassword,
  {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  }
);
```

### Date Validation

```tsx
const schema = z.object({
  checkIn: z.string(),
  checkOut: z.string(),
}).refine(
  (data) => new Date(data.checkOut) > new Date(data.checkIn),
  {
    message: 'Check-out must be after check-in',
    path: ['checkOut'],
  }
);
```

---

## 🎨 Styling Examples

### Error State

```tsx
<FormField
  name="email"
  label="Email"
  register={register}
  error={errors.email}
  // Red border + error icon + error message
/>
```

### Success State

```tsx
<FormField
  name="email"
  label="Email"
  register={register}
  error={errors.email}
  showValidIcon
  // Green border + checkmark when valid
/>
```

### With Icon

```tsx
<FormField
  name="email"
  label="Email"
  icon={<Mail className="h-4 w-4" />}
  register={register}
  error={errors.email}
/>
```

### Disabled State

```tsx
<FormField
  name="email"
  label="Email"
  disabled
  register={register}
  error={errors.email}
/>
```

---

## ⚡ Advanced Features

### Manual Validation Trigger

```tsx
const { trigger } = useForm();

// Validate specific field
await trigger('email');

// Validate multiple fields
await trigger(['email', 'password']);
```

### Set Custom Error

```tsx
const { setError } = useForm();

setError('email', {
  type: 'manual',
  message: 'This email is already registered',
});
```

### Clear Errors

```tsx
const { clearErrors } = useForm();

clearErrors('email'); // Clear specific field
clearErrors(); // Clear all errors
```

### Watch Field Values

```tsx
const { watch } = useForm();

const email = watch('email');
const allValues = watch();

console.log('Current email:', email);
```

### Reset Form

```tsx
const { reset } = useForm();

reset(); // Reset to default values
reset({ email: 'new@example.com' }); // Reset with new values
```

### Get Form Values

```tsx
const { getValues } = useForm();

const email = getValues('email');
const allValues = getValues();
```

---

## 🔧 Complete Example

```tsx
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FormField, FormErrorSummary } from './components/FormField';
import { Button } from './components/ui/button';
import { toast } from 'sonner';
import { Mail, Phone, User } from 'lucide-react';

// 1. Define schema
const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().regex(/^\+?[1-9]\d{9,14}$/, 'Invalid phone number'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

// 2. Create component
export function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    mode: 'onChange',
  });

  // 3. Handle submission
  const onSubmit = async (data: ContactFormData) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Form data:', data);
      toast.success('Message sent successfully!');
      reset();
    } catch (error) {
      toast.error('Failed to send message');
    }
  };

  // 4. Render form
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Error Summary */}
      <FormErrorSummary errors={errors} />

      {/* Fields */}
      <FormField
        name="name"
        label="Full Name"
        register={register}
        error={errors.name}
        icon={<User className="h-4 w-4" />}
        required
      />

      <FormField
        name="email"
        label="Email"
        type="email"
        register={register}
        error={errors.email}
        icon={<Mail className="h-4 w-4" />}
        showValidIcon
        required
      />

      <FormField
        name="phone"
        label="Phone"
        type="tel"
        register={register}
        error={errors.phone}
        icon={<Phone className="h-4 w-4" />}
        required
      />

      <FormField
        name="message"
        label="Message"
        type="textarea"
        rows={4}
        register={register}
        error={errors.message}
        required
      />

      {/* Submit Button */}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  );
}
```

---

## 📚 Cheat Sheet

### Import

```tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
```

### Schema

```tsx
const schema = z.object({
  field: z.string().min(1, 'Required'),
});
type FormData = z.infer<typeof schema>;
```

### Form Setup

```tsx
const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
  resolver: zodResolver(schema),
  mode: 'onChange',
});
```

### Field

```tsx
<FormField
  name="field"
  label="Label"
  register={register}
  error={errors.field}
  required
/>
```

### Submit

```tsx
<form onSubmit={handleSubmit(onSubmit)}>
  {/* fields */}
</form>

const onSubmit = (data: FormData) => {
  console.log(data);
};
```

---

## ✅ Best Practices

1. ✅ Always use TypeScript types
2. ✅ Provide clear error messages
3. ✅ Use appropriate input types
4. ✅ Add help text for complex fields
5. ✅ Show validation icons
6. ✅ Include error summary for accessibility
7. ✅ Test with screen readers
8. ✅ Use existing schemas from `validationSchemas.ts`

---

## 🐛 Common Issues

### Issue: Validation not working
**Solution:** Check that `resolver` is set correctly
```tsx
resolver: zodResolver(schema) // ✅
resolver: schema // ❌
```

### Issue: TypeScript errors
**Solution:** Infer type from schema
```tsx
type FormData = z.infer<typeof schema>; // ✅
type FormData = { ... }; // ❌
```

### Issue: Error not showing
**Solution:** Pass error to FormField
```tsx
error={errors.fieldName} // ✅
error={errors} // ❌
```

### Issue: Form submits with errors
**Solution:** Use `handleSubmit` wrapper
```tsx
onSubmit={handleSubmit(onSubmit)} // ✅
onSubmit={onSubmit} // ❌
```

---

## 📖 More Resources

- See `/docs/FORM-VALIDATION-SETUP.md` for complete documentation
- See `/components/examples/QuickAddGuestForm.tsx` for full example
- See `/components/CheckInFlowValidated.tsx` for advanced multi-step example
- See `/utils/validationSchemas.ts` for all available schemas

---

**Happy Coding! 🎉**
