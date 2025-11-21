import React from 'react';
import { UseFormRegister, FieldError, FieldValues, Path } from 'react-hook-form';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

/**
 * FormField Component Props
 */
interface FormFieldProps<TFieldValues extends FieldValues> {
  name: Path<TFieldValues>;
  label: string;
  type?: 'text' | 'email' | 'password' | 'tel' | 'number' | 'date' | 'textarea' | 'select';
  placeholder?: string;
  register: UseFormRegister<TFieldValues>;
  error?: FieldError;
  required?: boolean;
  disabled?: boolean;
  autoComplete?: string;
  options?: Array<{ value: string; label: string }>; // For select fields
  rows?: number; // For textarea
  helpText?: string;
  icon?: React.ReactNode;
  pattern?: string;
  min?: number;
  max?: number;
  step?: number;
  showValidIcon?: boolean; // Show green checkmark when valid
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

/**
 * Reusable Form Field Component with Validation
 * Fully accessible with ARIA attributes and screen-reader support
 */
export function FormField<TFieldValues extends FieldValues>({
  name,
  label,
  type = 'text',
  placeholder,
  register,
  error,
  required = false,
  disabled = false,
  autoComplete,
  options,
  rows = 4,
  helpText,
  icon,
  pattern,
  min,
  max,
  step,
  showValidIcon = false,
  onChange,
  onBlur,
}: FormFieldProps<TFieldValues>) {
  const fieldId = `field-${String(name)}`;
  const errorId = `${fieldId}-error`;
  const helpId = `${fieldId}-help`;
  const hasError = !!error;
  const isValid = !hasError && showValidIcon;

  // Base input props
  const baseProps = {
    id: fieldId,
    'aria-invalid': hasError,
    'aria-describedby': hasError ? errorId : helpText ? helpId : undefined,
    'aria-required': required,
    disabled,
    autoComplete,
    ...register(name, { 
      onChange, 
      onBlur,
      ...(type === 'number' && { valueAsNumber: true }),
    }),
  };

  return (
    <div className="space-y-2">
      {/* Label */}
      <Label 
        htmlFor={fieldId}
        className="flex items-center gap-1"
        style={{ color: hasError ? 'var(--error)' : 'var(--foreground)' }}
      >
        {label}
        {required && (
          <span 
            className="text-sm"
            style={{ color: 'var(--error)' }}
            aria-label="required"
          >
            *
          </span>
        )}
      </Label>

      {/* Input Field Container */}
      <div className="relative">
        {/* Icon (if provided) */}
        {icon && (
          <div 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none"
            style={{ color: hasError ? 'var(--error)' : 'var(--muted-foreground)' }}
          >
            {icon}
          </div>
        )}

        {/* Input/Textarea/Select */}
        {type === 'textarea' ? (
          <Textarea
            {...baseProps}
            placeholder={placeholder}
            rows={rows}
            className={`w-full ${hasError ? 'border-error' : ''} ${icon ? 'pl-10' : ''}`}
            style={{
              borderColor: hasError ? 'var(--error)' : isValid ? 'var(--success)' : undefined,
              backgroundColor: disabled ? 'var(--muted)' : undefined,
            }}
          />
        ) : type === 'select' && options ? (
          <Select
            disabled={disabled}
            {...(baseProps as any)}
          >
            <SelectTrigger
              className={`w-full ${hasError ? 'border-error' : ''} ${icon ? 'pl-10' : ''}`}
              style={{
                borderColor: hasError ? 'var(--error)' : isValid ? 'var(--success)' : undefined,
                backgroundColor: disabled ? 'var(--muted)' : undefined,
              }}
            >
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : (
          <Input
            {...baseProps}
            type={type}
            placeholder={placeholder}
            pattern={pattern}
            min={min}
            max={max}
            step={step}
            className={`w-full ${hasError ? 'border-error' : ''} ${icon ? 'pl-10' : ''} ${isValid || hasError ? 'pr-10' : ''}`}
            style={{
              borderColor: hasError ? 'var(--error)' : isValid ? 'var(--success)' : undefined,
              backgroundColor: disabled ? 'var(--muted)' : undefined,
            }}
          />
        )}

        {/* Validation Icons */}
        {(hasError || isValid) && type !== 'textarea' && type !== 'select' && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
            {hasError ? (
              <AlertCircle 
                className="h-5 w-5" 
                style={{ color: 'var(--error)' }}
                aria-hidden="true"
              />
            ) : (
              <CheckCircle2 
                className="h-5 w-5" 
                style={{ color: 'var(--success)' }}
                aria-hidden="true"
              />
            )}
          </div>
        )}
      </div>

      {/* Help Text */}
      {helpText && !hasError && (
        <p 
          id={helpId}
          className="text-sm"
          style={{ color: 'var(--muted-foreground)' }}
        >
          {helpText}
        </p>
      )}

      {/* Error Message */}
      {hasError && (
        <div 
          id={errorId}
          role="alert"
          aria-live="polite"
          className="flex items-start gap-2 text-sm animate-in fade-in-50 duration-200"
          style={{ color: 'var(--error)' }}
        >
          <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
          <span>{error.message}</span>
        </div>
      )}
    </div>
  );
}

/**
 * Form Error Summary Component
 * Displays all form errors at the top (accessibility best practice)
 */
interface FormErrorSummaryProps {
  errors: Record<string, unknown>;
  title?: string;
}

export function FormErrorSummary({ errors, title = 'Please correct the following errors:' }: FormErrorSummaryProps) {
  const errorEntries = Object.entries(errors).map(([field, err]) => {
    const msg = (err as any)?.message ?? (typeof err === 'string' ? err : undefined) ?? 'Invalid value';
    return [field, { message: String(msg) } as FieldError] as const;
  });
  
  if (errorEntries.length === 0) return null;

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="rounded-lg p-4 mb-6 border animate-in fade-in-50 duration-200"
      style={{
        backgroundColor: 'rgba(220, 38, 38, 0.1)',
        borderColor: 'var(--error)',
      }}
    >
      <div className="flex items-start gap-3">
        <AlertCircle 
          className="h-5 w-5 flex-shrink-0 mt-0.5" 
          style={{ color: 'var(--error)' }}
          aria-hidden="true"
        />
        <div className="flex-1">
          <h3 
            className="font-medium mb-2"
            style={{ color: 'var(--error)' }}
          >
            {title}
          </h3>
          <ul className="list-disc list-inside space-y-1 text-sm" style={{ color: 'var(--error)' }}>
            {errorEntries.map(([field, error]) => (
              <li key={field}>
                <a 
                  href={`#field-${field}`}
                  className="underline hover:no-underline focus:outline-none focus:ring-2 focus:ring-offset-2"
                  style={{ color: 'var(--error)' }}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(`field-${field}`)?.focus();
                  }}
                >
                  {error.message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/**
 * Form Section Component
 * Organizes form fields into logical sections
 */
interface FormSectionProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

export function FormSection({ title, description, children }: FormSectionProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h3 
          className="text-lg font-medium"
          style={{ color: 'var(--foreground)' }}
        >
          {title}
        </h3>
        {description && (
          <p 
            className="text-sm"
            style={{ color: 'var(--muted-foreground)' }}
          >
            {description}
          </p>
        )}
      </div>
      <div className="space-y-4">
        {children}
      </div>
    </div>
  );
}
