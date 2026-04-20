import { forwardRef } from "react";

const AppInput = forwardRef(function AppInput(
  { label, error, className = "", ...props },
  ref
) {
  return (
    <div>
      {label && (
        <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
          {label}
        </label>
      )}
      <input
        ref={ref}
        className={`input ${error ? "border-red-500 focus:ring-red-300" : ""} ${className}`}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
});

export default AppInput;
