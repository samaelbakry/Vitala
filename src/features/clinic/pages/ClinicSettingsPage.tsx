
import { AlertCircle, Building2 } from "lucide-react";
import { motion } from "framer-motion";

import { useActiveClinic } from "../hooks/useActiveClinic";
import ClinicProfileForm from "../components/ClinicProfileForm";
import {
  fadeUpVariants,
  headerContainerVariants,
  headerItemVariants,
} from "@/constants/animations";

export default function ClinicSettingsPage() {
  const { activeClinic, isPending, isError } = useActiveClinic();

  if (isPending) {
    return (
      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        animate="visible"
        className="flex min-h-64 items-center justify-center"
      >
        <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-primary/20 border-t-primary dark:border-white/15 dark:border-t-sky-400" />
      </motion.div>
    );
  }

  if (isError || !activeClinic) {
    return (
      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        animate="visible"
        className="mx-auto max-w-5xl rounded-3xl border border-rose-500/20 bg-rose-500/10 p-6 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-2xl backdrop-saturate-150 dark:border-rose-400/20 dark:bg-rose-500/15 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35)] sm:p-7"
      >
        <div className="flex items-start gap-3.5">
          <motion.div
            initial={{ opacity: 0, scale: 0.7, rotate: -12 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-rose-500/20 bg-white/75 text-rose-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-rose-400/20 dark:bg-white/10 dark:text-rose-400 dark:shadow-none"
          >
            <AlertCircle className="h-5 w-5" strokeWidth={1.8} />
          </motion.div>

          <div className="space-y-1">
            <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
              Unable to load clinic information
            </h2>
            <p className="text-[13px] tracking-[-0.01em] text-muted-foreground">
              Please refresh the page or try again in a moment.
            </p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="mx-auto max-w-7xl space-y-8 pb-8"
    >
      <motion.div
        variants={headerContainerVariants}
        className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
      >
        <div>
          <motion.div
            variants={headerItemVariants}
            className="mb-3 inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-3 py-1 text-[11px] font-semibold tracking-tight text-primary shadow-[0_2px_8px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/6 dark:text-sky-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
          >
            <motion.span
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="h-1.5 w-1.5 rounded-full bg-primary dark:bg-sky-400"
            />
            Workspace management
          </motion.div>

          <motion.h1
            variants={headerItemVariants}
            className="text-2xl font-semibold tracking-[-0.03em] text-foreground dark:text-white sm:text-3xl"
          >
            Clinic Settings
          </motion.h1>

          <motion.p
            variants={headerItemVariants}
            className="mt-1.5 text-[13.5px] tracking-[-0.01em] text-muted-foreground"
          >
            Manage your clinic profile and contact information.
          </motion.p>
        </div>

        <motion.div
          variants={headerItemVariants}
          whileHover={{ y: -3, scale: 1.01 }}
          transition={{ duration: 0.2 }}
          className="flex w-fit items-center gap-3.5 rounded-2xl border border-white/70 bg-white/75 px-4 py-3 shadow-[0_8px_24px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/5 dark:shadow-[0_10px_28px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.08)]"
        >
          <motion.div
            whileHover={{ rotate: 8, scale: 1.05 }}
            transition={{ duration: 0.25 }}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:border-sky-400/20 dark:bg-sky-400/15 dark:text-sky-300 dark:shadow-none"
          >
            <Building2 size={18} strokeWidth={1.75} />
          </motion.div>

          <div className="min-w-0">
            <p className="text-[11px] font-medium tracking-tight text-muted-foreground">
              Current workspace
            </p>
            <p className="max-w-48 truncate text-[13.5px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
              {activeClinic.name}
            </p>
          </div>
        </motion.div>
      </motion.div>

      <motion.section
        variants={fadeUpVariants}
        className="overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/4 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]"
      >
        <div className="p-5 sm:p-7">
          <ClinicProfileForm clinic={activeClinic} />
        </div>
      </motion.section>
    </motion.div>
  );
}
