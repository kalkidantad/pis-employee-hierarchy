import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiBadRequestResponse, ApiConflictResponse, ApiCreatedResponse, ApiOkResponse, ApiParam, ApiTags } from '@nestjs/swagger';
import { PositionsService } from './positions.service';
import { CreatePositionDto } from './dto/create-position.dto';
import { UpdatePositionDto } from './dto/update-position.dto';

@ApiTags('positions')
@Controller('positions')
export class PositionsController {
  constructor(private readonly service: PositionsService) {}

  @Post()
  @ApiCreatedResponse({ description: 'Create a position' })
  @ApiBadRequestResponse({ description: 'Validation error / invalid parentId' })
  @ApiConflictResponse({ description: 'CEO/root already exists' })
  create(@Body() dto: CreatePositionDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOkResponse({ description: 'List all positions (flat)' })
  findAll() {
    return this.service.findAllFlat();
  }

  @Get('tree')
  @ApiOkResponse({ description: 'Get full hierarchy as a tree' })
  findTree() {
    return this.service.findTree();
  }

  @Get(':id')
  @ApiOkResponse({ description: 'Get one position by id' })
  @ApiParam({ name: 'id', description: 'Position UUID' })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Get(':id/children')
  @ApiOkResponse({ description: 'Get immediate children of a position' })
  @ApiParam({ name: 'id', description: 'Position UUID' })
  findChildren(@Param('id') id: string) {
    return this.service.findChildren(id);
  }

  @Patch(':id')
  @ApiOkResponse({ description: 'Update a position' })
  @ApiParam({ name: 'id', description: 'Position UUID' })
  update(@Param('id') id: string, @Body() dto: UpdatePositionDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @ApiOkResponse({ description: 'Delete a position (if no children)' })
  @ApiParam({ name: 'id', description: 'Position UUID' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}

