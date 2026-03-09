import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { BaseMongoEntity } from './base.entity';

export type TemplateDocument = HydratedDocument<TemplateMongo>;

@Schema({ collection: 'templates', timestamps: false, versionKey: false })
export class TemplateMongo extends BaseMongoEntity {
  @Prop({ required: true, unique: true })
  name: string;

  @Prop()
  description: string;
}

export const TemplateSchema = SchemaFactory.createForClass(TemplateMongo);
