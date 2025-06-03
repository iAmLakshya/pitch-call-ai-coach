'use client';
import { useApi } from '@/hooks/use-api';
import { Call, HttpMethod } from '@/types';
import { useRouter } from 'next/navigation';
import { cloneElement } from 'react';

interface StartCallProps {
  agentId?: string;
  children: React.ReactElement<any>;
}
export const StartCall = ({ agentId, ...props }: StartCallProps) => {
  const router = useRouter();
  const { loading, execute } = useApi<{ agentId: string }, Call>(
    '/me/calls',
    HttpMethod.POST
  );

  const onClick = async () => {
    if (loading || !agentId) return;
    const call = await execute({ agentId });
    router.push(`/calls/${call.id}/session`);
  };
  return cloneElement(props.children, { onClick, loading });
};
