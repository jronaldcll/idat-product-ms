import { Template, TemplateProps } from 'src/domain/entities/template';
import { FilterResult } from 'src/domain/entities/filter';

export abstract class ITemplateRepository {
  abstract create(data: Template): Promise<Template>;
  abstract findById(id: string): Promise<Template | null>;
  abstract findByFilter(
    filter: Partial<TemplateProps>,
    pageIndex: number,
    pageSize: number,
  ): Promise<FilterResult<Template>>;
  abstract update(id: string, data: Partial<TemplateProps>): Promise<void>;
  abstract delete(id: string): Promise<void>;
}
