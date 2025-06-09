import { useApi } from '@/hooks/use-api';
import { HttpMethod, Report, UserReportResponse } from '@/types';
import { createContext } from 'react';

interface ReportContextProps {
  reportId?: string;
  report?: UserReportResponse | null;
  loading?: boolean;
  refresh?: () => Promise<UserReportResponse>;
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
  } = useApi<any, UserReportResponse>(
    `/me/reports/${reportId}`,
    HttpMethod.GET,
    {
      autoFetch: true,
    }
  );

  return (
    <ReportContext.Provider value={{ reportId, report, refresh, loading }}>
      {children}
    </ReportContext.Provider>
  );
};
