'use client';

import { CallHistory } from '@/components/call/call-history';
import { PageWrapper } from '@/components/layout/page-wrapper';
import { VcAgentList } from '@/components/vc-agents';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/ui/tabs';

const MyCallsPage = () => {
  return (
    <PageWrapper containerClassName=" rounded-none md:rounded-md md:bg-white pt-0 lg:pt-0">
      <div className="-m-4 mt-0 lg:-m-10 lg:mt-0 ">
        <Tabs defaultValue={'call_history'} className="items-center gap-0">
          <div className="w-full flex justify-center gap-4 lg:justify-start bg-primary md:p-4 lg:px-10 lg:pt-10 md:rounded-t-md ">
            <TabsList className="mb-4 w-full max-w-xs bg-transparent">
              <TabsTrigger
                value="call_history"
                className="rounded-full  h-8 text-white data-[state=active]:text-black"
              >
                History
              </TabsTrigger>
              <TabsTrigger
                value="new_call"
                className="rounded-full  h-8 text-white data-[state=active]:text-black"
              >
                New Call
              </TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="new_call" className="bg-white w-full">
            <TabSectionHeader
              title={'Hi There 👋'}
              description="A safe space to sharpen your pitch, get expert feedback, and move one step closer to the right VCs."
            />
            <div className="p-4 lg:p-10">
              <VcAgentList />
            </div>
          </TabsContent>
          <TabsContent value="call_history" className="bg-white w-full">
            <TabSectionHeader
              title={'Past calls, future wins.'}
              description="Access call recordings, transcripts, and scores to track your progress and keep improving."
            />
            <div className="p-4 lg:p-10">
              <CallHistory />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </PageWrapper>
  );
};

interface TabSectionHeaderProps {
  title: string;
  description: string;
}
const TabSectionHeader = ({ title, description }: TabSectionHeaderProps) => {
  return (
    <div className="bg-primary p-4 lg:px-10 text-white">
      <p className="font-bold text-2xl mb-2.5">{title}</p>
      <p className="font-medium text-sm">{description}</p>
    </div>
  );
};

export default MyCallsPage;
