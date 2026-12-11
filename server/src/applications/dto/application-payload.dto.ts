import type { ApplicationStatus } from '../types/application.types';

export class ApplicationPayloadDto {
  companyName?: string;
  email?: string;
  phone?: string;
  position?: string;
  experienceYears?: number;
  status?: ApplicationStatus;
  appliedDate?: string;
}
