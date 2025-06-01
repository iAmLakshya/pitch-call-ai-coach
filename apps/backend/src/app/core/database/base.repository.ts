import { PaginationOptions, PaginationResult } from '@/types';
import {
  BadRequestException,
  ConflictException,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import {
  Model,
  Error as MongooseError,
  ProjectionType,
  RootFilterQuery,
  UpdateQuery,
} from 'mongoose';

export abstract class BaseRepository<T> {
  protected readonly model: Model<T>;

  constructor(protected selectedModel: Model<T>) {
    if (new.target === BaseRepository) {
      throw new TypeError('Cannot construct BaseRepository instances directly');
    }
    if (!selectedModel) {
      throw new Error('Mongoose model must be provided to the repository');
    }
    this.model = selectedModel;
  }

  /**
   * Converts a Mongoose document to a plain JavaScript object
   * @param doc - Mongoose document or array of documents
   * @returns Plain JavaScript object or array of objects
   */
  protected toObject<D>(doc: D): D {
    if (!doc) return doc as any;

    if (Array.isArray(doc)) {
      return doc.map((item) => this.toObject(item)) as any;
    }

    if (doc && typeof (doc as any).toObject === 'function') {
      // Remove MongoDB/Mongoose specific fields
      const object = (doc as any).toObject({ getters: true });

      // Convert MongoDB ObjectId to string for the id field
      if (object._id) {
        object.id = object._id.toString();
        delete object._id;
      }

      // Remove version key
      if (object.__v !== undefined) {
        delete object.__v;
      }

      return object;
    }

    return doc as any;
  }

  protected handleMongoError(error, context: string): never {
    const prefix = `${this.model.modelName}(${context}): `;

    if (error.code === 11000) {
      const keys = error.keyValue
        ? Object.keys(error.keyValue).join(', ')
        : 'unique field(s)';
      throw new ConflictException(`${prefix}Duplicate key error for ${keys}.`);
    }

    if (error instanceof MongooseError.ValidationError) {
      const messages = Object.values(error.errors)
        .map((e) => e.message)
        .join(', ');
      throw new BadRequestException(`${prefix}Validation failed: ${messages}`);
    }

    if (error instanceof MongooseError.CastError) {
      throw new BadRequestException(
        `${prefix}Invalid format for field ${error.path}: ${error.value}`
      );
    }

    console.error(`${prefix}Unhandled Mongoose/DB Error:`, error);
    throw new InternalServerErrorException(
      `${prefix}A database error occurred.`
    );
  }

  public async findAll(filter?: RootFilterQuery<T>): Promise<T[]> {
    try {
      const docs = await this.model.find(filter || {}).exec();
      return this.toObject(docs);
    } catch (error) {
      this.handleMongoError(error, 'findAll');
    }
  }

  public async findById(id: string): Promise<T> {
    let doc: T | null;
    try {
      doc = await this.model.findById(id).exec();
    } catch (error) {
      if (error instanceof MongooseError.CastError) {
        throw new BadRequestException(`Invalid ID format: ${id}`);
      }
      this.handleMongoError(error, `findById(${id})`);
    }

    if (!doc) {
      throw new NotFoundException(`Document with ID ${id} not found.`);
    }
    return this.toObject(doc);
  }

  public async findOne(filter: RootFilterQuery<T>): Promise<T> {
    let doc: T | null;
    try {
      doc = await this.model.findOne(filter).exec();
    } catch (error) {
      this.handleMongoError(
        error,
        `findOne with filter ${JSON.stringify(filter)}`
      );
    }

    if (!doc) {
      throw new NotFoundException(`Document matching filter not found.`);
    }
    return this.toObject(doc);
  }

  public async create(data: Omit<Omit<T, 'id'>, '_id'>): Promise<T> {
    try {
      const doc = await this.model.create(data);
      return this.toObject(doc);
    } catch (error) {
      this.handleMongoError(error, 'create');
    }
  }

  public async update(
    id: string,
    data: UpdateQuery<Partial<T>>,
    projection?: ProjectionType<T>
  ): Promise<T> {
    try {
      const updatedDoc = await this.model
        .findByIdAndUpdate(id, data, {
          new: true,
          runValidators: true,
          projection,
        })
        .exec();

      if (!updatedDoc) {
        throw new NotFoundException(
          `Document with ID ${id} not found for update.`
        );
      }
      return this.toObject(updatedDoc);
    } catch (error) {
      if (error instanceof MongooseError.CastError && error.path === '_id') {
        throw new BadRequestException(`Invalid ID format for update: ${id}`);
      }
      this.handleMongoError(error, `update(${id})`);
    }
  }

  public async delete(id: string): Promise<T> {
    try {
      const deletedDoc = await this.model.findByIdAndDelete(id).exec();
      if (!deletedDoc) {
        throw new NotFoundException(
          `Document with ID ${id} not found for deletion.`
        );
      }
      return this.toObject(deletedDoc);
    } catch (error) {
      if (error instanceof MongooseError.CastError && error.path === '_id') {
        throw new BadRequestException(`Invalid ID format for delete: ${id}`);
      }
      this.handleMongoError(error, `delete(${id})`);
    }
  }

  public async paginate(
    filter: RootFilterQuery<T> = {},
    options: PaginationOptions = {}
  ): Promise<PaginationResult<T>> {
    const {
      page = 1,
      limit = 10,
      sort = { createdAt: -1 },
      select,
      populate,
    } = options;

    const cleanPage = Math.max(1, parseInt(`${page}`, 10) || 1);
    const cleanLimit = Math.max(1, parseInt(`${limit}`, 10) || 10);
    const skip = (cleanPage - 1) * cleanLimit;

    try {
      const countPromise = this.model.countDocuments(filter).exec();

      let query = this.model
        .find(filter)
        .sort(sort)
        .skip(skip)
        .limit(cleanLimit);

      if (select) {
        query = query.select(select);
      }
      if (populate) {
        query = query.populate(populate);
      }
      const docsPromise = query.exec();

      const [totalDocs, docs] = await Promise.all([countPromise, docsPromise]);
      const totalPages = Math.ceil(totalDocs / cleanLimit);
      const hasNextPage = cleanPage < totalPages;
      const hasPrevPage = cleanPage > 1;

      return {
        data: this.toObject(docs),
        pagination: {
          total: totalDocs,
          limit: cleanLimit,
          page: cleanPage,
          totalPages: totalPages,
          hasNextPage: hasNextPage,
          hasPrevPage: hasPrevPage,
          nextPage: hasNextPage ? cleanPage + 1 : null,
          prevPage: hasPrevPage ? cleanPage - 1 : null,
        },
      };
    } catch (error) {
      console.error('Error during pagination:', error);
      throw new InternalServerErrorException(
        'Failed to retrieve paginated data.'
      );
    }
  }
}
