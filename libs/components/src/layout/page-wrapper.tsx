import { SidebarInset } from '@/ui/sidebar';
import { cn } from '@/utils';
import { AppHeader, AppHeaderProps } from './app-header';
import { PageContainer } from './page-container';

interface PageWrapperProps {
  children: React.ReactNode;
  appHeader?: AppHeaderProps;
  className?: string;
  containerClassName?: string;
}
export const PageWrapper = ({
  children,
  className,
  appHeader = {},
  containerClassName,
}: PageWrapperProps) => {
  return (
    <SidebarInset className={cn('bg-gray-50', className)}>
      <AppHeader {...appHeader} />
      <PageContainer className={containerClassName}>{children}</PageContainer>
    </SidebarInset>
  );
};
