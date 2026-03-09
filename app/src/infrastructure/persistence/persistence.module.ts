import { DynamicModule, Module } from '@nestjs/common';
import { MongooseModule } from './mongoose/mongoose.module';

@Module({})
export class PersistenceModule {
  static register(): DynamicModule {
    return {
      global: true,
      module: PersistenceModule,
      imports: [MongooseModule],
      exports: [MongooseModule],
    };
  }
}
