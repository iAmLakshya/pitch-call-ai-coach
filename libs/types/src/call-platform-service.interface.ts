import { CallServiceProvider } from './call.interface';

export class CallPlatformService {
  startSession!: (
    botId: string,
    data: {
      callId: string;
      voiceId: string;
      prompt: string;
    }
  ) => Promise<CallServiceProvider>;
}
