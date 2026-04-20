import { Routes, Route, Navigate } from 'react-router-dom';
import Portfolio from './pages/Portfolio.jsx';
import Login from './pages/admin/Login.jsx';
import AdminLayout from './pages/admin/AdminLayout.jsx';
import Dashboard from './pages/admin/Dashboard.jsx';
import ProfileManager from './pages/admin/ProfileManager.jsx';
import ProjectsManager from './pages/admin/ProjectsManager.jsx';
import ExperienceManager from './pages/admin/ExperienceManager.jsx';
import StackManager from './pages/admin/StackManager.jsx';
import TestimonialsManager from './pages/admin/TestimonialsManager.jsx';
import MetricsManager from './pages/admin/MetricsManager.jsx';
import NowManager from './pages/admin/NowManager.jsx';
import TickerManager from './pages/admin/TickerManager.jsx';
import MessagesManager from './pages/admin/MessagesManager.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Portfolio />} />
      <Route path="/admin/login" element={<Login />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="profile" element={<ProfileManager />} />
        <Route path="projects" element={<ProjectsManager />} />
        <Route path="experience" element={<ExperienceManager />} />
        <Route path="stack" element={<StackManager />} />
        <Route path="testimonials" element={<TestimonialsManager />} />
        <Route path="metrics" element={<MetricsManager />} />
        <Route path="now" element={<NowManager />} />
        <Route path="ticker" element={<TickerManager />} />
        <Route path="messages" element={<MessagesManager />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
