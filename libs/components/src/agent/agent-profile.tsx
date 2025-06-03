'use client';
import { ContainerWithGradientMeshBg } from '@/ui/gradient-mesh';
import { AgentAvatar } from './agent-avatar';
import { useAgent } from '@/hooks';
import { AgentTitle } from './agent-title';
import { AgentDetails } from './agent-details';
import { Button } from '@/ui/button';
import { Separator } from '@/ui/separator';
import { StartCall } from '../call/start-call';

export const AgentProfile = () => {
  const { agent } = useAgent();
  return (
    <div
      className="
    -m-4 -mt-20 mb-0 
    md:m-0
     lg:flex h-full"
    >
      <ContainerWithGradientMeshBg
        className=" h-fit md:rounded-md overflow-clip
       pt-14  md:pt-10  px-4 lg:px-10 gap-4 flex flex-col lg:h-full"
      >
        <div className="py-6 flex flex-col items-center justify-center  text-center gap-5">
          <AgentAvatar className="lg:size-52" />
          <div className="block lg:hidden">
            <AgentTitle />
          </div>
          <div className="hidden lg:block">
            <PitchButton />
          </div>
        </div>
      </ContainerWithGradientMeshBg>
      <div className="p-6">
        <div className="hidden lg:block space-y-5 mb-5">
          <AgentTitle nameClassName="text-3xl" />
          <Separator />
        </div>

        <AgentDetails />
        <div className="h-6 mt-6 lg:hidden" />
        <div
          className="px-6 py-3 fixed bottom-0 left-0 right-0 bg-white shadow-md lg:hidden "
          style={{ boxShadow: '0px -2px 4px 0px rgb(0 0 0 / 10%)' }}
        >
          <PitchButton />
        </div>
      </div>
    </div>
  );
};

const PitchButton = () => {
  const { agent } = useAgent();
  return (
    <StartCall agentId={agent?.id}>
      <Button size={'lg'} className="w-full lg:max-w-xs  lg:mt-6">
        Pitch to {agent?.name}
      </Button>
    </StartCall>
  );
};
