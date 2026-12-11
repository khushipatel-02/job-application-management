import type { JobApplication } from '../../applications';

export interface DashboardStat {
  title: string;
  count: number;
  color: 'primary' | 'success' | 'warning' | 'danger' | 'info';
}

export const calculateApplicationStats = (
  applications: JobApplication[],
): DashboardStat[] => {
  const totalApplications = applications.length;

  const appliedCount = applications.filter(
    (application) => application.status === 'Applied',
  ).length;

  const reviewingCount = applications.filter(
    (application) => application.status === 'Reviewing',
  ).length;

  const shortlistedCount = applications.filter(
    (application) => application.status === 'Shortlisted',
  ).length;

  const rejectedCount = applications.filter(
    (application) => application.status === 'Rejected',
  ).length;

  return [
    {
      title: 'Total Applications',
      count: totalApplications,
      color: 'info',
    },
    {
      title: 'Applied',
      count: appliedCount,
      color: 'primary',
    },
    {
      title: 'Reviewing',
      count: reviewingCount,
      color: 'warning',
    },
    {
      title: 'Shortlisted',
      count: shortlistedCount,
      color: 'success',
    },
    {
      title: 'Rejected',
      count: rejectedCount,
      color: 'danger',
    },
  ];
};
