import { DataSource } from 'typeorm';
import { POSTGRES_URL } from './constants';

export const postgresDataSource = new DataSource({
  type: 'postgres',
  url: POSTGRES_URL,
  logging: true,
  migrations: ['./dist/database/migrations/*.{ts,js}'],
  entities: ['./dist/**/entities/*.{ts,js}'],
});
