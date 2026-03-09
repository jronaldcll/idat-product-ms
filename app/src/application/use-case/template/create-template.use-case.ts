import { Injectable } from '@nestjs/common';
import { ITemplateRepository } from 'src/application/port/template.repository';
import { Template, TemplateProps } from 'src/domain/entities/template';

@Injectable()
export class CreateTemplateUseCase {
  constructor(private readonly repository: ITemplateRepository) {}
  async execute(data: Omit<TemplateProps, 'id' | 'active'>): Promise<Template> {
    const entity = new Template({ ...data, active: true });
    return this.repository.create(entity);
  }
}