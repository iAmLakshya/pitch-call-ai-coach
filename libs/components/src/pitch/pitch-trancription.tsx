import { useApi, useCall } from '@/hooks';
import { HttpMethod, LLMRole, PaginationResult, Transcription } from '@/types';
import { Card } from '@/ui/card';
import moment from 'moment';
import { useEffect, useState } from 'react';

export const PitchTranscription = () => {
  const { callId } = useCall();
  const [transcription, setTranscription] = useState<Transcription[]>([]);
  const { data, loading } = useApi<any, PaginationResult<Transcription>>(
    `/me/calls/${callId}/transcriptions`,
    HttpMethod.GET,
    { autoFetch: true }
  );

  useEffect(() => {
    if (data?.data) {
      setTranscription(data.data);
    }
  }, [data]);

  return (
    <Card className="p-4 gap-4 min-h-[50svh]">
      <div className="flex flex-col w-full gap-4 max-w-4xl self-center">
        {loading && <span>Loading...</span>}
        {transcription.map((item, index) => (
          <TranscriptionItem item={item} key={item.id} />
        ))}
      </div>
    </Card>
  );
};

const TranscriptionItem = ({ item }: { item: Transcription }) => {
  const { callDetails } = useCall();

  return (
    <div
      className={`flex flex-col
        ${item?.role === LLMRole.ASSISTANT ? 'items-start' : ''}
        ${item?.role === LLMRole.USER ? 'items-end' : ''}
      `}
    >
      <span
        className={`shadow-sm p-2.5 max-w-[90%] md:max-w-[80%] rounded-lg text-sm mb-2.5
          ${
            item?.role === LLMRole.ASSISTANT
              ? 'justify-start rounded-bl-none bg-blue-500 text-white'
              : ''
          }
          ${
            item?.role === LLMRole.USER
              ? 'justify-end rounded-br-none bg-white'
              : ''
          }
        `}
      >
        {item?.content || <span className="text-gray-400 italic">...</span>}
      </span>
      <span className="text-xs text-gray-500">
        {item.role === LLMRole.USER ? 'You' : callDetails?.agent?.name} -{' '}
        {moment(item?.createdAt).format('LLL')}
      </span>
    </div>
  );
};
