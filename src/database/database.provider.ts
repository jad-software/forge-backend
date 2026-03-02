import { Logger } from '@nestjs/common';
import { data_providers } from '../constants';
import { postgresDataSource } from '../data-source';

export const databaseProviders = [
  {
    provide: data_providers.DATA_SOURCE,
    useFactory: async () => {
      const dataSource = postgresDataSource;
      await dataSource.initialize();
      Logger.log('Database connected successfully');
      return dataSource;
    },
  },
];
