'use client';

import { LiveCallSession } from '@/components/live-call/live-call-session';
import { CallProvider } from '@/contexts/call.context';
import { LiveCallSessionProvider } from '@/contexts/live-call-session.context';
import { useParams } from 'next/navigation';
const LiveCallSessionPage = () => {
  const { callId } = useParams<{ callId: string }>();

  return (
    <CallProvider callId={callId}>
      <LiveCallSessionProvider callId={callId} autoJoin={true}>
        <LiveCallSession />
      </LiveCallSessionProvider>
    </CallProvider>
  );
};

export default LiveCallSessionPage;
