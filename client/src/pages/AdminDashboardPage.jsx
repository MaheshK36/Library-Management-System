import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import Skeleton from "../components/Skeleton";
import Spinner from "../components/Spinner";
import AppButton from "../components/ui/AppButton";
import StatusBadge from "../components/ui/StatusBadge";
import { useAuth } from "../context/AuthContext";
import { useFetch } from "../hooks/useFetch";

const monthName = (month, year) =>
  new Date(year, month - 1, 1).toLocaleDateString("en-IN", {
    month: "short",
    year: "2-digit",
  });

export default function AdminDashboardPage() {
  const { authApi } = useAuth();
  const { loading, data } = useFetch(async () => {
    const [statsRes, analyticsRes, summaryRes] = await Promise.all([
      authApi.get("/admin/stats"),
      authApi.get("/admin/analytics"),
      authApi.get("/fines/summary"),
    ]);
    return {
      stats: statsRes.data,
      analytics: analyticsRes.data,
      fineSummary: summaryRes.data,
    };
  }, []);

  const chartData = useMemo(() => {
    if (!data) return null;
    return {
      borrowed: data.analytics.borrowedPerMonth.map((item) => ({
        month: monthName(item._id.month, item._id.year),
        borrowed: item.count,
      })),
      members: data.analytics.memberGrowth.map((item) => ({
        month: monthName(item._id.month, item._id.year),
        joined: item.count,
      })),
      categories: data.analytics.categoryDistribution,
    };
  }, [data]);

  if (loading || !data || !chartData) {
    return (
      <div className="space-y-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, idx) => (
            <Skeleton key={idx} className="h-28" />
          ))}
        </div>
        <Skeleton className="h-80" />
        <Skeleton className="h-80" />
      </div>
    );
  }

  const cards = [
    { label: "Total Books", value: data.stats.totalBooks },
    { label: "Total Members", value: data.stats.totalMembers },
    { label: "Books Borrowed", value: data.stats.issuedBooks },
    { label: "Fines Collected", value: `₹${data.fineSummary.totalCollected || 0}` },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Executive Dashboard</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <div key={card.label} className="card">
            <p className="text-slate-500 dark:text-slate-400 text-sm">{card.label}</p>
            <p className="text-3xl font-semibold text-brand-700 dark:text-teal-300 mt-2">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-3">
        <Link to="/admin/books/add">
          <AppButton className="w-full">Add New Book</AppButton>
        </Link>
        <Link to="/register">
          <AppButton variant="secondary" className="w-full">
            Add New Member
          </AppButton>
        </Link>
        <Link to="/fines">
          <AppButton variant="accent" className="w-full">
            View All Fines
          </AppButton>
        </Link>
      </div>

      <div className="grid xl:grid-cols-2 gap-5">
        <div className="card h-80">
          <h2 className="text-lg font-semibold mb-4">Books Borrowed (Last 6 Months)</h2>
          {chartData.borrowed.length === 0 ? (
            <Spinner />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData.borrowed}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="borrowed" fill="#1e3a5f" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="card h-80">
          <h2 className="text-lg font-semibold mb-4">Book Category Distribution</h2>
          {chartData.categories.length === 0 ? (
            <Spinner />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData.categories}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={95}
                  fill="#0d9488"
                  label
                />
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className="card h-80">
        <h2 className="text-lg font-semibold mb-4">New Members Joined (Last 6 Months)</h2>
        {chartData.members.length === 0 ? (
          <Spinner />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData.members}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="joined" stroke="#0d9488" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="card overflow-x-auto">
        <h2 className="text-lg font-semibold mb-3">Recent Activity</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="py-2">Member</th>
              <th>Book</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {data.analytics.recentActivity.map((it) => (
              <tr key={it._id} className="border-b">
                <td className="py-2">{it.member?.name || "-"}</td>
                <td>{it.book?.title || "-"}</td>
                <td>{new Date(it.updatedAt).toLocaleDateString()}</td>
                <td className="capitalize">
                  <StatusBadge value={it.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
