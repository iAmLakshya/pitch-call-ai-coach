import { useApi } from '@/hooks/use-api';
import { Agent, HttpMethod, UserAgentDetails, UserCallDetails } from '@/types';
import { createContext } from 'react';

interface AgentContextProps<T> {
  agentId?: string;
  agent?: T | null;
  loading?: boolean;
  refresh?: () => Promise<T>;
}
export const AgentContext = createContext<AgentContextProps<UserAgentDetails>>(
  {}
);

interface AgentProviderProps {
  children: React.ReactElement<any>;
  agentId: string;
}
export const AgentProvider = ({ children, agentId }: AgentProviderProps) => {
  const {
    data: agent,
    loading,
    execute: refresh,
  } = useApi<any, UserAgentDetails>(`/agents/${agentId}`, HttpMethod.GET, {
    autoFetch: true,
  });

  return (
    <AgentContext.Provider value={{ agent, agentId, refresh, loading }}>
      {children}
    </AgentContext.Provider>
  );
};
