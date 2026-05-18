import { Routes, Route } from "react-router-dom";

import LoginPage from "../features/auth/pages/LoginPage";
import SignupPage from "../features/auth/pages/SignupPage";
import AdminDashboard from "../features/dashboard/pages/AdminDashboard";
import AdminUsersPage from "../features/users/pages/AdminUsersPage";
import AdminExamsPage from "../features/exams/pages/AdminExamsPage";
import ExamDetailPage from "../features/exams/pages/ExamDetailPage";
import QuestionsPage from "../features/questions/pages/QuestionsPage";
import QuestionDetailPage from "../features/questions/pages/QuestionDetailPage";
import StudentDashboard from "../features/dashboard/pages/StudentDashboard";
import AdminLayout from "../layouts/AdminLayout";
import ProtectedRoute from "./ProtectedRoute";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsersPage />} />
          <Route path="exams" element={<AdminExamsPage />} />
          <Route path="exams/:id" element={<ExamDetailPage />} />
          <Route path="questions" element={<QuestionsPage />} />
          <Route path="questions/:id" element={<QuestionDetailPage />} />
          <Route path="settings" element={<div>Admin Settings Page</div>} />
        </Route>
        <Route path="/student-dashboard" element={<StudentDashboard />} />
      </Route>
    </Routes>
  );
}
