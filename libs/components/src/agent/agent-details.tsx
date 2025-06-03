'use client';
import { useAgent } from '@/hooks';

export const AgentDetails = () => {
  const { agent } = useAgent();
  return (
    <ul className="space-y-4">
      <AgentDetailItem
        label={'Description'}
        value={agent?.profile?.description || ''}
      />
      <AgentDetailItem
        label={'Background'}
        value={agent?.profile?.background || ''}
      />
      <AgentDetailItem label={'Focus'} value={agent?.profile?.focus || ''} />
      <AgentDetailItem
        label={'Location'}
        value={agent?.profile?.location || ''}
      />
    </ul>
  );
};

interface AgentDetailItemProps {
  label: string;
  value: string;
}
const AgentDetailItem = ({ label, value }: AgentDetailItemProps) => {
  return (
    <li>
      <span className="block   text-gray-600 text-sm">{label}</span>
      <p className=" text-gray-800 text-sm font-medium">{value}</p>
    </li>
  );
};
