import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsUUID, MaxLength, MinLength } from 'class-validator';

export class CreatePositionDto {
  @ApiProperty({ example: 'CTO' })
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  name!: string;

  @ApiPropertyOptional({ example: 'Chief Technology Officer' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;

  @ApiPropertyOptional({
    description: 'UUID of the managing position this role reports to. Null only for CEO.',
    example: 'b7b79d52-3d7d-4f64-8f8c-2f8db8355f92',
  })
  @IsOptional()
  @IsUUID()
  parentId?: string;
}

