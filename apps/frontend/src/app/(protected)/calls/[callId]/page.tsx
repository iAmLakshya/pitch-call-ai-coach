'use client';
import { CallProvider } from '@/contexts/call.context';
import { ReportProvider } from '@/contexts/report.context';
import { useParams } from 'next/navigation';
import { PitchDetails } from '@/components/pitch/pitch-details';
import { PageWrapper } from '@/components/layout/page-wrapper';
import { useCall } from '@/hooks';

const CallPage = () => {
  const { callId } = useParams<{ callId: string }>();

  return (
    <PageWrapper>
      <CallProvider callId={callId}>
        <CallReport />
      </CallProvider>
    </PageWrapper>
  );
};

const CallReport = () => {
  const { callDetails, loading } = useCall();
  if (loading || !callDetails?.reportId) return <div>Loading Call</div>;
  return (
    <ReportProvider reportId={callDetails?.reportId}>
      <PitchDetails />
    </ReportProvider>
  );
};

export default CallPage;
