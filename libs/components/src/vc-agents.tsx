'use client';
import { useApi } from '@/hooks/use-api';
import { Agent, HttpMethod, PaginationResult } from '@/types';
import { Avatar, AvatarImage } from '@/ui/avatar';
import { Button } from '@/ui/button';
import { Card } from '@/ui/card';
import { StartCall } from './call/start-call';
import { SearchIcon } from 'lucide-react';
import { Input } from '@/ui/input';

export const VcAgentList = () => {
  const { data: response, loading } = useApi<any, PaginationResult<Agent>>(
    '/agents',
    HttpMethod.GET,
    { autoFetch: true }
  );
  if (loading) return 'Loading';

  return (
    <div className="grid gap-4">
      <p className="font-semibold ">Ready for more? Choose your next VC.</p>
      <div className="flex p-3 h-12 items-center bg-gray-200 rounded-md ">
        <SearchIcon className="text-gray-500" />
        <Input
          placeholder="search"
          className="shadow-none border-0 focus-visible:ring-0"
        />
      </div>
      <div>
        <p className="text-sm font-medium">
          {response?.pagination?.total || 0} VC AI Available
        </p>
      </div>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {response?.data?.map?.((agent) => (
          <VcAiAgentListItem key={agent.id} agent={agent} />
        ))}
      </ul>
    </div>
  );
};

interface VcAiAgentListItemProps extends React.ComponentProps<'li'> {
  agent: Agent;
}
export const VcAiAgentListItem = ({
  agent,
  className,
  ...props
}: VcAiAgentListItemProps) => {
  return (
    <li className="p-2.5 hover:bg-gray-50 rounded-md cursor-pointer" {...props}>
      <StartCall agentId={agent.id as string}>
        <div className="flex items-center gap-4">
          <Avatar className="size-16">
            <AvatarImage src={agent.displayImage || ''} />
          </Avatar>
          <div>
            <p className="text-xl font-medium">{agent.name}</p>
            <p className="text-gray-500 text-sm truncate line-clamp-1">
              {agent?.description}
            </p>
          </div>
        </div>
      </StartCall>
    </li>
  );
};
