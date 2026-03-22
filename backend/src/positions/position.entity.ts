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

@Entity('positions')
@Tree('closure-table')
export class PositionEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 120 })
  name!: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  description?: string | null;

  @TreeParent( {onDelete: 'SET NULL' } ) 
  @JoinColumn({ name: 'parentId' })
  parent?: PositionEntity | null;

  @RelationId((p: PositionEntity) => p.parent)
  parentId?: string | null;

  @TreeChildren()
  children?: PositionEntity[];
}

