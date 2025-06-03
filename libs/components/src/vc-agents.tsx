'use client';
import { useApi } from '@/hooks/use-api';
import { Agent, HttpMethod, PaginationResult } from '@/types';
import { Avatar, AvatarImage } from '@/ui/avatar';
import { Input } from '@/ui/input';
import { LoaderCircleIcon, SearchIcon } from 'lucide-react';
import { StartCall } from './call/start-call';
import { useRouter } from 'next/router';
import Link from 'next/link';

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
      {/* <div className="flex p-3 h-12 items-center bg-gray-200 rounded-md ">
        <SearchIcon className="text-gray-500" />
        <Input
          placeholder="search"
          className="shadow-none border-0 focus-visible:ring-0"
        />
      </div> */}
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
    <li className="  rounded-md cursor-pointer overflow-hidden" {...props}>
      <Link href={`/agents/${agent.id}`}>
        {/* <StartCall agentId={agent.id as string}> */}
        <VcAiAgent agent={agent} />
        {/* </StartCall> */}
      </Link>
    </li>
  );
};

const VcAiAgent = ({
  agent,
  loading,
  onClick,
}: {
  agent?: Agent;
  loading?: boolean;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}) => {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-4  p-2.5 rounded-md ${
        loading ? 'bg-gray-100' : 'hover:bg-gray-50 '
      }`}
    >
      <Avatar className="size-16">
        <AvatarImage
          src={agent?.profile.displayImage || ''}
          className="bg-cover bg-center"
        />
      </Avatar>
      <div className="">
        <p className="text-base font-medium">{agent?.name}</p>
        <p className="text-gray-500 text-sm truncate line-clamp-1">
          {agent?.profile?.title}
        </p>
        {loading ? (
          <p className="text-xs text-gray-500 flex gap-1 items-center">
            <LoaderCircleIcon size={14} className="animate-spin" /> Stating
            call...
          </p>
        ) : null}
      </div>
    </div>
  );
};
