import { Injectable, NotFoundException } from '@nestjs/common';
import { ITemplateRepository } from 'src/application/port/template.repository';

@Injectable()
export class DeleteTemplateUseCase {
  constructor(private readonly repository: ITemplateRepository) {}
  async execute(id: string): Promise<void> {
    const exists = await this.repository.findById(id);
    if (!exists) throw new NotFoundException('Template not found');
    return this.repository.delete(id);
  }
}