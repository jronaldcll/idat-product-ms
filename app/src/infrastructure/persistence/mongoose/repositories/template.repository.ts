import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ITemplateRepository } from 'src/application/port/template.repository';
import { Template, TemplateProps } from 'src/domain/entities/template';
import { TemplateMongo, TemplateDocument } from '../entities/template.entity';
import { TemplateMapper } from '../mappers/template.mapper';
import { FilterResult } from 'src/domain/entities/filter';

@Injectable()
export class TemplateRepository implements ITemplateRepository {
  constructor(
    @InjectModel(TemplateMongo.name) private readonly templateModel: Model<TemplateDocument>,
  ) {}

  async create(data: Template): Promise<Template> {
    const newEntity = new this.templateModel({
      name: data.name,
      description: data.description,
      active: data.active,
      audit: { createdAt: new Date() },
    });
    const saved = await newEntity.save();
    return TemplateMapper.toDomain(saved);
  }

  async findById(id: string): Promise<Template | null> {
    const found = await this.templateModel.findById(id).exec();
    return found ? TemplateMapper.toDomain(found) : null;
  }

  async findByFilter(
    filter: Partial<TemplateProps>,
    pageIndex: number,
    pageSize: number,
  ): Promise<FilterResult<Template>> {
    const query: Record<string, unknown> = { active: true };
    if (filter.name) {
      query.name = { $regex: filter.name, $options: 'i' };
    }
    // Add other filterable fields here

    const total = await this.templateModel.countDocuments(query);
    const items = await this.templateModel
      .find(query)
      .skip(pageIndex * pageSize)
      .limit(pageSize)
      .exec();

    return new FilterResult(
      items.map(TemplateMapper.toDomain),
      pageIndex,
      total,
    );
  }

  async update(id: string, data: Partial<TemplateProps>): Promise<void> {
    await this.templateModel.updateOne({ _id: id }, { 
      ...data,
      'audit.updatedAt': new Date(),
    }).exec();
  }

  async delete(id: string): Promise<void> {
    await this.templateModel.updateOne({ _id: id }, { 
      active: false,
      'audit.updatedAt': new Date(),
    }).exec();
  }
}
