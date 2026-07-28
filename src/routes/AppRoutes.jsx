import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import ProtectedRoute from '../components/ProtectedRoute';
import Login from '../pages/Login';
import ForgotPassword from '../pages/ForgotPassword';
import Dashboard from '../pages/Dashboard';
import Appointments from '../pages/Appointments';
import MedicalRecords from '../pages/MedicalRecords';
import Prescriptions from '../pages/Prescriptions';
import Billing from '../pages/Billing';
import Reports from '../pages/Reports';
import Settings from '../pages/Settings';
import UserManagement from '../pages/UserManagement';
import BloodBank from '../pages/BloodBank';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard"    element={<Dashboard />} />
        <Route path="appointments" element={<Appointments />} />
        <Route path="records"      element={<MedicalRecords />} />
        <Route path="bloodbank"    element={<BloodBank />} />
        <Route path="prescriptions"element={<Prescriptions />} />
        <Route path="billing"      element={<Billing />} />
        <Route path="reports"      element={<Reports />} />
        <Route path="settings"     element={<Settings />} />
        <Route path="users"        element={<UserManagement />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default AppRoutes;
