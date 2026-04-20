import { Link } from "react-router-dom";
import AppButton from "../components/ui/AppButton";
import { useAuth } from "../context/AuthContext";

export default function NotFoundPage() {
  const { user } = useAuth();
  const fallback = user
    ? user.role === "admin"
      ? "/admin/dashboard"
      : "/dashboard"
    : "/login";

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="card max-w-lg text-center">
        <p className="text-5xl font-bold text-brand-700 dark:text-teal-300">404</p>
        <h1 className="mt-3 text-2xl font-semibold">Page Not Found</h1>
        <p className="mt-2 text-slate-500 dark:text-slate-300">
          The page you requested does not exist or has been moved.
        </p>
        <div className="mt-5">
          <Link to={fallback}>
            <AppButton>Go to Dashboard</AppButton>
          </Link>
        </div>
      </div>
    </div>
  );
}
