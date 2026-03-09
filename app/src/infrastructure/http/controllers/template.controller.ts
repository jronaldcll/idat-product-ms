import { Controller, Get, Post, Body, Patch, Param, Delete, HttpCode, HttpStatus, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CreateTemplateUseCase } from 'src/application/use-case/template/create-template.use-case';
import { DeleteTemplateUseCase } from 'src/application/use-case/template/delete-template.use-case';
import { GetTemplateUseCase } from 'src/application/use-case/template/get-template.use-case';
import { ListTemplateUseCase } from 'src/application/use-case/template/list-template.use-case';
import { UpdateTemplateUseCase } from 'src/application/use-case/template/update-template.use-case';
import { CreateTemplateDto } from '../dtos/template/create-template.dto';
import { UpdateTemplateDto } from '../dtos/template/update-template.dto';
import { FilterTemplateDto } from '../dtos/template/filter-template.dto';
import { ListTemplateResponseMapper } from '../mappers/template/list-template-response.mapper';

@ApiTags('templates')
@Controller('api/templates')
export class TemplateController {
  constructor(
    private readonly createUseCase: CreateTemplateUseCase,
    private readonly deleteUseCase: DeleteTemplateUseCase,
    private readonly getUseCase: GetTemplateUseCase,
    private readonly listUseCase: ListTemplateUseCase,
    private readonly updateUseCase: UpdateTemplateUseCase,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createDto: CreateTemplateDto) {
    return this.createUseCase.execute(createDto);
  }

  @Get()
  async findAll(@Query() query: FilterTemplateDto) {
    const results = await this.listUseCase.execute(query);
    return {
      page: results.page,
      total: results.total,
      items: results.items.map(ListTemplateResponseMapper.toResponse),
    };
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.getUseCase.execute(id);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  update(@Param('id') id: string, @Body() updateDto: UpdateTemplateDto) {
    return this.updateUseCase.execute(id, updateDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.deleteUseCase.execute(id);
  }
}
