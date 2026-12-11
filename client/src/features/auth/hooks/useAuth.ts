import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  clearAuthStorage,
  getToken,
  setStoredAdmin,
  setToken,
} from '../../../shared/auth/tokenStorage';
import { getApiErrorMessage } from '../../../shared/utils/getApiErrorMessage';
import { login as loginRequest } from '../services/authService';
import type { LoginInput } from '../types/auth.types';

export const useAuth = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isAuthenticated = Boolean(getToken());

  const login = async (credentials: LoginInput): Promise<void> => {
    setLoading(true);
    setError('');

    try {
      const response = await loginRequest(credentials);

      setToken(response.token);
      setStoredAdmin(response.admin);

      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(getApiErrorMessage(err, 'Login failed. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  const logout = (): void => {
    clearAuthStorage();
    navigate('/login', { replace: true });
  };

  return {
    isAuthenticated,
    loading,
    error,
    login,
    logout,
  };
};
