import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/ui/sidebar';
import { AppSidebar } from './app-sidebar';

interface DashboardLayoutProps {
  children?: React.ReactNode;
}
export const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset className="bg-gray-50">
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12 bg-primary md:bg-white  shadow-sm p-4">
          <div className="flex items-center gap-2 px-4 text-white md:text-black">
            <SidebarTrigger className="-ml-3 " />
          </div>
        </header>

        <div className="flex-1 md:m-4 bg-white p-4 lg:p-10 rounded-md shadow-sm">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
};
