import { cn } from '@/utils';

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
}
export const PageContainer = ({ children, className }: PageContainerProps) => {
  return (
    <div
      className={cn(
        'flex-1 md:m-4 bg-white p-4 lg:p-10 rounded-md shadow-sm',
        className
      )}
    >
      {children}
    </div>
  );
};
