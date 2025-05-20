'use client';
import { CallProvider } from '@/contexts/call.context';
import { ReportProvider } from '@/contexts/report.context';
import { useParams } from 'next/navigation';
import { PitchDetails } from '@/components/pitch/pitch-details';
import { PageWrapper } from '@/components/layout/page-wrapper';
import { useCall } from '@/hooks';
import { useEffect } from 'react';
import { LoaderCircleIcon } from 'lucide-react';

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
  const { callDetails, loading, refresh } = useCall();
  useEffect(() => {
    const timer = setInterval(() => {
      if (callDetails?.reportId) {
        clearInterval(timer);
        console.log('report assigned to call');
      } else {
        refresh?.();
        console.log('refreshing call');
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [callDetails]);

  if (loading || !callDetails?.reportId) return <CallLoading />;
  return (
    <ReportProvider reportId={callDetails?.reportId}>
      <PitchDetails />
    </ReportProvider>
  );
};

const CallLoading = () => {
  return (
    <div className="flex w-full h-full justify-center items-center flex-col">
      <LoaderCircleIcon className="animate-spin rounded-full h-12 w-12 border-gray-900" />
      <span>Loading ...</span>
    </div>
  );
};
export default CallPage;
