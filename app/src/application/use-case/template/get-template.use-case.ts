import { Injectable, NotFoundException } from '@nestjs/common';
import { ITemplateRepository } from 'src/application/port/template.repository';
import { Template } from 'src/domain/entities/template';

@Injectable()
export class GetTemplateUseCase {
  constructor(private readonly repository: ITemplateRepository) {}
  async execute(id: string): Promise<Template> {
    const result = await this.repository.findById(id);
    if (!result) throw new NotFoundException('Template not found');
    return result;
  }
}