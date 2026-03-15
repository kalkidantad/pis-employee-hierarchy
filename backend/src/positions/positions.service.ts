import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository, TreeRepository } from 'typeorm';
import { PositionEntity } from './position.entity';
import { CreatePositionDto } from './dto/create-position.dto';
import { UpdatePositionDto } from './dto/update-position.dto';

@Injectable()
export class PositionsService implements OnModuleInit {
  private treeRepo!: TreeRepository<PositionEntity>;

  constructor(
    @InjectRepository(PositionEntity)
    private readonly repo: Repository<PositionEntity>,
    private readonly dataSource: DataSource,
  ) {}

  /**
   * InjectRepository provides list without structure however TYPEORM provies JSON as nested structure undestanding parent-childrelationships. It uses specialized db queries
   */
  onModuleInit() {
    this.treeRepo = this.dataSource.getTreeRepository(PositionEntity);
  }

  /**
   * - Requirements state CEO is the top and only role without a manager.
   * - This prevents multiple disconnected roots which break the expected hierarchy.
   */
  private async assertRootRules(name: string, parentId?: string) {
    const isRoot = !parentId;
    if (!isRoot) return;

    if (name.trim().toUpperCase() !== 'CEO') {
      throw new BadRequestException(
        'Only CEO can have no parent (root position). Provide parentId for other roles.',
      );
    }

    const existingRoot = await this.repo
      .createQueryBuilder('p')
      .where('p.parentId IS NULL')
      .getOne();

    if (existingRoot) {
      throw new ConflictException('CEO/root position already exists.');
    }
  }

  async create(dto: CreatePositionDto) {
    await this.assertRootRules(dto.name, dto.parentId);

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

  async findAllFlat() {
    return await this.repo.find({ relations: { parent: true } });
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

  /**
   * Returns immediate children of a node 
   */
  async findChildren(id: string) {
    const node = await this.repo.findOne({ where: { id } });
    if (!node) throw new NotFoundException('Position not found');

  
    // It's explicit and avoids relying on TreeRepository convenience methods
    //   that vary between TypeORM versions.
    return await this.repo.find({
      where: { parent: { id } },
      relations: { parent: true },
    });
  }

  private async assertNoCycle(id: string, newParentId: string) {
    if (id === newParentId) {
      throw new BadRequestException('A position cannot be parent of itself.');
    }

    const node = await this.treeRepo.findOne({ where: { id } });
    if (!node) throw new NotFoundException('Position not found');

    const newParent = await this.treeRepo.findOne({ where: { id: newParentId } });
    if (!newParent) throw new BadRequestException('parentId does not exist');

    const descendants = await this.treeRepo.findDescendants(node);
    if (descendants.some((d) => d.id === newParentId)) {
      throw new BadRequestException(
        'Invalid parentId: would create a cycle by assigning a descendant as parent.',
      );
    }
  }

  async update(id: string, dto: UpdatePositionDto) {
    const existing = await this.repo.findOne({ where: { id }, relations: { parent: true } });
    if (!existing) throw new NotFoundException('Position not found');

    // Root rules:
    // - Only CEO can be root (parentId null).
    // - Non-CEO must always have a parent.
    if (dto.parentId === undefined) {
      // parent unchanged
    } else if (!dto.parentId) {
      // attempt to set root
      if ((dto.name ?? existing.name).trim().toUpperCase() !== 'CEO') {
        throw new BadRequestException('Only CEO can be root (parentId null).');
      }
      // if some other root exists, block
      const otherRoot = await this.repo
        .createQueryBuilder('p')
        .where('p.parentId IS NULL')
        .andWhere('p.id != :id', { id })
        .getOne();
      if (otherRoot) throw new ConflictException('Another root position already exists.');
      existing.parent = null;
    } else {
      await this.assertNoCycle(id, dto.parentId);
      existing.parent = await this.repo.findOneByOrFail({ id: dto.parentId });
    }

    if (dto.name !== undefined) existing.name = dto.name.trim();
    if (dto.description !== undefined) existing.description = dto.description?.trim() ?? null;

    return await this.repo.save(existing);
  }

  /**
   * Delete rule:
   * - We prevent deleting a node that still has children.
   * Why: deleting a manager would leave children with no "reports-to" relationship,
   * which violates the domain rule (everyone reports to someone except CEO).
   */
  async remove(id: string) {
    const node = await this.treeRepo.findOne({ where: { id } });
    if (!node) throw new NotFoundException('Position not found');

    const children = await this.repo.find({ where: { parent: { id } } });
    if (children.length > 0) {
      throw new ConflictException(
        'Cannot delete a position that has children. Reassign or delete its children first.',
      );
    }

    await this.repo.delete(id);
    return { deleted: true };
  }
}

