'use client';
import { LogLevel, RTVIClient, RTVIClientParams } from '@pipecat-ai/client-js';
import { DailyTransport } from '@pipecat-ai/daily-transport';
import { getFirebaseClientAuth } from './firebase/client';

export const getRTVIClient = (callId: string) => {
  const client = new RTVIClient({
    params: {
      baseUrl: `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/me/calls/${callId}/rtvi`,
      endpoints: {
        connect: '/connect',
      },
    },
    transport: new DailyTransport(),
    enableMic: true,

    customConnectHandler: async (
      params: RTVIClientParams,
      timeout: any,
      abortController: AbortController
    ): Promise<void> => {
      const connectUrl = client.constructUrl('connect');
      return await fetch(connectUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${
            (await getFirebaseClientAuth().currentUser?.getIdToken()) ?? ''
          }`,
        },
        signal: abortController?.signal,
      }).then((res) => {
        clearTimeout(timeout); // Clear the start timeout (if set)

        if (res.ok) {
          return res.json();
        }
        return Promise.reject(res);
      });
    },
  });

  client.setLogLevel(LogLevel.INFO);
  return client;
};
