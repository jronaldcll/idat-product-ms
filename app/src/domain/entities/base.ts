import { Entity } from 'src/core/entities/entity';
import { Audit } from 'src/domain/entities/audit';

export interface BaseEntityProps {
  active: boolean;
  audit?: Audit;
}

export abstract class BaseEntity<Props extends BaseEntityProps> extends Entity<Props> {
  protected constructor(props: Props) {
    super(props);
  }

  get active(): boolean { return this.props.active; }
  get audit(): Audit | undefined { return this.props.audit; }
  get createdAt(): Date | undefined { return this.props.audit?.createdAt; }
  get createdBy(): string | undefined { return this.props.audit?.createdBy; }
  get updatedAt(): Date | undefined { return this.props.audit?.updatedAt; }
  get updatedBy(): string | undefined { return this.props.audit?.updatedBy; }
}
