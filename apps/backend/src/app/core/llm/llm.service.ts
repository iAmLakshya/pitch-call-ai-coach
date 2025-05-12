import { Injectable } from '@nestjs/common';
import { GenerateResponse, Genkit, genkit, ModelReference } from 'genkit';
import { gemini25FlashPreview0417, googleAI } from '@genkit-ai/googleai';
import {
  LLMConfigOption,
  LLMGenerateOption,
  LLMPromptOption,
  LLMRole,
} from '@/types';
import { ConfigService } from '@nestjs/config';

// TODO: Create abstraction implementation for each LLM provider

@Injectable()
export class LLMService {
  private client: { [model: string]: Genkit } = {};
  private defaultModel: ModelReference<any> = gemini25FlashPreview0417;

  constructor(private readonly configService: ConfigService) {}

  public async generate({
    prompt,
    config,
    model,
    output,
  }: LLMGenerateOption): Promise<GenerateResponse<any>> {
    const client = this.getClient(model || this.defaultModel);
    let systemPrompt = '';

    for (const message of prompt) {
      if (message.role === LLMRole.SYSTEM) {
        systemPrompt += message.content;
      }
    }

    let userPrompt = '';
    for (const message of prompt) {
      if (message.role === LLMRole.USER) {
        userPrompt += message.content;
      }
    }

    const response = await client.generate({
      system: systemPrompt || undefined,
      prompt: userPrompt,
      output: output as any, // TODO: Fix this type,
      config: {
        temperature: config?.temperature,
        maxOutputTokens: config?.maxOutputTokens,
        topK: config?.topK,
        topP: config?.topP,
        stopSequences: config?.stopSequences,
      },
    });

    return response;
  }
  private getClient(model = gemini25FlashPreview0417) {
    if (!this.client[model.name])
      this.client[model.name] = genkit({
        plugins: [
          googleAI({
            apiKey: this.configService.get('GEMINI_API_KEY'),
          }),
        ],
        model: model,
      });
    return this.client[model.name];
  }
}
