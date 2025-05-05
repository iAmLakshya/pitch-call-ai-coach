import { BaseEntity as BaseEntityInterface } from '@/types';

export abstract class BaseModel implements BaseEntityInterface {
  public id?: string;
  public createdAt?: Date;
  public updatedAt?: Date;
}
