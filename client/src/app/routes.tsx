import { Navigate, Route, Routes } from 'react-router-dom';

import { ApplicationsPage } from '../features/applications';
import { LoginPage, ProtectedRoute } from '../features/auth';
import { DashboardPage } from '../features/dashboard';
import MainLayout from '../shared/layouts/MainLayout';

export function AppRoutes() {
  return (
    <Routes>
      {/* Login */}

      <Route path="/login" element={<LoginPage />} />

      {/* Pages */}

      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />

        <Route path="/applications" element={<ApplicationsPage />} />
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
