import apiClient from '../../../shared/api/apiClient';
import type {
  JobApplication,
  JobApplicationInput,
} from '../types/application.types';

export const getJobApplications = async (): Promise<JobApplication[]> => {
  const response = await apiClient.get<JobApplication[]>('/applications');
  return response.data;
};

export const createJobApplication = async (
  data: JobApplicationInput,
): Promise<JobApplication> => {
  const response = await apiClient.post<JobApplication>('/applications', data);
  return response.data;
};

export const updateJobApplication = async (
  id: number,
  data: JobApplicationInput,
): Promise<JobApplication> => {
  const response = await apiClient.put<JobApplication>(
    `/applications/${id}`,
    data,
  );
  return response.data;
};

export const deleteJobApplication = async (id: number): Promise<void> => {
  await apiClient.delete(`/applications/${id}`);
};
