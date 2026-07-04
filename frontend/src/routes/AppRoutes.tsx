import { type ReactNode } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { useAuth } from '../contexts/AuthContext';
import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { AdminPage } from '../pages/admin/AdminPage';
import { AdminCategoriesPage } from '../pages/admin/AdminCategoriesPage';
import { CourseFormPage } from '../pages/admin/CourseFormPage';
import { PaymentsPage } from '../pages/admin/PaymentsPage';
import { CourseDetailPage } from '../pages/public/CourseDetailPage';
import { CoursesPage } from '../pages/public/CoursesPage';
import { HomePage } from '../pages/public/HomePage';
import { MembershipPage } from '../pages/student/MembershipPage';
import { ProgressPage } from '../pages/student/ProgressPage';
import { StudentAreaPage } from '../pages/student/StudentAreaPage';

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) return <p>Cargando…</p>;
  if (!user) return <Navigate to="/login" replace />;

  return <>{children}</>;
}

function AdminRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) return <p>Cargando…</p>;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== 'ADMIN') return <Navigate to="/" replace />;

  return <>{children}</>;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/cursos" element={<CoursesPage />} />
        <Route path="/cursos/:slug" element={<CourseDetailPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/mis-cursos"
          element={
            <ProtectedRoute>
              <StudentAreaPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminPage />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/cursos/nuevo"
          element={
            <AdminRoute>
              <CourseFormPage />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/cursos/:id/editar"
          element={
            <AdminRoute>
              <CourseFormPage />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/pagos"
          element={
            <AdminRoute>
              <PaymentsPage />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/categorias"
          element={
            <AdminRoute>
              <AdminCategoriesPage />
            </AdminRoute>
          }
        />
        <Route
          path="/membresia"
          element={
            <ProtectedRoute>
              <MembershipPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/progreso"
          element={
            <ProtectedRoute>
              <ProgressPage />
            </ProtectedRoute>
          }
        />
      </Route>
    </Routes>
  );
}
