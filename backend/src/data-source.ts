import { DataSource } from 'typeorm';
import { PositionEntity } from './positions/position.entity';
// import { PositionClosure } from './entities/position-closure.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'postgres', 
  database: 'orga_structure',
  synchronize: false, 
  logging: true,
  entities: [PositionEntity],
  migrations: ['src/migrations/*.ts'], 
  subscribers: [],
});