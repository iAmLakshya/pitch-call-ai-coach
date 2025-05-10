import { LLMRole } from '@/types';
import { RTVIEvent, TranscriptData } from '@pipecat-ai/client-js';
import { useRTVIClientEvent } from '@pipecat-ai/client-react';
import { useCallback, useEffect, useRef, useState } from 'react';

interface TranscriptionMessage {
  id: string;
  role: LLMRole;
  content: string;
  timestamp: number;
  createdAt: Date;
  final: boolean;
}

export const LiveCallTranscription = () => {
  const [transcriptions, setTranscriptions] = useState<TranscriptionMessage[]>(
    []
  );
  const lastTranscriptRef = useRef<HTMLLIElement>(null);

  // Track when users start speaking for proper message grouping
  const userStartedSpeakingTime = useRef<Date>(null);
  const assistantStartedSpeakingTime = useRef<Date>(null);

  const addTranscriptionChunk = useCallback(
    ({
      role,
      content,
      final,
      createdAt = new Date(),
      replace = false,
    }: {
      role: LLMRole;
      content: string;
      final: boolean;
      createdAt?: Date;
      replace?: boolean;
    }) => {
      setTranscriptions((prevTranscriptions) => {
        // Find the latest non-final message for this role
        const matchingMessageIdx = prevTranscriptions.findIndex(
          (m) => m.role === role && !m.final
        );
        const matchingMessage = prevTranscriptions[matchingMessageIdx];

        if (!matchingMessage) {
          // Create a new message
          const newMessage: TranscriptionMessage = {
            id: Math.round(Math.random() * 1e6).toString(36),
            role,
            content,
            timestamp: createdAt.getTime(),
            createdAt,
            final,
          };
          return [...prevTranscriptions, newMessage];
        }

        // Update existing message
        const updatedMessages = [...prevTranscriptions];
        updatedMessages[matchingMessageIdx] = {
          ...matchingMessage,
          content: replace ? content : matchingMessage.content + content,
          final,
        };

        // Remove empty user messages when they're finalized
        if (
          final &&
          role === LLMRole.USER &&
          updatedMessages[matchingMessageIdx].content.trim() === ''
        ) {
          return updatedMessages.filter((_, idx) => idx !== matchingMessageIdx);
        }

        return updatedMessages;
      });
    },
    []
  );

  // Handle user transcripts
  useRTVIClientEvent(
    RTVIEvent.UserStartedSpeaking,
    useCallback(() => {
      userStartedSpeakingTime.current = new Date();
      addTranscriptionChunk({
        role: LLMRole.USER,
        content: '',
        final: false,
        createdAt: userStartedSpeakingTime.current,
      });
    }, [addTranscriptionChunk])
  );

  useRTVIClientEvent(
    RTVIEvent.UserTranscript,
    useCallback(
      (data: TranscriptData) => {
        // Use the timestamp from when the user started speaking
        const createdAt = userStartedSpeakingTime.current || new Date();

        addTranscriptionChunk({
          role: LLMRole.USER,
          content: data.text,
          final: data.final,
          createdAt,
          replace: true,
        });

        if (data.final) {
          userStartedSpeakingTime.current = null;
        }
      },
      [addTranscriptionChunk]
    )
  );

  // Handle assistant transcripts
  useRTVIClientEvent(
    RTVIEvent.BotStartedSpeaking,
    useCallback(() => {
      assistantStartedSpeakingTime.current = new Date();
      addTranscriptionChunk({
        role: LLMRole.ASSISTANT,
        content: '',
        final: false,
        createdAt: assistantStartedSpeakingTime.current,
      });
    }, [addTranscriptionChunk])
  );

  useRTVIClientEvent(
    RTVIEvent.BotTranscript,
    useCallback(
      (data: any) => {
        // Use the timestamp from when the bot started speaking
        const createdAt = assistantStartedSpeakingTime.current || new Date();

        addTranscriptionChunk({
          role: LLMRole.ASSISTANT,
          content: ' ' + data.text, // Add space for better word separation
          final: data.final,
          createdAt,
        });

        if (data.final) {
          assistantStartedSpeakingTime.current = null;
        }
      },
      [addTranscriptionChunk]
    )
  );

  // Alternative: If BotTranscript doesn't have a final flag, use BotStoppedSpeaking
  useRTVIClientEvent(
    RTVIEvent.BotStoppedSpeaking,
    useCallback(() => {
      const createdAt = assistantStartedSpeakingTime.current;
      if (createdAt) {
        addTranscriptionChunk({
          role: LLMRole.ASSISTANT,
          content: '',
          final: true,
          createdAt,
        });
        assistantStartedSpeakingTime.current = null;
      }
    }, [addTranscriptionChunk])
  );

  // Auto-scroll to bottom
  useEffect(() => {
    lastTranscriptRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'end',
    });
  }, [transcriptions]);

  if (transcriptions.length === 0) {
    return <EmptyTranscriptionPlaceHolder />;
  }

  // Sort by creation time to ensure proper order
  const sortedTranscriptions = [...transcriptions].sort(
    (a, b) => a.timestamp - b.timestamp
  );

  return (
    <ul className="h-full space-y-2.5 overflow-y-auto py-5 px-5 scrollbar-none">
      {sortedTranscriptions.map((item, index) => (
        <li
          key={item.id}
          ref={
            index === sortedTranscriptions.length - 1 ? lastTranscriptRef : null
          }
        >
          <TranscriptionItem
            id={item.id}
            content={item.content}
            role={item.role}
            timestamp={item.timestamp}
            final={item.final}
          />
        </li>
      ))}
    </ul>
  );
};

interface TranscriptionItemProps {
  id: string;
  content: string;
  role: LLMRole;
  timestamp: number;
  final?: boolean;
}

export const TranscriptionItem = ({
  content,
  role,
  final = true,
}: TranscriptionItemProps) => {
  return (
    <div
      className={`flex
        ${role === LLMRole.ASSISTANT ? 'justify-start' : ''}
        ${role === LLMRole.USER ? 'justify-end' : ''}
        ${role === LLMRole.SYSTEM ? 'justify-center' : ''}
      `}
    >
      <span
        className={`shadow-sm p-2.5 max-w-[80%] rounded-lg text-sm
          ${
            role === LLMRole.ASSISTANT
              ? 'justify-start rounded-bl-none bg-blue-500 text-white'
              : ''
          }
          ${role === LLMRole.USER ? 'justify-end rounded-br-none bg-white' : ''}
          ${
            role === LLMRole.SYSTEM
              ? 'text-gray-600 bg-gray-50 !shadow-none justify-center text-center'
              : ''
          }
          ${!final ? 'opacity-80' : ''}
        `}
      >
        {content || <span className="text-gray-400 italic">...</span>}
      </span>
    </div>
  );
};

export const EmptyTranscriptionPlaceHolder = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <div className="text-2xl font-bold mb-2">No transcriptions yet</div>
      <div className="text-gray-500">Converse to see transcriptions</div>
    </div>
  );
};
