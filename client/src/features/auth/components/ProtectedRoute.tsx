import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';

import { getToken } from '../../../shared/auth/tokenStorage';

interface ProtectedRouteProps {
  children: ReactNode;
}

function ProtectedRoute({ children }: ProtectedRouteProps) {
  const token = getToken();

  return token ? children : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
