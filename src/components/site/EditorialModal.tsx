import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, type ReactNode } from "react";

interface EditorialModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

export function EditorialModal({ open, onClose, children }: EditorialModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20, rotate: -1 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="paper-card relative z-10 w-full max-w-3xl max-h-[85vh] overflow-y-auto p-8 sm:p-12"
          >
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 h-7 w-28 -rotate-2 bg-tape-red/70" />
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 size-10 rounded-full bg-paper-deep hover:bg-ochre/30 flex items-center justify-center transition-colors"
            >
              <X className="size-4 text-ink" />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}