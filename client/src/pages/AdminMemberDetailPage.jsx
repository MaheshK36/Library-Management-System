import { useParams } from "react-router-dom";
import Spinner from "../components/Spinner";
import { useAuth } from "../context/AuthContext";
import { useFetch } from "../hooks/useFetch";

export default function AdminMemberDetailPage() {
  const { id } = useParams();
  const { authApi } = useAuth();
  const { loading, data } = useFetch(async () => {
    const { data } = await authApi.get(`/members/${id}`);
    return data;
  }, [id]);

  if (loading) return <Spinner />;
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">{data.member.name} - Borrowing History</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="py-2">Book</th><th>Status</th><th>Due</th><th>Fine</th>
            </tr>
          </thead>
          <tbody>
            {data.history.map((it) => (
              <tr key={it._id} className="border-b">
                <td className="py-2">{it.book?.title}</td>
                <td className="capitalize">{it.status}</td>
                <td>{new Date(it.dueDate).toLocaleDateString()}</td>
                <td>₹{it.fine}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
