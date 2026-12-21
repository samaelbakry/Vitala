import { useEffect, useRef, useState } from "react";
import { Wifi, WifiOff } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useNetworkStatus } from "@/hooks/common/useNetworkStatus";

export default function NetworkStatusBanner() {
  const { isOnline } = useNetworkStatus();
  const wasOfflineRef = useRef(false);
  const [showReconnected, setShowReconnected] = useState(false);

  useEffect(() => {
    if (!isOnline) {
      wasOfflineRef.current = true;
      return;
    }

    if (wasOfflineRef.current) {
      wasOfflineRef.current = false;
      setShowReconnected(true);

      const timer = window.setTimeout(() => {
        setShowReconnected(false);
      }, 3000);

      return () => window.clearTimeout(timer);
    }
  }, [isOnline]);

  return (
    <AnimatePresence mode="wait">
      {!isOnline ? (
        <motion.div
          key="offline"
          initial={{ y: -56, opacity: 0, scale: 0.98 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -56, opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          role="alert"
          aria-live="assertive"
          className="pointer-events-none fixed inset-x-0 top-3 z-100 flex justify-center px-4 sm:top-4"
        >
          <div className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-amber-500/25 bg-white/85 px-4 py-2.5 text-[13px] font-medium tracking-[-0.01em] text-amber-800 shadow-[0_12px_32px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150 dark:border-amber-400/25 dark:bg-neutral-950/85 dark:text-amber-200 dark:shadow-[0_14px_38px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)]">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-amber-500/20 bg-amber-500/15 text-amber-700 dark:border-amber-400/20 dark:bg-amber-400/15 dark:text-amber-300">
              <WifiOff className="size-3.5" strokeWidth={1.9} />
            </span>

            <span>You&apos;re offline. Check your internet connection.</span>
          </div>
        </motion.div>
      ) : (
        showReconnected && (
          <motion.div
            key="online"
            initial={{ y: -56, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -56, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            role="status"
            aria-live="polite"
            className="pointer-events-none fixed inset-x-0 top-3 z-100 flex justify-center px-4 sm:top-4"
          >
            <div className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-white/85 px-4 py-2.5 text-[13px] font-medium tracking-[-0.01em] text-emerald-800 shadow-[0_12px_32px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150 dark:border-emerald-400/25 dark:bg-neutral-950/85 dark:text-emerald-200 dark:shadow-[0_14px_38px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)]">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-emerald-500/20 bg-emerald-500/15 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/15 dark:text-emerald-300">
                <Wifi className="size-3.5" strokeWidth={1.9} />
              </span>

              <span>Back online.</span>
            </div>
          </motion.div>
        )
      )}
    </AnimatePresence>
  );
}