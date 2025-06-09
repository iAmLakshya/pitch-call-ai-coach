'use client';
import { useApi } from '@/hooks';
import { HttpMethod } from '@/types';
import { KpiItem } from '@/ui/kpi';

export const DashboardWeeklyKPI = () => {
  const { loading, data } = useApi('/me/analytics/dashboard', HttpMethod.GET, {
    autoFetch: true,
  });
  return (
    <div className="flex gap-4">
      <KpiItem
        label="Points"
        loading={loading}
        value={`${data?.callScoreDelta > 0 ? '+' : ''}${
          Math.min(data?.callScoreDelta, 0) || '0'
        }`}
        className="flex-1"
      />
      <KpiItem
        label="Calls"
        loading={loading}
        value={data?.totalCallsThisWeek || '0'}
        className="flex-1"
      />
      {/* <KpiItem
        label="Insights"
        loading={loading}
        value={'0'}
        className="flex-1"
      /> */}
    </div>
  );
};
