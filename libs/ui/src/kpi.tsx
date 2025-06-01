import { Card } from '@/ui/card';
import { cn } from '@/utils';
import { ComponentProps } from 'react';

interface KpiItemProps {
  value: number | string;
  label: string;
  loading?: boolean;
}
export const KpiItem = ({
  value,
  label,
  className,
  loading,
}: KpiItemProps & ComponentProps<'div'>) => {
  return (
    <Card
      className={cn(
        'border-0 gap-0 p-4 flex items-center justify-center flex-col',
        className
      )}
    >
      {loading ? (
        <div className="w-10 h-10 animate-pulse flex items-center justify-center">
          <div className="size-8 rounded-sm bg-gray-100"></div>
        </div>
      ) : (
        <span className="font-bold text-xl lg:text-2xl">{value}</span>
      )}
      <span className="text-xs lg:text-sm text-gray-500">{label}</span>
    </Card>
  );
};
