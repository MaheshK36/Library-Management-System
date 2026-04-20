import Spinner from "../components/Spinner";
import { useAuth } from "../context/AuthContext";
import { useFetch } from "../hooks/useFetch";

export default function OverdueIssuesPage() {
  const { authApi } = useAuth();
  const { loading, data } = useFetch(async () => {
    const { data } = await authApi.get("/issues/overdue");
    return data;
  }, []);

  if (loading) return <Spinner />;
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Overdue Issues</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-left border-b"><th className="py-2">Book</th><th>Member</th><th>Due</th><th>Fine</th></tr></thead>
          <tbody>
            {data.map((it) => (
              <tr key={it._id} className="border-b">
                <td className="py-2">{it.book?.title}</td>
                <td>{it.member?.name}</td>
                <td>{new Date(it.dueDate).toLocaleDateString()}</td>
                <td>₹{it.fine}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {data.length === 0 && <p className="text-slate-500">No overdue issues.</p>}
      </div>
    </div>
  );
}
