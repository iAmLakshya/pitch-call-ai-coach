import { useMemo } from 'react';
import { cn } from '@/utils';

type VariantSize = 'sm' | 'default' | 'lg' | 'xl';

interface LinearProgressBarProps {
  value: number;
  max: number;
  variant?: VariantSize;
  className?: string;
  showPercentage?: boolean;
  showValue?: boolean;
  trackColor?: string;
  valueColor?: string;
  rounded?: boolean;
}

const variantSizes: Record<
  VariantSize,
  {
    height: number;
    valueText: string;
    maxText: string;
    padding: string;
  }
> = {
  sm: {
    height: 5,
    valueText: 'text-sm',
    maxText: 'text-xs',
    padding: 'py-1',
  },
  default: {
    height: 8,
    valueText: 'text-base',
    maxText: 'text-sm',
    padding: 'py-2',
  },
  lg: {
    height: 12,
    valueText: 'text-lg',
    maxText: 'text-base',
    padding: 'py-2',
  },
  xl: {
    height: 16,
    valueText: 'text-xl',
    maxText: 'text-lg',
    padding: 'py-3',
  },
};

export const LinearProgressBar = ({
  value,
  max,
  variant = 'default',
  className,
  showPercentage = true,
  showValue = true,
  trackColor = '#E5E7EB',
  valueColor,
  rounded = true,
}: LinearProgressBarProps) => {
  // Get size configuration based on variant
  const sizeConfig = variantSizes[variant];

  // Calculate the percentage
  const percentage = (value / max) * 100;
  const clampedPercentage = Math.min(100, Math.max(0, percentage));

  // Dynamically determine color based on percentage if valueColor is not provided
  const dynamicColor = useMemo(() => {
    if (valueColor) return valueColor;

    if (percentage <= 25) {
      return '#EF4444'; // Red for low values (0-25%)
    } else if (percentage <= 50) {
      return '#F97316'; // Orange for low-mid values (26-50%)
    } else if (percentage <= 75) {
      return '#FFD54F'; // Yellow/Gold for mid-high values (51-75%)
    } else {
      return '#10B981'; // Green for high values (76-100%)
    }
  }, [percentage, valueColor]);

  // Text color that changes with the progress
  const textColorClass = useMemo(() => {
    if (percentage <= 25) {
      return 'text-red-500';
    } else if (percentage <= 50) {
      return 'text-orange-500';
    } else if (percentage <= 75) {
      return 'text-amber-400';
    } else {
      return 'text-emerald-500';
    }
  }, [percentage]);

  return (
    <div className={cn('w-full min-w-20', className)}>
      <div
        className={cn(
          'w-full bg-gray-200 overflow-hidden',
          rounded ? 'rounded-full' : 'rounded-sm'
        )}
        style={{ height: sizeConfig.height }}
      >
        <div
          className="transition-all duration-300 ease-in-out"
          style={{
            width: `${clampedPercentage}%`,
            height: '100%',
            backgroundColor: dynamicColor,
          }}
        />
      </div>
    </div>
  );
};
