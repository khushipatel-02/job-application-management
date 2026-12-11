import type { ApplicationStatus } from '../types/application.types';

interface ApplicationStatusBadgeProps {
  status: ApplicationStatus;
}

function ApplicationStatusBadge({ status }: ApplicationStatusBadgeProps) {
  const colors: Record<ApplicationStatus, string> = {
    Applied: 'primary',
    Reviewing: 'warning',
    Shortlisted: 'success',
    Rejected: 'danger',
  };

  return <span className={`badge bg-${colors[status]}`}>{status}</span>;
}

export default ApplicationStatusBadge;
