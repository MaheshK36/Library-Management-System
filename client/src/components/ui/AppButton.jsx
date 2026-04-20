export default function AppButton({
  children,
  type = "button",
  variant = "primary",
  className = "",
  ...rest
}) {
  const variants = {
    primary:
      "bg-brand-600 hover:bg-brand-700 text-white focus:ring-brand-300 dark:focus:ring-brand-600",
    secondary:
      "bg-slate-100 hover:bg-slate-200 text-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-100 focus:ring-slate-300",
    danger:
      "bg-red-600 hover:bg-red-700 text-white focus:ring-red-300 dark:focus:ring-red-600",
    accent:
      "bg-accent-600 hover:bg-accent-500 text-white focus:ring-accent-300 dark:focus:ring-accent-600",
  };

  return (
    <button
      type={type}
      className={`rounded-lg px-4 py-2.5 text-sm font-medium shadow-sm transition focus:outline-none focus:ring-2 ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
