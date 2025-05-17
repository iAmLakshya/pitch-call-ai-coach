import { DashboardHeroSection } from '@/components/dashboard/dashboard-hero';
import { PageWrapper } from '@/components/layout/page-wrapper';
import { VcAgentList } from '@/components/vc-agents';

export const metadata = {
  title: 'Dashboard | Pitchto.VC',
};

const DashboardHomePage = () => {
  return (
    <PageWrapper appHeader={{ variant: 'clearAndSolid' }}>
      <DashboardHeroSection />
      <div className="flex flex-1 flex-col gap-4  py-6">
        <div>
          <VcAgentList />
        </div>
      </div>
    </PageWrapper>
  );
};

export default DashboardHomePage;
