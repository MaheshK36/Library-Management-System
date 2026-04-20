import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminBooksPage from "./pages/AdminBooksPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import AdminIssuesPage from "./pages/AdminIssuesPage";
import AdminMemberDetailPage from "./pages/AdminMemberDetailPage";
import AdminMembersPage from "./pages/AdminMembersPage";
import BookDetailPage from "./pages/BookDetailPage";
import BookFormPage from "./pages/BookFormPage";
import CatalogPage from "./pages/CatalogPage";
import FinesPage from "./pages/FinesPage";
import LoginPage from "./pages/LoginPage";
import MemberDashboardPage from "./pages/MemberDashboardPage";
import MyBooksPage from "./pages/MyBooksPage";
import MyHistoryPage from "./pages/MyHistoryPage";
import NotFoundPage from "./pages/NotFoundPage";
import OverdueIssuesPage from "./pages/OverdueIssuesPage";
import ProfilePage from "./pages/ProfilePage";
import RegisterPage from "./pages/RegisterPage";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route element={<ProtectedRoute roles={["admin"]} />}>
        <Route element={<Layout />}>
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
          <Route path="/admin/books" element={<AdminBooksPage />} />
          <Route path="/admin/books/add" element={<BookFormPage />} />
          <Route path="/admin/books/:id/edit" element={<BookFormPage />} />
          <Route path="/admin/members" element={<AdminMembersPage />} />
          <Route path="/admin/members/:id" element={<AdminMemberDetailPage />} />
          <Route path="/admin/issues" element={<AdminIssuesPage />} />
          <Route path="/admin/issues/overdue" element={<OverdueIssuesPage />} />
          <Route path="/fines" element={<FinesPage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute roles={["member"]} />}>
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<MemberDashboardPage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/books/:id" element={<BookDetailPage />} />
          <Route path="/my-books" element={<MyBooksPage />} />
          <Route path="/my-history" element={<MyHistoryPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
