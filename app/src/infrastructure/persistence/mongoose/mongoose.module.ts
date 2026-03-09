import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule as MongooseModuleLib } from '@nestjs/mongoose';
import { TemplateMongo, TemplateSchema } from './entities/template.entity';
import { ITemplateRepository } from 'src/application/port/template.repository';
import { TemplateRepository } from './repositories/template.repository';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModuleLib.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const user = encodeURIComponent(
          config.get<string>('MONGO_USER_NAME') ?? '',
        );
        const pass = encodeURIComponent(
          config.get<string>('MONGO_PASSWORD') ?? '',
        );
        const host = config.get<string>('MONGO_HOST_NAME') ?? '';
        const db = config.get<string>('MONGO_DATABASE') ?? '';
        const authSource = config.get<string>('MONGO_AUTH_SOURCE') ?? 'admin';
        const protocol =
          config.get<string>('MONGO_PROTOCOL') ??
          (host.includes('localhost') ||
            host.includes('127.0.0.1') ||
            host.includes(':')
            ? 'mongodb'
            : 'mongodb+srv');
        const credentials = user && pass ? `${user}:${pass}@` : '';
        const authParams = user && pass ? `&authSource=${authSource}` : '';

        return {
          uri: `${protocol}://${credentials}${host}/?retryWrites=true&w=majority${authParams}`,
          dbName: db,
          serverSelectionTimeoutMS: 5000,
          maxPoolSize: 10,
          autoIndex: config.get<string>('NODE_ENV') !== 'prod',
          appName: config.get<string>('APP_NAME') ?? 'nestjs-app',
        };
      },
    }),
    MongooseModuleLib.forFeature([
      { name: TemplateMongo.name, schema: TemplateSchema }
    ]),
  ],
  providers: [
    {
      provide: ITemplateRepository,
      useClass: TemplateRepository,
    }
  ],
  exports: [
    ITemplateRepository],
})
export class MongooseModule { }
