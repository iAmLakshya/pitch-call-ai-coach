'use client';
import { useApi } from '@/hooks/use-api';
import { Agent, HttpMethod, PaginationResult } from '@/types';
import { Avatar, AvatarImage } from '@/ui/avatar';
import { Button } from '@/ui/button';
import { Card } from '@/ui/card';
import { StartCall } from './call/start-call';

export const VcAgentList = () => {
  const { data: response, loading } = useApi<any, PaginationResult<Agent>>(
    '/agents',
    HttpMethod.GET,
    { autoFetch: true }
  );
  if (loading) return 'Loading';

  return (
    <ul className="grid grid-cols-3">
      {response?.data?.map?.((agent) => (
        <Card className="p-5" key={agent.id}>
          <Avatar className="size-12">
            <AvatarImage src={agent.displayImage || ''} />
          </Avatar>
          <div>
            <p className="text-xl font-medium">{agent.name}</p>
            <p className="my-0">{agent?.description}</p>
          </div>
          <StartCall agentId={agent.id as string}>
            <Button>Start a call</Button>
          </StartCall>
        </Card>
      ))}
    </ul>
  );
};
