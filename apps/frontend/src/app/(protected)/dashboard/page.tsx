import { UserGreeting } from '@/components/user-greeting';
import { VcAgentList } from '@/components/vc-agents';

export const metadata = {
  title: 'Dashboard | Pitchto.VC',
};

const DashboardHomePage = () => {
  return (
    <div>
      <div className="flex flex-1 flex-col gap-4 ">
        <div className="mb-2">
          <span className="text-gray-500 text-sm">My Workspace</span>
          <UserGreeting />
        </div>
        <div>
          <VcAgentList />
        </div>
      </div>
    </div>
  );
};

export default DashboardHomePage;
