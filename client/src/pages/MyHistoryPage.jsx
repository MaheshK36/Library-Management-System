import Spinner from "../components/Spinner";
import { useAuth } from "../context/AuthContext";
import { useFetch } from "../hooks/useFetch";

export default function MyHistoryPage() {
  const { authApi } = useAuth();
  const { loading, data } = useFetch(async () => {
    const { data } = await authApi.get("/issues");
    return data;
  }, []);

  if (loading) return <Spinner />;
  const outstandingFine = data
    .filter((x) => x.status !== "returned")
    .reduce((sum, x) => sum + (x.fine || 0), 0);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">My Borrowing History</h1>
      <div className="card">Outstanding Fine: <strong>₹{outstandingFine}</strong></div>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-left border-b"><th className="py-2">Book</th><th>Status</th><th>Due Date</th><th>Returned</th><th>Fine</th></tr></thead>
          <tbody>
            {data.map((it) => (
              <tr key={it._id} className="border-b">
                <td className="py-2">{it.book?.title}</td>
                <td className="capitalize">{it.status}</td>
                <td>{new Date(it.dueDate).toLocaleDateString()}</td>
                <td>{it.returnDate ? new Date(it.returnDate).toLocaleDateString() : "-"}</td>
                <td>₹{it.fine}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
