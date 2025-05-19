'use client';
import { useCall } from '@/hooks';
import { useLiveCallSession } from '@/hooks/use-live-call-session';
import { RTVIEvent } from '@pipecat-ai/client-js';
import { useRTVIClientEvent } from '@pipecat-ai/client-react';
import { useRouter } from 'next/navigation';

export const RTVIStatusUpdater = () => {
  const { callId } = useCall();
  const { setStatus } = useLiveCallSession();
  const router = useRouter();

  useRTVIClientEvent(RTVIEvent.BotReady, () => {
    console.debug('BotReady');
    setStatus((prev) => ({
      ...prev,
      botReady: true,
    }));
  });

  useRTVIClientEvent(RTVIEvent.Disconnected, () => {
    console.debug('Client Disconnected');
    setStatus((prev) => ({
      ...prev,
      disconnected: true,
      connected: false,
      connecting: false,
      botReady: false,
    }));

    router.replace(`/calls/${callId}`);
  });

  useRTVIClientEvent(RTVIEvent.BotDisconnected, () => {
    console.debug('Bot Disconnected...');
    setStatus((prev) => ({
      ...prev,
      botConnected: false,
      botReady: false,
    }));
  });

  useRTVIClientEvent(RTVIEvent.BotConnected, () => {
    console.debug('BotConnected');
    setStatus((prev) => ({
      ...prev,
      botConnected: true,
    }));
  });

  useRTVIClientEvent(RTVIEvent.Connected, () => {
    console.debug('Client Connected');
    setStatus((prev) => ({
      ...prev,
      disconnected: false,
      connected: true,
      connecting: false,
      pending: false,
    }));
  });

  useRTVIClientEvent(RTVIEvent.Error, (err) => {
    console.error('RTVI Error', err);
  });

  return null;
};
