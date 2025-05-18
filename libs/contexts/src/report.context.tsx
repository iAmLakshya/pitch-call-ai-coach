import { useApi } from '@/hooks/use-api';
import { HttpMethod, Report } from '@/types';
import { createContext } from 'react';

interface ReportContextProps {
  reportId?: string;
  report?: Report | null;
  loading?: boolean;
  refresh?: () => Promise<Report>;
}
export const ReportContext = createContext<ReportContextProps>({});

interface ReportProviderProps {
  children: React.ReactElement<any>;
  reportId: string;
}
export const ReportProvider = ({ children, reportId }: ReportProviderProps) => {
  const {
    data: report,
    loading,
    execute: refresh,
  } = useApi<any, Report>(`/me/reports/${reportId}`, HttpMethod.GET, {
    autoFetch: true,
  });

  return (
    <ReportContext.Provider value={{ reportId, report, refresh, loading }}>
      {children}
    </ReportContext.Provider>
  );
};
