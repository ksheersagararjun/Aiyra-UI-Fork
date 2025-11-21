import { useFormatters } from '../utils/hooks/useFormatters';

interface FormattedNumberProps {
  value: number | string | null | undefined;
  options?: Intl.NumberFormatOptions;
  className?: string;
  prefix?: string;
  suffix?: string;
}

export const FormattedNumber: React.FC<FormattedNumberProps> = ({
  value,
  options,
  className,
  prefix,
  suffix,
}) => {
  const { formatNumber } = useFormatters();
  const formatted = formatNumber(value, options);
  
  return (
    <span className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

interface FormattedCurrencyProps {
  value: number | string | null | undefined;
  currency?: string;
  options?: Intl.NumberFormatOptions;
  className?: string;
}

export const FormattedCurrency: React.FC<FormattedCurrencyProps> = ({
  value,
  currency,
  options,
  className,
}) => {
  const { formatCurrency } = useFormatters();
  const formatted = formatCurrency(value, currency, options);
  
  return <span className={className}>{formatted}</span>;
};

interface FormattedPercentageProps {
  value: number | string | null | undefined;
  decimals?: number;
  options?: Intl.NumberFormatOptions;
  className?: string;
}

export const FormattedPercentage: React.FC<FormattedPercentageProps> = ({
  value,
  decimals = 1,
  options,
  className,
}) => {
  const { formatPercentage } = useFormatters();
  const formatted = formatPercentage(value, decimals, options);
  
  return <span className={className}>{formatted}</span>;
};

interface FormattedPhoneProps {
  value: string | null | undefined;
  countryCode?: string;
  className?: string;
}

export const FormattedPhone: React.FC<FormattedPhoneProps> = ({
  value,
  countryCode,
  className,
}) => {
  const { formatPhoneNumber } = useFormatters();
  const formatted = formatPhoneNumber(value, countryCode);
  
  return <span className={className}>{formatted}</span>;
};

interface FormattedCompactProps {
  value: number | string | null | undefined;
  options?: Intl.NumberFormatOptions;
  className?: string;
}

export const FormattedCompact: React.FC<FormattedCompactProps> = ({
  value,
  options,
  className,
}) => {
  const { formatCompactNumber } = useFormatters();
  const formatted = formatCompactNumber(value, options);
  
  return <span className={className}>{formatted}</span>;
};

interface FormattedDateRangeProps {
  startDate: Date | string;
  endDate: Date | string;
  className?: string;
}

export const FormattedDateRange: React.FC<FormattedDateRangeProps> = ({
  startDate,
  endDate,
  className,
}) => {
  const { formatDateRange } = useFormatters();
  const formatted = formatDateRange(startDate, endDate);
  
  return <span className={className}>{formatted}</span>;
};

export default FormattedNumber;
