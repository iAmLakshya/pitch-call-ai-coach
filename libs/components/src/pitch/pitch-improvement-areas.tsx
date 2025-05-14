export const PitchImprovementAreas = () => {
  return (
    <div>
      <p className=" font-semibold mb-2.5 lg:mb-5">Top areas to improve:</p>
      <ol className="space-y-2.5">
        {topRecommendations.map((item, index) => (
          <PitchImprovementAreaItem key={index} {...item} />
        ))}
      </ol>
    </div>
  );
};

const IMPACT_MAP = {
  high: {
    bgColor: 'bg-red-100',
    badgeStyle: 'bg-red-500 text-white',
    label: 'High',
  },
  medium: {
    bgColor: 'bg-yellow-100',
    badgeStyle: 'bg-yellow-500 text-white',
    label: 'Needs Work',
  },
  low: {
    bgColor: 'bg-emerald-100',
    badgeStyle: 'bg-green-500 text-white',
    label: 'Satisfactory',
  },
};
interface PitchImprovementAreaItemProps {
  title: string;
  impact: 'high' | 'medium' | 'low';
  description: string;
}
export const PitchImprovementAreaItem = ({
  title,
  impact,
  description,
}: PitchImprovementAreaItemProps) => {
  const impactDetails = IMPACT_MAP[impact];

  return (
    <li className={`${impactDetails?.bgColor} w-full p-4 rounded-md`}>
      <span className="text-sm flex justify-between mb-1">
        <span className="font-semibold">{title}</span>
        <span
          className={`${impactDetails.badgeStyle} px-2 rounded-xl  flex items-center justify-center`}
        >
          {impactDetails?.label}
        </span>
      </span>
      <p className="text-xs">{description}</p>
    </li>
  );
};

const topRecommendations: any[] = [
  {
    title: 'Product Name',
    impact: 'high',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl eget ultricies.',
  },
  {
    title: 'Founder Score',
    impact: 'low',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl eget ultricies.',
  },
  {
    title: 'Market Oppertunity',
    impact: 'medium',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl eget ultricies.',
  },
];
