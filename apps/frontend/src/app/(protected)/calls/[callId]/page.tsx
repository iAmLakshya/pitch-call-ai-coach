'use client';
import { CallProvider } from '@/contexts/call.context';
import { useParams } from 'next/navigation';
import { PitchDetails } from '@/components/pitch/pitch-details';
import { PageWrapper } from '@/components/layout/page-wrapper';

const CallPage = () => {
  const { callId } = useParams<{ callId: string }>();

  return (
    <PageWrapper>
      <CallProvider callId={callId}>
        <PitchDetails />
      </CallProvider>
    </PageWrapper>
  );
};

export default CallPage;
