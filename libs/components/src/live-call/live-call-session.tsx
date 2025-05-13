import { useCall } from '@/hooks/use-call';
import { useLiveCallSession } from '@/hooks/use-live-call-session';
import { useIsMobile } from '@/hooks/use-mobile';
import { PageLoader } from '@/ui/page-loader';
import { RTVIClientAudio } from '@pipecat-ai/client-react';
import { LiveCallTranscription } from './live-call-transcriptions';
import { RTVIStatusUpdater } from './rtvi-status-updater';
import { VirtualPhone } from './virtual-phone';
import { CallScreen } from './virtual-phone-call-screen';
export const LiveCallSession = () => {
  const isMobile = useIsMobile();
  const { callId } = useCall();
  const { transcriptionVisible } = useLiveCallSession();

  if (!callId) return <PageLoader />;
  return (
    <main className="flex w-full h-full justify-center items-center">
      <RTVIClientAudio />
      <RTVIStatusUpdater />
      <div className="relative h-[85vh] max-w-7xl animate w-full transition-all duration-300 ease-in-out ">
        <div className={`flex h-full justify-end`}>
          <div
            className={`bg-white shadow-md rounded-md h-full  overflow-hidden py-5 border rounded-r-none ${
              transcriptionVisible ? 'flex-1 ' : 'w-0 border-none shadow-none'
            } transition-all duration-300 ease-in-out`}
          >
            <LiveCallTranscription />
          </div>
          <div className="w-[calc(93vh/2)]  min-w-[400px]"></div>
        </div>
        <div
          className={
            isMobile
              ? ''
              : `absolute right-0  top-1/2 -translate-y-1/2 transition-all duration-300 ease-in-out ${
                  transcriptionVisible ? '' : 'flex justify-center left-0'
                }`
          }
        >
          <VirtualPhone>
            <CallScreen />
          </VirtualPhone>
        </div>
      </div>
    </main>
  );
};

export default VirtualPhone;
