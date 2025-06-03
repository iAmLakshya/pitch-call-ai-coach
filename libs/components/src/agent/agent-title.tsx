import { useAgent } from '@/hooks';
import { cn } from '@/utils';

interface AgentTitleProps {
  titleClassName?: string;
  nameClassName?: string;
}
export const AgentTitle = ({
  titleClassName,
  nameClassName,
}: AgentTitleProps) => {
  const { agent } = useAgent();
  return (
    <div>
      <h3 className={cn('font-semibold text-xl text-gray-900', nameClassName)}>
        {agent?.name}
      </h3>
      <p className={cn('text-sm text-gray-700', titleClassName)}>
        {agent?.profile?.title}
      </p>
    </div>
  );
};
