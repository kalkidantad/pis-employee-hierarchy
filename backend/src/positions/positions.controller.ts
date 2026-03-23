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
import { CreatePositionDto, PaginationDto } from './dto/create-position.dto';
import { UpdatePositionDto } from './dto/update-position.dto';

@ApiTags('positions')
@Controller('positions')
export class PositionsController {
  constructor(private readonly service: PositionsService) {}

  @Post()
  @ApiCreatedResponse({ description: 'Create a position' })
  @ApiBadRequestResponse({ description: 'Validation error / invalid parentId' })
  @ApiConflictResponse({ description: 'Root already exists' })
  async create(@Body() dto: CreatePositionDto) {

    return await this.service.create(dto);
  }

  @Get()
  @ApiOkResponse({ description: 'List only the top-level positions' })
  async findRoots() {
    return await this.service.findRoots();
  }

  @Get('tree')
  @ApiOkResponse({ description: 'Returns the full hierarchical tree structure' })
  async findTree() {
    return this.service.findTree();
  }

  @Get('parent-options')
  @ApiOkResponse({
    description:
      'All positions (id + name) for parent dropdowns; not paginated, minimal columns',
  })
  async findParentOptions() {
    return await this.service.findParentSelectOptions();
  }

  @Get(':id')
  @ApiOkResponse({ description: 'Get one position by id' })
  @ApiParam({ name: 'id', description: 'Position UUID' })
  async findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Get(':id/children')
  @ApiOkResponse({ description: 'Get immediate children of a position' })
  @ApiParam({ name: 'id', description: 'Position UUID' })
  async findChildren(@Param('id') id: string) {
    return await this.service.findChildrenPaginated(id, new PaginationDto());
  }

  @Patch(':id')
  @ApiOkResponse({ description: 'Update a position' })
  @ApiParam({ name: 'id', description: 'Position UUID' })
  async update(@Param('id') id: string, @Body() dto: UpdatePositionDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @ApiOkResponse({ description: 'Delete a position (if no children)' })
  @ApiParam({ name: 'id', description: 'Position UUID' })
  async remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}

