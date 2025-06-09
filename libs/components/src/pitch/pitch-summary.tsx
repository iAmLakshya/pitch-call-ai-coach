import { useReport } from '@/hooks';
import { Card } from '@/ui/card';
import { scoreToGradeBand } from '@/utils';
import { BriefcaseBusinessIcon } from 'lucide-react';

export const PitchSummary = () => {
  const { report } = useReport();

  return (
    <Card className="p-4 gap-4">
      <div className="flex gap-4 items-center">
        <div className="size-16 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-gray-600">
          <BriefcaseBusinessIcon />
        </div>
        <div>
          <h3 className="text-xl font-semibold">
            {report?.businessProfile?.name || report?.businessOverview?.name}
          </h3>
          <p className="text-sm">{report?.businessProfile?.descriptionShort}</p>
        </div>
      </div>
      <div className="flex flex-col gap-3 lg:gap-4 ">
        <div className="flex flex-col  gap-2.5  lg:flex-row lg:gap-10">
          <SummaryItem
            title="Investment Stage"
            value={
              report?.businessProfile?.investmentStage ||
              report?.businessOverview?.investmentStage
            }
          />
          <SummaryItem title="Sector" value={report?.businessProfile?.sector} />
          <SummaryItem
            title="Raise/Ask"
            value={report?.businessOverview?.ask}
          />
          <SummaryItem
            title="Grade"
            value={`${scoreToGradeBand(report?.score)?.grade} (${
              scoreToGradeBand(report?.score)?.label
            })`}
          />
        </div>
        <SummaryItem
          title="Description"
          value={report?.businessOverview?.description}
        />
        <SummaryItem
          title="Risks"
          value={report?.businessOverview?.riskFlags}
        />
      </div>
    </Card>
  );
};

interface SummaryItemProps {
  title: string;
  value?: string | string[];
}
const SummaryItem = ({ title, value }: SummaryItemProps) => {
  return (
    <div>
      <span className="text-gray-500 text-xs">{title}</span>
      {Array.isArray(value) && value?.length > 0 ? (
        <ul className="text-sm md:text-base list-disc pl-4">
          {value.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="text-sm md:text-base">{value?.length ? value : '---'}</p>
      )}
    </div>
  );
};
