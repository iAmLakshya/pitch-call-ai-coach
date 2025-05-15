import { Card } from '@/ui/card';
import { cn } from '@/utils';
import { ComponentProps } from 'react';

interface KpiItemProps {
  value: number | string;
  label: string;
}
export const KpiItem = ({
  value,
  label,
  className,
}: KpiItemProps & ComponentProps<'div'>) => {
  return (
    <Card className={cn('border-0 gap-0 p-4 text-center', className)}>
      <span className="font-bold text-xl lg:text-2xl">{value}</span>
      <span className="text-xs lg:text-sm text-gray-500">{label}</span>
    </Card>
  );
};
