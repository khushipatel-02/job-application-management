import { useApplications } from '../../applications';
import { calculateApplicationStats } from '../utils/applicationStats';

export const useDashboard = () => {
  const { applications, loading, error } = useApplications(
    'Failed to load job applications.',
  );

  const stats = calculateApplicationStats(applications);

  return {
    applications,
    stats,
    loading,
    error,
  };
};
