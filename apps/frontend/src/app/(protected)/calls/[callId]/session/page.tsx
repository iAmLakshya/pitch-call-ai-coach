'use client';

import { LiveCallSession } from '@/components/live-call/live-call-session';
import { CallProvider } from '@/contexts/call.context';
import { LiveCallSessionProvider } from '@/contexts/live-call-session.context';
import { useParams } from 'next/navigation';
import { PageWrapper } from '@/components/layout/page-wrapper';

const LiveCallSessionPage = () => {
  const { callId } = useParams<{ callId: string }>();

  return (
    <PageWrapper>
      <CallProvider callId={callId}>
        <LiveCallSessionProvider callId={callId} autoJoin={true}>
          <LiveCallSession />
        </LiveCallSessionProvider>
      </CallProvider>
    </PageWrapper>
  );
};

export default LiveCallSessionPage;
