import { SidebarProvider } from '@/ui/sidebar';
import { AppSidebar } from './app-sidebar';

interface DashboardLayoutProps {
  children?: React.ReactNode;
}
export const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <SidebarProvider>
      <AppSidebar />

      {children}
    </SidebarProvider>
  );
};
