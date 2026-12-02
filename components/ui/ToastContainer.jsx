"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { EASE_SMOOTH } from "@/lib/animations";

const ICONS = {
  success: <CheckCircle2 className="w-5 h-5 text-primary-btn shrink-0" strokeWidth={1.9} />,
  error: <AlertCircle className="w-5 h-5 text-danger shrink-0" strokeWidth={1.9} />,
  info: <Info className="w-5 h-5 text-accent-btn shrink-0" strokeWidth={1.9} />,
};

const BAR_COLOR = {
  success: "bg-primary-btn",
  error: "bg-danger",
  info: "bg-accent-btn",
};

export default function ToastContainer() {
  const { toasts, dismissToast } = useStore();

  return (
    <div
      aria-live="polite"
      className="fixed z-[90] bottom-[88px] left-4 right-4 md:left-auto md:bottom-6 md:right-6 flex flex-col gap-2.5 pointer-events-none md:w-[360px]"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.25, ease: EASE_SMOOTH }}
            className="pointer-events-auto relative overflow-hidden bg-card rounded-2xl shadow-[0_12px_32px_rgba(31,45,38,0.12)] border border-line px-4 py-3 flex items-center gap-3"
          >
            {ICONS[toast.type] || ICONS.success}
            <p className="text-sm font-medium text-ink flex-1 leading-snug">
              {toast.message}
            </p>
            {toast.actionLabel && toast.onAction && (
              <button
                type="button"
                onClick={() => {
                  toast.onAction();
                  dismissToast(toast.id);
                }}
                className="text-xs font-semibold text-primary-btn hover:text-primary-dark whitespace-nowrap cursor-pointer min-h-[36px] px-2"
              >
                {toast.actionLabel}
              </button>
            )}
            <button
              type="button"
              aria-label="Close notification"
              onClick={() => dismissToast(toast.id)}
              className="p-2 text-muted hover:text-ink rounded-full cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.75} />
            </button>
            <motion.span
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 3, ease: "linear" }}
              style={{ transformOrigin: "left" }}
              className={`absolute bottom-0 left-0 right-0 h-[2.5px] ${
                BAR_COLOR[toast.type] || BAR_COLOR.success
              }`}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
