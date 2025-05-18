import { useApi } from '@/hooks/use-api';
import { HttpMethod, UserCallDetails } from '@/types';
import { createContext } from 'react';

interface CallContextProps {
  callId?: string;
  callDetails?: UserCallDetails | null;
  loading?: boolean;
  refresh?: () => Promise<UserCallDetails>;
}
export const CallContext = createContext<CallContextProps>({});

interface CallProviderProps {
  children: React.ReactElement<any>;
  callId: string;
}
export const CallProvider = ({ children, callId }: CallProviderProps) => {
  const {
    data: callDetails,
    loading,
    execute: refresh,
  } = useApi<any, UserCallDetails>(`/me/calls/${callId}`, HttpMethod.GET, {
    autoFetch: true,
  });

  return (
    <CallContext.Provider value={{ callId, callDetails, refresh, loading }}>
      {children}
    </CallContext.Provider>
  );
};
