import { Prop, Schema } from '@nestjs/mongoose';

@Schema({ _id: false })
export class AuditEntity {
  @Prop()
  createdBy?: string;

  @Prop()
  createdAt?: Date;

  @Prop()
  updatedBy?: string;

  @Prop()
  updatedAt?: Date;
}
