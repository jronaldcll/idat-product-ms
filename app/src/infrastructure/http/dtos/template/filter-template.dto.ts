import { ApiPropertyOptional } from '@nestjs/swagger';
import { PaginationQueryDTO } from '../common/pagination.dto';
import { IsOptional, IsString } from 'class-validator';

export class FilterTemplateDto extends PaginationQueryDTO {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  name?: string;
}
