import { BadRequestException } from '@nestjs/common';

import type {
  ApplicationStatus,
  JobApplicationInput,
} from './types/application.types';
import type { ApplicationPayloadDto } from './dto/application-payload.dto';

const validStatuses: ApplicationStatus[] = [
  'Applied',
  'Reviewing',
  'Shortlisted',
  'Rejected',
];

export function parseApplicationId(rawId: string): number {
  const id = Number(rawId);

  if (!Number.isInteger(id) || id <= 0) {
    throw new BadRequestException('Invalid application ID.');
  }

  return id;
}

export function validateApplication(
  body: ApplicationPayloadDto,
): JobApplicationInput {
  const { companyName, email, phone, position, status, appliedDate } = body ?? {};
  const experienceYears = Number(body?.experienceYears ?? 0);

  if (typeof companyName !== 'string' || !companyName.trim()) {
    throw new BadRequestException('Company name is required.');
  }

  if (
    typeof email !== 'string' ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    throw new BadRequestException('Please enter a valid email address.');
  }

  if (typeof position !== 'string' || !position.trim()) {
    throw new BadRequestException('Position is required.');
  }

  if (!Number.isInteger(experienceYears) || experienceYears < 0) {
    throw new BadRequestException(
      'Experience must be a valid non-negative number.',
    );
  }

  const applicationStatus = status ?? 'Applied';

  if (!validStatuses.includes(applicationStatus)) {
    throw new BadRequestException('Invalid application status.');
  }

  if (
    typeof appliedDate !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(appliedDate)
  ) {
    throw new BadRequestException('Please select a valid applied date.');
  }

  const parsedDate = new Date(`${appliedDate}T00:00:00.000Z`);

  if (
    Number.isNaN(parsedDate.getTime()) ||
    parsedDate.toISOString().slice(0, 10) !== appliedDate
  ) {
    throw new BadRequestException('Please select a valid applied date.');
  }

  return {
    companyName: companyName.trim(),
    email: email.trim(),
    phone: typeof phone === 'string' ? phone.trim() : '',
    position: position.trim(),
    experienceYears,
    status: applicationStatus,
    appliedDate,
  };
}
