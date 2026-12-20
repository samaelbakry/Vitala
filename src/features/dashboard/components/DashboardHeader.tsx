
import { CalendarCheck, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import { cardEntranceVariants } from "@/constants/animations";

interface DashboardHeaderProps {
  isDoctor: boolean;
}

export default function DashboardHeader({
  isDoctor,
}: DashboardHeaderProps) {
  return (
    <motion.header
      custom={0}
      variants={cardEntranceVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
    >
      <div>
        <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-3 py-1 text-[11px] font-semibold tracking-tight text-brand-700 shadow-[0_2px_8px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/6 dark:text-brand-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-700 dark:bg-brand-300" />
          <span>Clinic overview</span>
        </div>

        <h1 className="text-3xl font-semibold tracking-[-0.035em] text-foreground dark:text-white sm:text-[38px]">
          Good day
          <span className="text-brand-700 dark:text-brand-300">.</span>
        </h1>

        <p className="mt-1.5 text-[13.5px] tracking-[-0.01em] text-muted-foreground">
          Here&apos;s what&apos;s happening at your clinic today.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <Link
          to="/patients"
          className="inline-flex h-10 items-center gap-2 rounded-full border border-black/10 bg-white/75 px-4.5 text-[13px] font-medium tracking-[-0.01em] text-foreground shadow-[0_4px_14px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl transition-all duration-200 hover:scale-[1.02] hover:bg-white active:scale-[0.98] dark:border-white/15 dark:bg-white/8 dark:text-white dark:shadow-[0_4px_16px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.1)] dark:hover:bg-white/15"
        >
          <Plus size={16} strokeWidth={1.9} />
          <span>Add patient</span>
        </Link>

        <Link
          to={isDoctor ? "/doctor/appointments" : "/appointments"}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-primary/90 px-5 text-[13px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:scale-[1.02] hover:bg-primary active:scale-[0.98] dark:shadow-[0_8px_24px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.2)]"
        >
          <CalendarCheck size={16} strokeWidth={1.8} />
          <span>New appointment</span>
        </Link>
      </div>
    </motion.header>
  );
}
