import { SidebarInset } from '@/ui/sidebar';
import { AppHeader, AppHeaderProps } from './app-header';
import { PageContainer } from './page-container';

interface PageWrapperProps {
  children: React.ReactNode;
  appHeader?: AppHeaderProps;
}
export const PageWrapper = ({ children, appHeader = {} }: PageWrapperProps) => {
  return (
    <SidebarInset className="bg-gray-50">
      <AppHeader {...appHeader} />
      <PageContainer>{children}</PageContainer>
    </SidebarInset>
  );
};
