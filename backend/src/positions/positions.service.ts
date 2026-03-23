import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { IsNull, Not } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository, TreeRepository } from 'typeorm';
import { PositionEntity } from './position.entity';
import { CreatePositionDto, PaginationDto } from './dto/create-position.dto';
import { UpdatePositionDto } from './dto/update-position.dto';

@Injectable()
export class PositionsService implements OnModuleInit {
  private treeRepo!: TreeRepository<PositionEntity>;

  constructor(
    @InjectRepository(PositionEntity)
    private readonly repo: Repository<PositionEntity>,
    private readonly dataSource: DataSource,
  ) {}

// lifecycle interface to initialize the tree repository after the data source is ready
// runs auto afetr the class is initialized and dependencies are injected
  onModuleInit() {
    this.treeRepo = this.dataSource.getTreeRepository(PositionEntity);
  }
// updated from hardcoding to dynamic check of the logic

  private async assertRootRules(parentId?: string) {
    const rootExists = await this.repo.findOne({ where: { parent: IsNull() } });

    // If no root exists yet, the first one needs be allowed
    if (!rootExists && parentId) {
      throw new BadRequestException('The first position created must be a root (no parentId).');
    }

    // If a root already exists, all new positions need to have a parentId
    if (rootExists && !parentId) {
      throw new BadRequestException('A root already exists. Please provide a parentId.');
    }
  }

  async create(dto: CreatePositionDto) {
    await this.assertRootRules(dto.parentId);

    let parent: PositionEntity | null = null;
    if (dto.parentId) {
      parent = await this.repo.findOne({ where: { id: dto.parentId } });
      if (!parent) throw new BadRequestException('parentId does not exist');
    }

    const entity = this.repo.create({
      name: dto.name.trim(),
      description: dto.description?.trim() ?? null,
      parent,
    });

    return await this.repo.save(entity);
  }
  
  // replaced findallflat because it was inefficient and it wasn't aligning with lazy loading purpose 

  async findRoots() {
    return await this.repo.find({
      where: { parent: IsNull() }, // Only gets the top-level 
    });
  }

  async findParentSelectOptions(): Promise<{ id: string; name: string }[]> {
    return this.repo.find({
      select: { id: true, name: true },
      order: { name: 'ASC' },
    });
  }

  async findOne(id: string) {
    const entity = await this.repo.findOne({
      where: { id },
      relations: { parent: true },
    });
    if (!entity) throw new NotFoundException('Position not found');
    return entity;
  }

  /**
   * Returns the full hierarchy as a tree.
   */
  async findTree() {
    return await this.treeRepo.findTrees();
  }

// updated to make it efficient by avoiding double qurying 
// and look for the node if only there is no child found
  async findChildrenPaginated(parentId: string, dto: PaginationDto) {
    const limit = dto.limit ?? 10;
    const page = dto.page ?? 1;
    const skip = (page - 1) * limit;

    const [data, total] = await this.repo.findAndCount({
      where: { parent: { id: parentId } },
      order: { name: 'ASC' }, 
      take: limit,
      skip: skip,
    });

    return {
      data,
      meta: {
        totalItems: total,
        itemCount: data.length,
        itemsPerPage: limit,
        totalPages: Math.ceil(total / limit),
        currentPage: page,
      },
    };
  }

// replaced assertNoCycle 

  private async validateParentage(id: string, newParentId: string): Promise<PositionEntity> {

    const newParent = await this.repo.findOneBy({ id: newParentId });
    if (!newParent) throw new BadRequestException('ParentId does not exist');

    const node = await this.treeRepo.findOneBy({ id });
    if (!node) throw new NotFoundException('Position not found');

    const descendants = await this.treeRepo.findDescendants(node);
    const isInvalid = descendants.some((d) => d.id === newParentId);

    if (isInvalid) {
      throw new BadRequestException('Cycle detected: Cannot assign a descendant as a parent.');
    }

    return newParent; 
  }

  async update(id: string, dto: UpdatePositionDto) {
  
    const existing = await this.repo.findOne({ where: { id }, relations: { parent: true } });
    if (!existing) throw new NotFoundException('Position not found');

    if (dto.parentId !== undefined) {
      if (dto.parentId === null) {
        // Logic for becoming a ROOT
        const otherRoot = await this.repo.findOne({
          where: { parent: IsNull(), id: Not(id) } 
        });
        if (otherRoot) throw new ConflictException('A root position already exists.');
        
        existing.parent = null;
      } else {
        // Logic for moving to a NEW PARENT
        // Use the helper to validate the cycle AND get the object in one hit
        existing.parent = await this.validateParentage(id, dto.parentId);
      }
    }

  
    if (dto.name !== undefined) existing.name = dto.name.trim();
    if (dto.description !== undefined) existing.description = dto.description?.trim() ?? null;


    return await this.repo.save(existing);
  }  
  
// updated to handle the reassignation of children's parents by their grandparent when parent is deleted instead of leaving them as orphan 
  async remove(id: string) {
  
  const node = await this.treeRepo.findOne({
    where: { id },
    relations: { parent: true, children: true },
  });

  if (!node) throw new NotFoundException('Position not found');

  const isRoot = !node.parent;

  if (node.children && node.children.length > 0) {
    if (isRoot) {
      
      const [newRoot, ...otherChildren] = node.children;
      
      newRoot.parent = null;
      await this.repo.save(newRoot);

      // Attach all other siblings to this new Root
      for (const sibling of otherChildren) {
        sibling.parent = newRoot;
        await this.repo.save(sibling);
      }
    } else {
    const grandparent = node.parent;
    // Update all children to point to the new parent
    for (const child of node.children) {
      child.parent = grandparent;
      await this.repo.save(child);
    }
  }
  }
  await this.repo.delete(id);
  return { 
    deleted: true, 
    message: isRoot ? 'Root replaced by successor.' : 'Subordinates moved to superior.' 
  };
}
}

