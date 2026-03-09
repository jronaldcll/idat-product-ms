import { Template } from 'src/domain/entities/template';
import { Audit } from 'src/domain/entities/audit';
import { TemplateMongo, TemplateDocument } from '../entities/template.entity';

export class TemplateMapper {
  public static toDomain(templateMongo: TemplateDocument): Template {
    const audit = templateMongo.audit
      ? new Audit({
          createdAt: templateMongo.audit?.createdAt,
          createdBy: templateMongo.audit?.createdBy,
          updatedAt: templateMongo.audit?.updatedAt,
          updatedBy: templateMongo.audit?.updatedBy,
        })
      : undefined;

    return new Template({
      id: templateMongo._id.toString(),
      name: templateMongo.name,
      description: templateMongo.description,
      active: templateMongo.active,
      audit,
    });
  }

  public static toPersistence(domainTemplate: Template): Partial<TemplateMongo> {
    return {
      name: domainTemplate.name,
      description: domainTemplate.description,
      active: domainTemplate.active,
    };
  }
}
