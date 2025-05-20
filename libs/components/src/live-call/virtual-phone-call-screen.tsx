import { useCall } from '@/hooks/use-call';
import { useLiveCallSession } from '@/hooks/use-live-call-session';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/ui/tooltip';
import { PhoneMissedIcon, ScrollTextIcon } from 'lucide-react';
import { LiveCallTimer } from './live-call-timer';

export const CallScreen = () => {
  const { callDetails } = useCall();
  const { status } = useLiveCallSession();

  return (
    <div className="w-full h-full flex flex-col items-center justify-around md:justify-between p-5 bg-gradient-to-br  from-sky-900  to-blue-950 text-gray-800">
      {/* Top: Caller Info */}
      <div className="flex flex-col items-center mt-10">
        <div
          className="w-24 h-24 rounded-full bg-gray-300 border-4 border-white shadow-sm mb-4 bg-cover bg-center"
          style={{
            backgroundImage: `url(${callDetails?.agent?.profile?.displayImage})`,
          }}
        >
          {/* Avatar placeholder */}
        </div>
        <h2 className="text-3xl font-semibold text-white">
          {callDetails?.agent?.name}
        </h2>
        <LiveCallTimer />
      </div>

      <div className=" flex-1 w-full overflow-hidden hidden">
        {/* {isDisconnected ? null : <AudioVisualizer />} */}
        {/* <VoiceIndicator /> */}
      </div>

      {/* Bottom: Call Controls */}
      {status?.connected || status?.connecting ? (
        <div className=" w-full max-w-xs mb-5 flex gap-5 justify-center">
          <CallTranscriptionButton />

          <CallEndButton />
        </div>
      ) : null}
    </div>
  );
};

export const CallEndButton = () => {
  const { disconnect } = useLiveCallSession();
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger
          onClick={disconnect}
          className={`flex flex-col items-center justify-center p-3 size-16 rounded-full bg-red-500 shadow-md hover:bg-red-700 transition cursor-pointer active:bg-red-800 active:shadow-none `}
        >
          <span className="text-lg text-white">
            <PhoneMissedIcon />
          </span>
        </TooltipTrigger>
        <TooltipContent>
          <p>End Call</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export const CallTranscriptionButton = () => {
  const { toggleTranscription } = useLiveCallSession();
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger
          className={`hidden md:flex flex-col items-center justify-center p-3 size-16 rounded-full bg-gray-500 shadow-md hover:bg-gray-700 transition cursor-pointer active:bg-gray-800 active:shadow-none `}
          onClick={toggleTranscription}
        >
          <span className="text-lg text-white">
            <ScrollTextIcon />
          </span>
        </TooltipTrigger>
        <TooltipContent>
          <p>Toggle Transcripts</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
