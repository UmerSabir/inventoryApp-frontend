import { useEffect } from "react";
import useUIStore from "../../store/uiStore";

function Toast() {
  const { toast, clearToast } = useUIStore();

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(clearToast, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  if (!toast) return null;

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 rounded-md px-4 py-2 text-sm text-white
        ${toast.type === "error" ? "bg-red-600" : "bg-green-600"}
      `}
    >
      {toast.message}
    </div>
  );
}

export default Toast;