import { Prop, Schema } from '@nestjs/mongoose';
import { AuditEntity } from './audit.entity';

@Schema({ _id: false })
export class BaseMongoEntity {
  @Prop({ type: AuditEntity, _id: false })
  audit: AuditEntity;

  @Prop({ default: true })
  active: boolean;
}
