import { PartialType } from '@nestjs/swagger';
import { CreatePositionDto } from './create-position.dto';

/**
 * Why PartialType:
 * - Keeps DTOs consistent.
 * - Reuses validation rules while making all fields optional for PATCH.
 */
export class UpdatePositionDto extends PartialType(CreatePositionDto) {}

