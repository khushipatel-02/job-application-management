import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApplicationsService } from './applications.service';
import { ApplicationPayloadDto } from './dto/application-payload.dto';
import type { JobApplication } from './types/application.types';

@Controller('applications')
@UseGuards(JwtAuthGuard)
export class ApplicationsController {
  constructor(private readonly applicationsService: ApplicationsService) {}

  @Get()
  findAll(): Promise<JobApplication[]> {
    return this.applicationsService.findAll();
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() body: ApplicationPayloadDto): Promise<JobApplication> {
    return this.applicationsService.create(body);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() body: ApplicationPayloadDto,
  ): Promise<JobApplication> {
    return this.applicationsService.update(id, body);
  }

  @Delete(':id')
  delete(@Param('id') id: string): Promise<{ message: string }> {
    return this.applicationsService.delete(id);
  }
}
