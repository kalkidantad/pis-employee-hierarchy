
import { IsOptional, IsString, IsUUID, MaxLength, MinLength } from 'class-validator';

export class CreatePositionDto {

  @IsString()
  @MinLength(2)
  @MaxLength(120)
  name!: string;


  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;

  @IsOptional()
  @IsUUID()
  parentId?: string;
}

export class PaginationDto {
  page?: number = 1;
  limit?: number = 10;
}