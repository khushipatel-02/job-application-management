import { Module } from '@nestjs/common';

import { AppController } from './app.controller';
import { ApplicationsModule } from './applications/applications.module';
import { AuthModule } from './auth/auth.module';
import { DatabaseModule } from './database/database.module';

@Module({
  imports: [DatabaseModule, AuthModule, ApplicationsModule],
  controllers: [AppController],
})
export class AppModule {}
