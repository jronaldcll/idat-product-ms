import { Injectable } from '@nestjs/common';
import { ITemplateRepository } from 'src/application/port/template.repository';
import { Template } from 'src/domain/entities/template';
import { FilterResult } from 'src/domain/entities/filter';
import { FilterTemplateDto } from 'src/infrastructure/http/dtos/template/filter-template.dto';

@Injectable()
export class ListTemplateUseCase {
  constructor(private readonly repository: ITemplateRepository) {}
  async execute(
    filter: FilterTemplateDto,
  ): Promise<FilterResult<Template>> {
    const { pageIndex = 0, pageSize = 100, ...rest } = filter;
    return this.repository.findByFilter(rest, pageIndex, pageSize);
  }
}
