import { useReport } from '@/hooks';
import { Card } from '@/ui/card';
import { CircularProgressGauge } from '@/ui/circular-progress-gauge';
import { LinearProgressBar } from '@/ui/linear-progress-bar';
import { useMemo } from 'react';

export const PitchScore = () => {
  const { report } = useReport();

  const highlightedScores = useMemo(() => {
    return (
      report?.evaluatedItems?.map((item) => ({
        label: item.parameter,
        value: item.score,
        max: item.maxScore,
      })) || []
    );
  }, [report]);
  return (
    <Card className="flex gap-6 lg:gap-12 xl:gap-24 lg:items-center flex-col-reverse lg:flex-row mb-5 p-4">
      <div className="flex-1 ">
        <p className="text-center lg:text-left font-semibold mb-2.5 lg:mb-5">
          Evaluation Score Summary
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-2 gap-4 md:gap-5 ">
          {highlightedScores.map(({ label, value, max }) => (
            <PitchParameter label={label} value={value} max={max} key={label} />
          ))}
        </div>
      </div>
      <div>
        <p className="text-center text- font-semibold mb-2.5 lg:mb-5">
          Total Score
        </p>
        <CircularProgressGauge value={report?.score || 0} max={100} />
      </div>
    </Card>
  );
};

interface PitchParameterProps {
  label: string;
  value: number;
  max: number;
}
const PitchParameter = ({ label, value, max }: PitchParameterProps) => {
  return (
    <div key={label}>
      <span className="text-sm text-center w-full block md:text-left md:text-base text-gray-900 mb-1 truncate line-clamp-1">
        {label}
      </span>
      <div className="flex  items-center flex-col md:flex-row gap-1 md:gap-2">
        <LinearProgressBar value={value} max={max} />
        <span className="text-xs font-semibold text-gray-800 ">
          {value}/{max}
        </span>
      </div>
    </div>
  );
};
