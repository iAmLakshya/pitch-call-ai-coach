import { useCall, useReport } from '@/hooks';
import { ReportStatus, RubricItemEvaluationStatus } from '@/types';
import { Card } from '@/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/ui/tabs';
import { CheckCircle2Icon, Loader2Icon, XCircleIcon } from 'lucide-react';
import moment from 'moment';
import { useEffect } from 'react';
import { PitchFeedbacks } from './pitch-feedbacks';
import { PitchScore } from './pitch-score';
import { PitchSummary } from './pitch-summary';
import { PitchTranscription } from './pitch-trancription';

export const PitchDetails = () => {
  const { report, loading, refresh } = useReport();
  const { callDetails } = useCall();

  useEffect(() => {
    const timer = setInterval(() => {
      if (report?.status === ReportStatus.COMPLETED) {
        clearInterval(timer);
        console.log('report completed');
      } else {
        refresh?.();
        console.log('refreshing report');
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [report]);

  if (loading && !report) return 'Loading report';

  return (
    <div>
      <div className="text-center lg:text-left bg-primary -m-4 p-4 lg:px-10 lg:pt-10 lg:-mx-10 lg:-mt-10 pb-60! -mb-54 md:rounded-t-md">
        <span className="text-gray-300 text-sm">
          On {moment(callDetails?.createdAt).format('Do MMMM, YYYY')}, call with
        </span>
        <h1 className="text-4xl font-semibold text-white ">
          {callDetails?.agent?.name}
        </h1>
      </div>

      {report?.status === ReportStatus.COMPLETED ? (
        <ReportData />
      ) : (
        <ReportInProgress />
      )}
    </div>
  );
};

const ReportInProgress = () => {
  const { report } = useReport();

  return (
    <Card className="text-gray-900 mt-10 p-6">
      <p className="text-xl font-semibold">
        Your call Analysis in progress ...{' '}
      </p>
      <ul className="flex flex-col gap-2.5">
        {report?.evaluatedItems?.map?.((item) => (
          <li key={item.id} className="flex gap-2 items-center text-gray-800">
            {item?.status !== RubricItemEvaluationStatus.COMPLETED ? (
              <Loader2Icon className="animate-spin text-gray-500" />
            ) : (
              <CheckCircle2Icon className="text-green-600" />
            )}
            <span className="text-lg">{item.parameter}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
};

const ReportData = () => {
  return (
    <Tabs defaultValue={'score'}>
      <div className="w-full flex justify-center lg:justify-start">
        <TabsList className="mb-2.5 w-full max-w-2xl bg-transparent">
          <TabsTrigger
            value="score"
            className="rounded-full  h-8 text-white data-[state=active]:text-black"
          >
            Analysis
          </TabsTrigger>
          {/* <TabsTrigger
              value="summary"
              className="rounded-full  h-8 text-white data-[state=active]:text-black"
            >
              Summary
            </TabsTrigger> */}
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
        <PitchSummary />
        <PitchFeedbacks />

        {/* <PitchImprovementAreas /> */}
      </TabsContent>
      {/* <TabsContent value="summary">
          <PitchSummary />
          <PitchFeedbacks />
        </TabsContent> */}
      <TabsContent value="transcription">
        <PitchTranscription />
      </TabsContent>
    </Tabs>
  );
};
