import { forwardRef } from "react";

const AppSelect = forwardRef(function AppSelect(
  { label, children, className = "", ...props },
  ref
) {
  return (
    <div>
      {label && (
        <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
          {label}
        </label>
      )}
      <select ref={ref} className={`input ${className}`} {...props}>
        {children}
      </select>
    </div>
  );
});

export default AppSelect;
