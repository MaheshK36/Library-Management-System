import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import Skeleton from "../components/Skeleton";
import AppButton from "../components/ui/AppButton";
import AppSelect from "../components/ui/AppSelect";
import StatusBadge from "../components/ui/StatusBadge";
import { useAuth } from "../context/AuthContext";
import { useFetch } from "../hooks/useFetch";

export default function FinesPage() {
  const { authApi } = useAuth();
  const [statusFilter, setStatusFilter] = useState("all");
  const { loading, data, setData } = useFetch(async () => {
    const [finesRes, summaryRes] = await Promise.all([
      authApi.get("/fines"),
      authApi.get("/fines/summary"),
    ]);
    return { fines: finesRes.data, summary: summaryRes.data };
  }, []);

  const markPaid = async (fineId) => {
    try {
      const { data: paidFine } = await authApi.post(`/fines/pay/${fineId}`);
      setData((prev) => ({
        ...prev,
        fines: prev.fines.map((fine) => (fine._id === paidFine._id ? paidFine : fine)),
        summary: {
          ...prev.summary,
          totalCollected: (prev.summary.totalCollected || 0) + paidFine.fineAmount,
          totalPending: Math.max(
            0,
            (prev.summary.totalPending || 0) - paidFine.fineAmount
          ),
        },
      }));
      toast.success("Fine marked as paid");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to mark paid");
    }
  };

  const filteredRows = useMemo(() => {
    if (!data) return [];
    if (statusFilter === "all") return data.fines;
    return data.fines.filter((row) => row.status === statusFilter);
  }, [data, statusFilter]);

  if (loading || !data) {
    return (
      <div className="space-y-4">
        <div className="grid sm:grid-cols-3 gap-4">
          <Skeleton className="h-24" />
          <Skeleton className="h-24" />
          <Skeleton className="h-24" />
        </div>
        <Skeleton className="h-96" />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-semibold">Fine & Penalty Management</h1>
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="card">
          <p className="text-slate-500 dark:text-slate-400 text-sm">Total Fines Pending</p>
          <p className="text-3xl font-semibold mt-1">₹{data.summary.totalPending || 0}</p>
        </div>
        <div className="card">
          <p className="text-slate-500 dark:text-slate-400 text-sm">Total Collected</p>
          <p className="text-3xl font-semibold mt-1">₹{data.summary.totalCollected || 0}</p>
        </div>
        <div className="card">
          <p className="text-slate-500 dark:text-slate-400 text-sm">Overdue Books</p>
          <p className="text-3xl font-semibold mt-1">{data.summary.overdueBooksCount || 0}</p>
        </div>
      </div>

      <div className="card">
        <div className="mb-4">
          <AppSelect
            label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="max-w-xs"
          >
            <option value="all">All</option>
            <option value="paid">Paid</option>
            <option value="unpaid">Unpaid</option>
          </AppSelect>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b border-slate-200 dark:border-slate-700">
                <th className="py-2">Member Name</th>
                <th>Book Title</th>
                <th>Days Overdue</th>
                <th>Fine Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((fine) => (
                <tr key={fine._id} className="border-b border-slate-100 dark:border-slate-700">
                  <td className="py-2">{fine.memberId?.name || "-"}</td>
                  <td>{fine.bookId?.title || "-"}</td>
                  <td>{fine.daysOverdue}</td>
                  <td>₹{fine.fineAmount}</td>
                  <td>
                    <StatusBadge value={fine.status} />
                  </td>
                  <td>
                    {fine.status === "unpaid" ? (
                      <AppButton
                        variant="accent"
                        onClick={() => markPaid(fine._id)}
                        className="text-xs"
                      >
                        Mark as Paid
                      </AppButton>
                    ) : (
                      "-"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredRows.length === 0 && (
            <div className="py-8 text-center text-slate-500 dark:text-slate-400">
              No fines found for the selected status.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
