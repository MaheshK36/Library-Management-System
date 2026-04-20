import Spinner from "../components/Spinner";
import { useAuth } from "../context/AuthContext";
import { useFetch } from "../hooks/useFetch";

export default function MyBooksPage() {
  const { authApi } = useAuth();
  const { loading, data } = useFetch(async () => {
    const { data } = await authApi.get("/issues");
    return data.filter((x) => x.status !== "returned");
  }, []);

  if (loading) return <Spinner />;
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">My Issued Books</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-left border-b"><th className="py-2">Book</th><th>Issue Date</th><th>Due Date</th><th>Status</th></tr></thead>
          <tbody>
            {data.map((it) => (
              <tr key={it._id} className="border-b">
                <td className="py-2">{it.book?.title}</td>
                <td>{new Date(it.issueDate).toLocaleDateString()}</td>
                <td>{new Date(it.dueDate).toLocaleDateString()}</td>
                <td className="capitalize">{it.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {data.length === 0 && <p className="text-slate-500">No active books.</p>}
      </div>
    </div>
  );
}
