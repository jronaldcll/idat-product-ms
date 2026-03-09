import { BaseEntity, BaseEntityProps } from 'src/domain/entities/base';

export interface TemplateProps extends BaseEntityProps {
  id?: string;
  name: string;
  description?: string;
}

export class Template extends BaseEntity<TemplateProps> {
  constructor(props: TemplateProps) {
    super(props);
  }

  get id(): string { return this.props.id; }
  get name(): string { return this.props.name; }
  get description(): string { return this.props.description; }
}
