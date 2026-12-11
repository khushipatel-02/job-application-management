import {
  HttpException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';

import { ApplicationsRepository } from './applications.repository';
import {
  parseApplicationId,
  validateApplication,
} from './applications.validation';
import type { ApplicationPayloadDto } from './dto/application-payload.dto';
import type { JobApplication } from './types/application.types';

@Injectable()
export class ApplicationsService {
  constructor(
    private readonly applicationsRepository: ApplicationsRepository,
  ) {}

  async findAll(): Promise<JobApplication[]> {
    try {
      return await this.applicationsRepository.findAll();
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      console.error('Get applications error:', error);
      throw new InternalServerErrorException('Unable to fetch applications.');
    }
  }

  async create(body: ApplicationPayloadDto): Promise<JobApplication> {
    try {
      const data = validateApplication(body);
      return await this.applicationsRepository.create(data);
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      console.error('Create application error:', error);
      throw new InternalServerErrorException('Unable to create application.');
    }
  }

  async update(
    rawId: string,
    body: ApplicationPayloadDto,
  ): Promise<JobApplication> {
    try {
      const id = parseApplicationId(rawId);
      const data = validateApplication(body);

      const updated = await this.applicationsRepository.update(id, data);

      if (!updated) {
        throw new NotFoundException('Application not found.');
      }

      return updated;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      console.error('Update application error:', error);
      throw new InternalServerErrorException('Unable to update application.');
    }
  }

  async delete(rawId: string): Promise<{ message: string }> {
    try {
      const id = parseApplicationId(rawId);
      const deleted = await this.applicationsRepository.delete(id);

      if (!deleted) {
        throw new NotFoundException('Application not found.');
      }

      return { message: 'Application deleted successfully.' };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      console.error('Delete application error:', error);
      throw new InternalServerErrorException('Unable to delete application.');
    }
  }
}
