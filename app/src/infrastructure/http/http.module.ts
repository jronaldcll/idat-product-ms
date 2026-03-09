import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './controllers/app.controller';
import { TemplateController } from './controllers/template.controller';
import { CreateTemplateUseCase } from 'src/application/use-case/template/create-template.use-case';
import { DeleteTemplateUseCase } from 'src/application/use-case/template/delete-template.use-case';
import { GetTemplateUseCase } from 'src/application/use-case/template/get-template.use-case';
import { ListTemplateUseCase } from 'src/application/use-case/template/list-template.use-case';
import { UpdateTemplateUseCase } from 'src/application/use-case/template/update-template.use-case';

const useCase = [
  CreateTemplateUseCase,
  DeleteTemplateUseCase,
  GetTemplateUseCase,
  ListTemplateUseCase,
  UpdateTemplateUseCase
];

@Module({
  imports: [ConfigModule],
  controllers: [
    TemplateController,AppController],
  providers: [...useCase],
  exports: [],
})
export class HttpModule { }
