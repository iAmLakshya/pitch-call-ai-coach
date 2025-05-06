import { Injectable } from '@nestjs/common';
import { CallsRepository } from './calls.repository';

@Injectable()
export class CallsService {
  constructor(private readonly callsRepository: CallsRepository) {}
}
