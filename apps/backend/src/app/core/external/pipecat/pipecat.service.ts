import { Injectable, InternalServerErrorException } from '@nestjs/common';

@Injectable()
export class PipecatService {
  private publicApiKey: string;

  private loadApiKeys() {
    const pipecat_cloud_public_api_key = process.env['PIPECAT_PUB_API_KEY'];
    if (!pipecat_cloud_public_api_key)
      throw new InternalServerErrorException(
        'PIPECAT_PUB_API_KEY is not defined'
      );
    this.publicApiKey = pipecat_cloud_public_api_key;
  }

  public getPublicApiKey(): string {
    if (!this.publicApiKey) this.loadApiKeys();
    return this.publicApiKey;
  }
}
