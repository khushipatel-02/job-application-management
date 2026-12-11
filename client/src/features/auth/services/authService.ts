import apiClient from '../../../shared/api/apiClient';
import type { LoginInput, LoginResponse } from '../types/auth.types';

export const login = async (data: LoginInput): Promise<LoginResponse> => {
  const response = await apiClient.post<LoginResponse>('/auth/login', data);

  return response.data;
};
