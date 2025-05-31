import { ContainerWithGradientMeshBg } from '@/ui/gradient-mesh';
import { KpiItem } from '@/ui/kpi';
// import { UpgradeToPremiumBanner } from '../promotional/upgrade-banner';
import { UserGreeting } from '../user-greeting';

export const DashboardHeroSection = () => {
  return (
    <div className="-m-4 -mt-20 mb-0 md:-m-4 md:-mb-0 lg:-m-10 lg:mb-0">
      <ContainerWithGradientMeshBg
        className=" h-fit md:rounded-t-md overflow-clip
       pt-14 pb-7 md:pt-10  px-4 lg:px-10 gap-4 flex flex-col"
      >
        <div className="flex flex-col gap-4">
          <UserGreeting />
          {/* <UpgradeToPremiumBanner /> */}
        </div>
        <div>
          <span className="font-semibold text-base mb-4 block ">
            Your growth this week:
          </span>
          <div className="flex gap-4">
            <KpiItem label="Points" value={'+9'} className="flex-1" />
            <KpiItem label="Calls" value={'5'} className="flex-1" />
            <KpiItem label="Insights" value={'11'} className="flex-1" />
          </div>
        </div>
      </ContainerWithGradientMeshBg>
    </div>
  );
};
