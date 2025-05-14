import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/ui/collapsible';
import {
  ChevronRightIcon,
  CircleSlashIcon,
  FlagTriangleRightIcon,
} from 'lucide-react';

export const PitchFeedbacks = () => {
  return (
    <div className="mt-10">
      {feedbacks.map((feedback, index) => (
        <PitchFeedbackItem
          key={index}
          parameter={feedback.parameter}
          feedback={feedback.feedback}
          summary={feedback.summary}
        />
      ))}
    </div>
  );
};

interface PitchFeedbackItemProps {
  parameter: string;
  feedback?: string;
  summary?: string;
}
export const PitchFeedbackItem = ({
  parameter,
  feedback,
  summary,
}: PitchFeedbackItemProps) => {
  return (
    <Collapsible className="border-b">
      <CollapsibleTrigger className="group cursor-pointer text-gray-800 hover:text-gray-900  font-medium py-5 flex items-center justify-space w-full ">
        <span className="flex-1 text-left flex gap-1.5 items-center">
          {parameter}
          {feedback && (
            <span className="text-red-600 text-xs ml-2">
              <CircleSlashIcon size={12} strokeWidth={3} />
            </span>
          )}
        </span>
        <span className="transition-all group-data-[state=open]:rotate-90">
          <ChevronRightIcon />
        </span>
      </CollapsibleTrigger>
      <CollapsibleContent className="pb-5 text-gray-700">
        <p>{summary}</p>
        {feedback && (
          <p className="mt-2 bg-red-50 p-4 rounded-md text-red-600">
            {feedback}
          </p>
        )}
      </CollapsibleContent>
    </Collapsible>
  );
};

const feedbacks = [
  {
    parameter: 'Problem Statement',
    feedback:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    summary:
      'The problem statement is clear and concise. It provides a clear understanding of the problem and the need for a solution.',
  },
  {
    parameter: 'Solution',
    summary:
      'The solution is innovative and effective. It addresses the problem and provides a clear solution.',
  },
  {
    parameter: 'Market Opportunity',
    feedback:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    summary:
      'The market opportunity is significant and attractive. It provides a clear understanding of the market and the potential for growth.',
  },
  {
    parameter: 'Product Innovation',
    summary:
      'The product innovation is innovative and effective. It addresses the problem and provides a clear solution.',
  },
  {
    parameter: 'Traction & Execution',
    feedback:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    summary:
      'The traction and execution plan is clear and effective. It provides a clear understanding of the market and the potential for growth.',
  },
];
