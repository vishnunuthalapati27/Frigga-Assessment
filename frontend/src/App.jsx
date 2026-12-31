import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import ProtectedRoute from "./routes/ProtectedRoute";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import SettingsPage from "./pages/SettingsPage";
import SkillsPage from "./pages/SkillsPage";
import CareersPage from "./pages/CareersPage";
import AnalysisPage from "./pages/AnalysisPage";
import RoadmapsPage from "./pages/RoadmapsPage";
import AssessmentsPage from "./pages/AssessmentsPage";
import GoalsPage from "./pages/GoalsPage";
import ProgressPage from "./pages/ProgressPage";
import LearningResourcesPage from "./pages/LearningResourcesPage";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/register" element={<AuthPage mode="register" />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="skills" element={<SkillsPage />} />
          <Route path="careers" element={<CareersPage />} />
          <Route path="analysis" element={<AnalysisPage />} />
          <Route path="roadmaps" element={<RoadmapsPage />} />
          <Route path="assessments" element={<AssessmentsPage />} />
          <Route path="resources" element={<LearningResourcesPage />} />
          <Route path="goals" element={<GoalsPage />} />
          <Route path="progress" element={<ProgressPage />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
