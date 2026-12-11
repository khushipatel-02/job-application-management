import { Injectable } from '@nestjs/common';
import type { QueryResultRow } from 'pg';

import { DatabaseService } from '../database/database.service';
import type {
  JobApplication,
  JobApplicationInput,
} from './types/application.types';

type JobApplicationRow = JobApplication & QueryResultRow;

const applicationFields = `
  application_id AS id,
  company_name AS "companyName",
  email,
  phone,
  position,
  experience_years AS "experienceYears",
  status,
  applied_date AS "appliedDate"
`;

@Injectable()
export class ApplicationsRepository {
  constructor(private readonly database: DatabaseService) {}

  async findAll(): Promise<JobApplication[]> {
    const result = await this.database.query<JobApplicationRow>(`
      SELECT ${applicationFields}
      FROM job_applications
      ORDER BY applied_date DESC, application_id DESC
    `);

    return result.rows;
  }

  async create(data: JobApplicationInput): Promise<JobApplication> {
    const result = await this.database.query<JobApplicationRow>(
      `
        INSERT INTO job_applications (
          company_name,
          email,
          phone,
          position,
          experience_years,
          status,
          applied_date
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING ${applicationFields}
      `,
      [
        data.companyName,
        data.email,
        data.phone || null,
        data.position,
        data.experienceYears,
        data.status,
        data.appliedDate,
      ],
    );

    return result.rows[0];
  }

  async update(
    id: number,
    data: JobApplicationInput,
  ): Promise<JobApplication | null> {
    const result = await this.database.query<JobApplicationRow>(
      `
        UPDATE job_applications
        SET
          company_name = $1,
          email = $2,
          phone = $3,
          position = $4,
          experience_years = $5,
          status = $6,
          applied_date = $7,
          updated_at = CURRENT_TIMESTAMP
        WHERE application_id = $8
        RETURNING ${applicationFields}
      `,
      [
        data.companyName,
        data.email,
        data.phone || null,
        data.position,
        data.experienceYears,
        data.status,
        data.appliedDate,
        id,
      ],
    );

    return result.rows[0] ?? null;
  }

  async delete(id: number): Promise<boolean> {
    const result = await this.database.query<{ application_id: number }>(
      `
        DELETE FROM job_applications
        WHERE application_id = $1
        RETURNING application_id
      `,
      [id],
    );

    return result.rows.length > 0;
  }
}
