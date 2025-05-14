import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/ui/tabs';
import { PitchScore } from './pitch-score';
import { PitchImprovementAreas } from './pitch-improvement-areas';
import { Separator } from '@/ui/separator';
import { PitchSummary } from './pitch-summary';
import { PitchFeedbacks } from './pitch-feedbacks';

export const PitchDetails = () => {
  return (
    <div>
      <div className="text-center lg:text-left bg-primary -m-4 p-4 lg:px-10 lg:pt-10 lg:-mx-10 lg:-mt-10 pb-60! -mb-54 md:rounded-t-md">
        <span className="text-gray-300 text-sm">12th May, 2024</span>
        <h1 className="text-4xl font-semibold text-white ">Barry</h1>
      </div>
      <Tabs defaultValue={'score'}>
        <div className="w-full flex justify-center lg:justify-start">
          <TabsList className="mb-2.5 w-full max-w-2xl bg-transparent">
            <TabsTrigger
              value="score"
              className="rounded-full  h-8 text-white data-[state=active]:text-black"
            >
              Score
            </TabsTrigger>
            <TabsTrigger
              value="summary"
              className="rounded-full  h-8 text-white data-[state=active]:text-black"
            >
              Summary
            </TabsTrigger>
            <TabsTrigger
              value="transcription"
              className="rounded-full  h-8 text-white data-[state=active]:text-black"
            >
              Transcription
            </TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="score">
          <PitchScore />
          <PitchImprovementAreas />
        </TabsContent>
        <TabsContent value="summary">
          <PitchSummary />
          <PitchFeedbacks />
        </TabsContent>
        <TabsContent value="transcription"></TabsContent>
      </Tabs>
    </div>
  );
};
