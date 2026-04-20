import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import AppButton from "../components/ui/AppButton";
import StatusBadge from "../components/ui/StatusBadge";
import Spinner from "../components/Spinner";
import { useAuth } from "../context/AuthContext";
import { useFetch } from "../hooks/useFetch";

export default function AdminMembersPage() {
  const { authApi } = useAuth();
  const { loading, data, setData } = useFetch(async () => {
    const { data } = await authApi.get("/members");
    return data;
  }, []);

  const toggleStatus = async (member) => {
    try {
      const { data } = await authApi.put(`/members/${member._id}/status`, {
        isActive: !member.isActive,
      });
      setData((prev) => prev.map((m) => (m._id === data._id ? data : m)));
      toast.success("Member status updated");
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Members</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="py-2">Name</th><th>Email</th><th>Status</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((member) => (
              <tr key={member._id} className="border-b">
                <td className="py-2">{member.name}</td>
                <td>{member.email}</td>
                <td>
                  <StatusBadge value={member.isActive ? "active" : "inactive"} />
                </td>
                <td className="space-x-2">
                  <AppButton variant="secondary" onClick={() => toggleStatus(member)}>
                    {member.isActive ? "Deactivate" : "Activate"}
                  </AppButton>
                  <Link className="text-accent-600" to={`/admin/members/${member._id}`}>History</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
