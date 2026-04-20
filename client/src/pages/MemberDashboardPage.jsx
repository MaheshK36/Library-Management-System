import Spinner from "../components/Spinner";
import { useAuth } from "../context/AuthContext";
import { useFetch } from "../hooks/useFetch";

export default function MemberDashboardPage() {
  const { authApi } = useAuth();
  const { loading, data } = useFetch(async () => {
    const { data } = await authApi.get("/issues");
    const active = data.filter((x) => x.status !== "returned");
    const fine = data.reduce((sum, x) => sum + (x.fine || 0), 0);
    return { total: data.length, active: active.length, fine };
  }, []);

  if (loading) return <Spinner />;
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Member Dashboard</h1>
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="card"><p className="text-slate-500">Total Issues</p><p className="text-3xl font-semibold">{data.total}</p></div>
        <div className="card"><p className="text-slate-500">Active Issues</p><p className="text-3xl font-semibold">{data.active}</p></div>
        <div className="card"><p className="text-slate-500">Outstanding Fine</p><p className="text-3xl font-semibold">₹{data.fine}</p></div>
      </div>
    </div>
  );
}
