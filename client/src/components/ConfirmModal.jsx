import AppButton from "./ui/AppButton";

export default function ConfirmModal({ open, title, message, onCancel, onConfirm }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="card w-full max-w-md">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-slate-600 dark:text-slate-300 mt-2">{message}</p>
        <div className="flex justify-end gap-2 mt-5">
          <AppButton onClick={onCancel} variant="secondary">
            Cancel
          </AppButton>
          <AppButton onClick={onConfirm}>
            Confirm
          </AppButton>
        </div>
      </div>
    </div>
  );
}
