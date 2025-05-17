import { Injectable } from '@nestjs/common';
import { RubricsRepository } from './rubrics.repository';
import { PaginationRequest, Rubric } from '@/types';
import { CreateRubricDto, UpdateRubricDto } from './rubrics.dto';

@Injectable()
export class RubricsService {
  constructor(private readonly rubricsRepository: RubricsRepository) {}

  public async getRubricById(rubricId: string) {
    return this.rubricsRepository.findById(rubricId);
  }

  public async listRubrics({
    filter,
    ...paginationOptions
  }: PaginationRequest) {
    return this.rubricsRepository.paginate(filter, paginationOptions);
  }

  public async createRubric(payload: CreateRubricDto): Promise<Rubric> {
    payload.items = payload.items.map((item) => ({
      id: Math.random().toString(36).substring(2, 15),
      ...item,
    }));
    return this.rubricsRepository.create(payload);
  }

  public async updateRubric(rubricId: string, payload: UpdateRubricDto) {
    return this.rubricsRepository.update(rubricId, payload);
  }
}
