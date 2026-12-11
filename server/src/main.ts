import 'reflect-metadata';

import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { env } from './config/env';
import { DatabaseService } from './database/database.service';

const startServer = async (): Promise<void> => {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');

  app.enableCors({
    origin: env.corsOrigin,
  });

  app.useGlobalFilters(new HttpExceptionFilter());

  app.enableShutdownHooks();

  const database = app.get(DatabaseService);

  try {
    await database.query('SELECT 1');

    console.log('PostgreSQL connected successfully');

    await app.listen(env.port);

    console.log(`Server running on port ${env.port}`);
  } catch (error) {
    console.error('Database connection failed:', error);

    await app.close();
    process.exit(1);
  }
};

void startServer();
