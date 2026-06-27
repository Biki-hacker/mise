import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { useApp } from "../context/AppContext";

export const Toast: React.FC = () => {
  const { toasts, removeToast } = useApp();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map(toast => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
            className={`pointer-events-auto p-4 rounded-xl border flex items-start gap-3 shadow-2xl glass`}
            style={{
              borderColor:
                toast.type === "success"
                  ? "rgba(34, 197, 94, 0.3)"
                  : toast.type === "error"
                  ? "rgba(249, 115, 22, 0.3)"
                  : "rgba(245, 158, 11, 0.3)"
            }}
          >
            {toast.type === "success" && (
              <CheckCircle2 className="w-5 h-5 text-accent-green shrink-0 mt-0.5" />
            )}
            {toast.type === "error" && (
              <AlertCircle className="w-5 h-5 text-accent-coral shrink-0 mt-0.5" />
            )}
            {toast.type === "info" && (
              <Info className="w-5 h-5 text-accent-amber shrink-0 mt-0.5" />
            )}

            <div className="flex-1">
              <p className="text-sm font-medium text-text-primary leading-tight">
                {toast.message}
              </p>
            </div>

            <button
              onClick={() => removeToast(toast.id)}
              className="text-text-muted hover:text-text-primary transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default Toast;
