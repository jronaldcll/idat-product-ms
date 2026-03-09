import { Injectable, NotFoundException } from '@nestjs/common';
import { ITemplateRepository } from 'src/application/port/template.repository';
import { TemplateProps } from 'src/domain/entities/template';

@Injectable()
export class UpdateTemplateUseCase {
  constructor(private readonly repository: ITemplateRepository) {}
  async execute(id: string, data: Partial<TemplateProps>): Promise<void> {
    const exists = await this.repository.findById(id);
    if (!exists) throw new NotFoundException('Template not found');
    return this.repository.update(id, data);
  }
}