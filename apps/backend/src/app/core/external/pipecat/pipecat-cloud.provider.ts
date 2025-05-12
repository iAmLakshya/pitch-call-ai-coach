import {
  CallPlatformService,
  CallServiceProvider,
  CallServiceProviderPlatform,
} from '@/types';
import { PipecatService } from './pipecat.service';
import { Injectable, InternalServerErrorException } from '@nestjs/common';

@Injectable()
export class PipecatCloudProvider implements CallPlatformService {
  constructor(private readonly pipecatService: PipecatService) {}
  public async startSession(
    botId: string,
    body: { callId: string; voiceId: string; prompt: string }
  ): Promise<CallServiceProvider> {
    const api_key = this.pipecatService.getPublicApiKey();

    try {
      const response = await fetch(
        `https://api.pipecat.daily.co/v1/public/${botId}/start`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${api_key}`,
          },
          body: JSON.stringify({
            createDailyRoom: true,
            body,
          }),
        }
      );

      const resData: {
        dailyRoom: string;
        dailyToken: string;
      } = await response.json();

      // return daily room and toke
      return {
        roomUrl: resData.dailyRoom,
        roomToken: resData.dailyToken,
        servicePlatform: CallServiceProviderPlatform.DAILY,
      };
    } catch (e) {
      console.error('Error starting pipecat cloud agent session', e);
      throw new InternalServerErrorException('Error starting agent session');
    }
  }
}
