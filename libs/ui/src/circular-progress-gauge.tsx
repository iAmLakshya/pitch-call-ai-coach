import { useMemo } from 'react';
import { cn } from '@/utils';

type VariantSize = 'sm' | 'default' | 'lg' | 'xl';

interface CircularProgressGaugeProps {
  value: number;
  max: number;
  variant?: VariantSize;
  className?: string;
  strokeWidth?: number;
  trackColor?: string;
  valueColor?: string;
}

const variantSizes: Record<
  VariantSize,
  {
    size: number;
    strokeWidth: number;
    valueText: string;
    maxText: string;
  }
> = {
  sm: {
    size: 120,
    strokeWidth: 8,
    valueText: 'text-2xl',
    maxText: 'text-lg',
  },
  default: {
    size: 200,
    strokeWidth: 12,
    valueText: 'text-4xl',
    maxText: 'text-2xl',
  },
  lg: {
    size: 280,
    strokeWidth: 16,
    valueText: 'text-5xl',
    maxText: 'text-3xl',
  },
  xl: {
    size: 360,
    strokeWidth: 20,
    valueText: 'text-6xl',
    maxText: 'text-4xl',
  },
};

export const CircularProgressGauge = ({
  value,
  max,
  variant = 'default',
  className,
  strokeWidth: customStrokeWidth,
  trackColor = '#E5E7EB',
  valueColor,
}: CircularProgressGaugeProps) => {
  // Get size configuration based on variant
  const sizeConfig = variantSizes[variant];

  // Use custom strokeWidth if provided, otherwise use the variant's default
  const strokeWidth = customStrokeWidth ?? sizeConfig.strokeWidth;
  const size = sizeConfig.size;

  // Calculate the percentage and dimensions
  const percentage = (value / max) * 100;
  const radius = (size - strokeWidth) / 2;

  // Constants for the gauge arc
  const startAngle = 135; // Starting angle in degrees (top-left)
  const endAngle = 405; // Ending angle in degrees (top-right)
  const angleRange = endAngle - startAngle;

  // SVG arc path calculations
  const circumference = (angleRange / 360) * (2 * Math.PI * radius);
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  // Calculate coordinates for the arc path
  const startAngleRad = (startAngle * Math.PI) / 180;
  const endAngleRad = (endAngle * Math.PI) / 180;

  const startX = size / 2 + radius * Math.cos(startAngleRad);
  const startY = size / 2 + radius * Math.sin(startAngleRad);
  const endX = size / 2 + radius * Math.cos(endAngleRad);
  const endY = size / 2 + radius * Math.sin(endAngleRad);

  // Create the arc path
  const largeArcFlag = angleRange <= 180 ? '0' : '1';

  const trackPath = `
    M ${startX} ${startY}
    A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY}
  `;

  // Determine the viewBox size
  const viewBoxSize = size;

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
    <div className={cn('flex items-center justify-center', className)}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          className="w-full h-full"
          viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
        >
          {/* Background track */}
          <path
            d={trackPath}
            className="transition-all duration-300 ease-in-out"
            fill="none"
            stroke={trackColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />

          {/* Progress arc */}
          <path
            d={trackPath}
            className="transition-all duration-300 ease-in-out"
            fill="none"
            stroke={dynamicColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>

        {/* Center text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <span className={cn(`${sizeConfig.valueText} font-bold`)}>
              {value}
            </span>
            <span className={cn(`${sizeConfig.maxText} text-gray-400`)}>
              /{max}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
