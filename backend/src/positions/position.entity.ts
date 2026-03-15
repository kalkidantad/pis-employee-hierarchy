import {
  Column,
  Entity,
  JoinColumn,
  PrimaryGeneratedColumn,
  RelationId,
  Tree,
  TreeChildren,
  TreeParent,
} from 'typeorm';

/**
   -  
 * - TypeORM's tree repository can efficiently load the whole structure (`findTrees`)
 *   and descendants/children without hand-writing recursive SQL for every query.
 */
@Entity('positions')
@Tree('closure-table')
export class PositionEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 120 })
  name!: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  description?: string | null;

  // TypeORM stores parentId automatically for TreeParent relations.
  @TreeParent()
  @JoinColumn({ name: 'parentId' })
  parent?: PositionEntity | null;

  // Why: lets clients build trees from flat lists without joining the parent object.
  @RelationId((p: PositionEntity) => p.parent)
  parentId?: string | null;

  @TreeChildren()
  children?: PositionEntity[];
}

