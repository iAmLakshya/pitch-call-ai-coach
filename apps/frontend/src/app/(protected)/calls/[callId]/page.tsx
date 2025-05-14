'use client';
import { CallProvider } from '@/contexts/call.context';
import { useParams } from 'next/navigation';
import { PitchDetails } from '@/components/pitch/pitch-details';

const CallPage = () => {
  const { callId } = useParams<{ callId: string }>();

  return (
    <CallProvider callId={callId}>
      <PitchDetails />
    </CallProvider>
  );
};

export default CallPage;
