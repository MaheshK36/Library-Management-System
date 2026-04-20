import { useState } from "react";
import toast from "react-hot-toast";
import AppButton from "../components/ui/AppButton";
import AppSelect from "../components/ui/AppSelect";
import StatusBadge from "../components/ui/StatusBadge";
import ConfirmModal from "../components/ConfirmModal";
import Spinner from "../components/Spinner";
import { useAuth } from "../context/AuthContext";
import { useFetch } from "../hooks/useFetch";

export default function AdminIssuesPage() {
  const { authApi } = useAuth();
  const [form, setForm] = useState({ memberId: "", bookId: "" });
  const [returning, setReturning] = useState(null);
  const { loading, data, setData } = useFetch(async () => {
    const [issues, members, books] = await Promise.all([
      authApi.get("/issues"),
      authApi.get("/members"),
      authApi.get("/books"),
    ]);
    return { issues: issues.data, members: members.data, books: books.data };
  }, []);

  const issueBook = async (e) => {
    e.preventDefault();
    try {
      const { data: issued } = await authApi.post("/issues", form);
      setData((prev) => ({ ...prev, issues: [issued, ...prev.issues] }));
      toast.success("Book issued");
    } catch (error) {
      toast.error(error.response?.data?.message || "Issue failed");
    }
  };

  const returnBook = async () => {
    try {
      const { data: issue } = await authApi.put(`/issues/${returning._id}/return`);
      setData((prev) => ({
        ...prev,
        issues: prev.issues.map((it) => (it._id === issue._id ? issue : it)),
      }));
      toast.success(`Book returned. Fine: ₹${issue.fine}`);
    } catch (error) {
      toast.error(error.response?.data?.message || "Return failed");
    } finally {
      setReturning(null);
    }
  };

  if (loading) return <Spinner />;
  const overdueCount = data.issues.filter(
    (it) => it.status !== "returned" && new Date(it.dueDate) < new Date()
  ).length;

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-semibold">Issue Management</h1>
      {overdueCount > 0 && (
        <div className="card border border-amber-200 dark:border-amber-800">
          <p className="text-amber-700 dark:text-amber-300">
            Warning: {overdueCount} issued book(s) are past due date.
          </p>
        </div>
      )}
      <form onSubmit={issueBook} className="card grid md:grid-cols-3 gap-3">
        <AppSelect
          value={form.memberId}
          onChange={(e) => setForm((v) => ({ ...v, memberId: e.target.value }))}
          required
        >
          <option value="">Select member</option>
          {data.members.filter((m) => m.isActive).map((m) => <option key={m._id} value={m._id}>{m.name}</option>)}
        </AppSelect>
        <AppSelect
          value={form.bookId}
          onChange={(e) => setForm((v) => ({ ...v, bookId: e.target.value }))}
          required
        >
          <option value="">Select book</option>
          {data.books.filter((b) => b.availableCopies > 0).map((b) => <option key={b._id} value={b._id}>{b.title}</option>)}
        </AppSelect>
        <AppButton type="submit">Issue Book</AppButton>
      </form>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-left border-b"><th className="py-2">Book</th><th>Member</th><th>Status</th><th>Due</th><th>Fine</th><th>Action</th></tr></thead>
          <tbody>
            {data.issues.map((it) => (
              <tr key={it._id} className="border-b">
                <td className="py-2">{it.book?.title}</td>
                <td>{it.member?.name}</td>
                <td className="capitalize"><StatusBadge value={it.status} /></td>
                <td>{new Date(it.dueDate).toLocaleDateString()}</td>
                <td>₹{it.fine}</td>
                <td>
                  {it.status !== "returned" && (
                    <AppButton variant="secondary" onClick={() => setReturning(it)}>
                      Return
                    </AppButton>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmModal
        open={Boolean(returning)}
        title="Return Book"
        message="Confirm return and fine calculation?"
        onCancel={() => setReturning(null)}
        onConfirm={returnBook}
      />
    </div>
  );
}
