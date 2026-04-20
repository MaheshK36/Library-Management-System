const palette = {
  issued: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-200",
  overdue: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-200",
  returned: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200",
  paid: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200",
  unpaid: "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-200",
  active: "bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-200",
  inactive: "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200",
};

export default function StatusBadge({ value }) {
  const key = String(value || "").toLowerCase();
  return (
    <span className={`status-pill ${palette[key] || "bg-slate-100 text-slate-700"}`}>
      {value}
    </span>
  );
}
