import { Model, QueryFilter, Types, UpdateQuery } from 'mongoose';
import { AbstractDocument } from './abstract.schema';
import { Logger, NotFoundException } from '@nestjs/common';

export abstract class AbstractRepository<TDocument extends AbstractDocument> {
  protected readonly logger: Logger;
  constructor(protected readonly model: Model<TDocument>) {}

  async create(document: Omit<TDocument, '_id'>): Promise<TDocument> {
    const createDocument = new this.model({
      ...document,
      _id: new Types.ObjectId(),
    });
    return (await createDocument.save()).toJSON() as unknown as TDocument;
  }

  async findOne(filterQuery: QueryFilter<TDocument>): Promise<TDocument> {
    const document = await this.model
      .findOne(filterQuery)
      .lean<TDocument>(true);
    if (!document) {
      this.logger.warn('Doc was not found with filterQuery', filterQuery);
      throw new NotFoundException('Doc was mot found');
    }
    return document;
  }

  async findOneAndUpdate(
    filterQuery: QueryFilter<TDocument>,
    updateData: UpdateQuery<TDocument>,
  ): Promise<TDocument> {
    const document = await this.model
      .findOneAndUpdate(filterQuery, updateData, { new: true })
      .lean<TDocument>(true);
    if (!document) {
      this.logger.warn('Doc not found', filterQuery);
      throw new NotFoundException('Doc not found');
    }
    return document;
  }

  async find(filterQuery: QueryFilter<TDocument>): Promise<TDocument[]> {
    const docs = await this.model.find(filterQuery).lean<TDocument[]>(true);
    if (!docs) {
      this.logger.warn('docs not found for filterQuery', filterQuery);
      throw new NotFoundException('docs not found');
    }
    return docs;
  }

  async findOneAndDelete(
    filterQuery: QueryFilter<TDocument>,
  ): Promise<TDocument> {
    const docs = await this.model
      .findOneAndDelete(filterQuery)
      .lean<TDocument>(true);
    if (!docs) {
      this.logger.warn('docs not found for filterQuery', filterQuery);
      throw new NotFoundException('docs not found');
    }
    return docs;
  }
}
