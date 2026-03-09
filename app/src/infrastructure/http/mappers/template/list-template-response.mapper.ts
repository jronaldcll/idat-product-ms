import { Template } from 'src/domain/entities/template';

export class ListTemplateResponseMapper {
  static toResponse(data: Template) {
    return {
      id: data.id,
      name: data.name,
      description: data.description,
      active: data.active,
      createdAt: data.createdAt,
      createdBy: data.createdBy,
      updatedAt: data.updatedAt,
      updatedBy: data.updatedBy,
    };
  }
}
