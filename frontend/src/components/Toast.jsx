const toastMap = {
  success: "border-emerald-300/40 bg-emerald-500/10 text-emerald-100",
  error: "border-rose-300/40 bg-rose-500/10 text-rose-100",
};

const Toast = ({ toast, onClose }) => {
  if (!toast) return null;

  return (
    <div className="fixed right-4 top-20 z-50">
      <div className={`rounded-xl border px-4 py-3 shadow-lg ${toastMap[toast.type] || toastMap.success}`}>
        <p className="font-medium">{toast.message}</p>
        <button className="mt-2 text-xs underline" type="button" onClick={onClose}>
          Dismiss
        </button>
      </div>
    </div>
  );
};

export default Toast;
