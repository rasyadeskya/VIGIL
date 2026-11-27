import React from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {AlertTriangle, CheckCircle2, Info, X} from 'lucide-react';
import {ToastMessage} from '../types/crisis';

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({
  toasts,
  onDismiss,
}) => {
  return (
    <div
      className="fixed bottom-4 inset-x-3 sm:inset-x-auto sm:right-4 z-50 flex flex-col gap-2.5 sm:max-w-sm sm:w-full pointer-events-none"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{opacity: 0, y: 16, scale: 0.96}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 12, scale: 0.96}}
            transition={{duration: 0.2}}
            className={`pointer-events-auto rounded-2xl p-3.5 backdrop-blur-xl border shadow-[0_12px_32px_rgba(15,23,42,0.12)] flex items-start gap-3 ${
              toast.variant === 'crisis'
                ? 'bg-red-50/95 dark:bg-red-950/90 border-red-200 dark:border-red-800 text-red-950 dark:text-red-100'
                : toast.variant === 'success'
                  ? 'bg-emerald-50/95 dark:bg-emerald-950/90 border-emerald-200 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100'
                  : 'bg-white/95 dark:bg-slate-900/95 border-sky-200 dark:border-slate-700 text-slate-900 dark:text-slate-100'
            }`}
          >
            <div className="mt-0.5 shrink-0">
              {toast.variant === 'crisis' ? (
                <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400" />
              ) : toast.variant === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Info className="w-4 h-4 text-blue-600 dark:text-sky-400" />
              )}
            </div>
            <div className="min-w-0 flex-1 text-xs">
              <p className="font-bold">{toast.title}</p>
              <p className="opacity-85 mt-0.5 leading-relaxed">
                {toast.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="p-1 rounded-lg opacity-60 hover:opacity-100 cursor-pointer shrink-0"
              aria-label="Tutup pemberitahuan"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
