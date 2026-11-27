import React, {useEffect, useRef} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {AlertTriangle, Bell, CheckCheck, Info, ShieldAlert, Trash2} from 'lucide-react';
import {NavTab, NotificationItem} from '../types/crisis';

interface NotificationCenterProps {
  open: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onMarkRead: (id: string) => void;
  onClearAll: () => void;
  onSelectNotification: (notif: NotificationItem) => void;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({
  open,
  onClose,
  notifications,
  onMarkAllRead,
  onMarkRead,
  onClearAll,
  onSelectNotification,
}) => {
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open, onClose]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const iconForSeverity = (severity: NotificationItem['severity']) => {
    if (severity === 'urgent') {
      return <ShieldAlert className="w-4 h-4 text-red-600 dark:text-red-400" />;
    }
    if (severity === 'warning') {
      return (
        <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
      );
    }
    return <Info className="w-4 h-4 text-blue-600 dark:text-sky-400" />;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          initial={{opacity: 0, y: 8, scale: 0.97}}
          animate={{opacity: 1, y: 0, scale: 1}}
          exit={{opacity: 0, y: 6, scale: 0.97}}
          transition={{duration: 0.16, ease: 'easeOut'}}
          className="fixed inset-x-3 top-[74px] sm:absolute sm:inset-x-auto sm:right-0 sm:top-auto sm:mt-3 w-auto sm:w-96 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-sky-200/80 dark:border-slate-700 shadow-[0_18px_45px_rgba(37,99,235,0.12)] z-50 overflow-hidden"
          role="dialog"
          aria-label="Pusat Notifikasi"
        >
          <div className="px-4 py-3 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-blue-600 dark:text-sky-400" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Pusat Notifikasi
              </h3>
              {unreadCount > 0 && (
                <span className="text-[11px] font-mono font-semibold text-blue-600 dark:text-sky-400">
                  ({unreadCount} baru)
                </span>
              )}
            </div>

            <div className="flex items-center gap-1">
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={onMarkAllRead}
                  className="p-1.5 text-xs text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-sky-400 rounded-lg hover:bg-sky-50 dark:hover:bg-slate-800 cursor-pointer"
                  title="Tandai semua telah dibaca"
                >
                  <CheckCheck className="w-4 h-4" />
                </button>
              )}
              {notifications.length > 0 && (
                <button
                  type="button"
                  onClick={onClearAll}
                  className="p-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-slate-800 cursor-pointer"
                  title="Bersihkan notifikasi"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
            {notifications.length === 0 ? (
              <div className="py-10 px-4 text-center text-xs text-slate-500 dark:text-slate-400">
                Belum ada notifikasi baru saat ini.
              </div>
            ) : (
              notifications.map((notif) => (
                <button
                  key={notif.id}
                  type="button"
                  onClick={() => {
                    onMarkRead(notif.id);
                    onSelectNotification(notif);
                    onClose();
                  }}
                  className={`w-full text-left px-4 py-3 flex items-start gap-3 transition-colors cursor-pointer ${
                    notif.read
                      ? 'bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      : 'bg-sky-50/70 dark:bg-sky-950/30 hover:bg-sky-100/70 dark:hover:bg-sky-950/50'
                  }`}
                >
                  <div className="mt-0.5 shrink-0">{iconForSeverity(notif.severity)}</div>
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <p
                        className={`text-xs leading-snug ${
                          notif.read
                            ? 'font-medium text-slate-800 dark:text-slate-200'
                            : 'font-bold text-slate-900 dark:text-white'
                        }`}
                      >
                        {notif.title}
                      </p>
                      {!notif.read && (
                        <span className="text-[10px] font-semibold text-blue-600 dark:text-sky-400 shrink-0">
                          Baru
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {notif.message}
                    </p>
                    <p className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                      {notif.timestamp}
                    </p>
                  </div>
                </button>
              ))
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
