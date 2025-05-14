import { Card } from '@/ui/card';
import { BriefcaseBusinessIcon } from 'lucide-react';

export const PitchSummary = () => {
  return (
    <Card className="p-4 gap-4">
      <div className="flex gap-4 items-center">
        <div className="size-16 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-gray-600">
          <BriefcaseBusinessIcon />
        </div>
        <h3 className="text-xl font-semibold">Lighthouse</h3>
      </div>
      <div className="flex flex-col gap-3 lg:gap-4 ">
        <div className="flex flex-col  gap-2.5  lg:flex-row lg:gap-10">
          <SummaryItem title="Stage" value="Pre-seed" />
          <SummaryItem title="Section" value="EdTech, AI, Student Services" />
          <SummaryItem title="Raise" value="$500.000 Safe" />
        </div>
        <SummaryItem
          title="Description"
          value="AI-powered WhatsApp assistant that helps international students with housing, jobs, and life abroad—starting in the U.S."
        />
      </div>
    </Card>
  );
};

interface SummaryItemProps {
  title: string;
  value: string;
}
const SummaryItem = ({ title, value }: SummaryItemProps) => {
  return (
    <div>
      <span className="text-gray-500 text-xs">{title}</span>
      <p className="text-sm md:text-base">{value}</p>
    </div>
  );
};
