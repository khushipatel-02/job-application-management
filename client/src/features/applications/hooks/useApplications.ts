import { useEffect, useState } from 'react';

import { getApiErrorMessage } from '../../../shared/utils/getApiErrorMessage';
import {
  createJobApplication,
  deleteJobApplication,
  getJobApplications,
  updateJobApplication,
} from '../services/applicationService';
import type {
  JobApplication,
  JobApplicationInput,
} from '../types/application.types';

export const useApplications = (
  fetchErrorMessage = 'Unable to load applications.',
) => {
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const data = await getJobApplications();
        setApplications(data);
      } catch {
        setError(fetchErrorMessage);
      } finally {
        setLoading(false);
      }
    };

    void fetchApplications();
  }, [fetchErrorMessage]);

  const addApplication = async (
    data: JobApplicationInput,
  ): Promise<JobApplication> => {
    const created = await createJobApplication(data);
    setApplications((current) => [created, ...current]);
    return created;
  };

  const editApplication = async (
    id: number,
    data: JobApplicationInput,
  ): Promise<JobApplication> => {
    const updated = await updateJobApplication(id, data);
    setApplications((current) =>
      current.map((application) =>
        application.id === updated.id ? updated : application,
      ),
    );
    return updated;
  };

  const removeApplication = async (id: number): Promise<boolean> => {
    try {
      await deleteJobApplication(id);
      setApplications((current) =>
        current.filter((application) => application.id !== id),
      );
      return true;
    } catch (err) {
      setError(getApiErrorMessage(err, 'Unable to delete application.'));
      return false;
    }
  };

  return {
    applications,
    loading,
    error,
    setError,
    addApplication,
    editApplication,
    removeApplication,
  };
};
