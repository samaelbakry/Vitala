import { ArrowUpRight, CalendarCheck, Stethoscope, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import { cardEntranceVariants } from "@/constants/animations";

interface DashboardOverviewProps {
  isDoctor: boolean;
}

export default function DashboardOverview({
  isDoctor,
}: DashboardOverviewProps) {
  return (
    <>
       <section className="grid grid-cols-1 gap-5 lg:grid-cols-[1.55fr_1fr]">
        <motion.div
          custom={0}
          variants={cardEntranceVariants}
          initial="hidden"
          animate="visible"
          className="group relative min-h-72 overflow-hidden rounded-3xl border border-white/70 bg-linear-to-br from-brand-100/80 via-white/75 to-white/60 p-6 text-foreground shadow-[0_12px_36px_rgba(15,23,42,0.05),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 dark:border-white/15 dark:from-brand-950/85 dark:via-brand-900/75 dark:to-neutral-900/80 dark:text-brand-100 dark:shadow-[0_16px_44px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.1)] sm:p-9"
        >
          <div className="pointer-events-none absolute -right-16 -top-24 h-80 w-80 rounded-full border border-brand-300/25 bg-brand-300/15 blur-3xl dark:border-brand-300/10 dark:bg-brand-300/10" />

          <div className="pointer-events-none absolute bottom-25 right-1/4 h-64 w-64 rounded-full bg-brand-300/20 blur-[90px] dark:bg-brand-300/10" />

          <div className="relative flex h-full flex-col items-start justify-between gap-8">
            <div>
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/70 bg-white/70 text-brand-800 shadow-[0_4px_12px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-brand-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                <CalendarCheck size={20} strokeWidth={1.75} />
              </div>

              <p className="text-[11px] font-semibold tracking-tight text-brand-800 dark:text-brand-300">
                Your clinic overview
              </p>

              <h2 className="mt-2.5 max-w-md text-2xl font-semibold leading-[1.3] tracking-[-0.03em] text-foreground dark:text-white sm:text-3xl">
                Better care starts with a more organized day.
              </h2>

              <p className="mt-3 max-w-md text-[13.5px] leading-6 tracking-[-0.01em] text-muted-foreground dark:text-brand-100/75">
                Manage your schedule, keep patient information organized, and
                make every visit feel effortless.
              </p>
            </div>

            <Link
              to={isDoctor ? "/doctor/appointments" : "/appointments"}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/30 bg-brand-700/95 px-5 text-[13px] font-medium tracking-[-0.01em] text-white shadow-[0_8px_20px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:scale-[1.02] hover:bg-brand-800 active:scale-[0.98] dark:border-white/15 dark:bg-white/15 dark:text-white dark:shadow-[0_8px_24px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.15)] dark:hover:bg-white/25"
            >
              <span>Schedule an appointment</span>
              <ArrowUpRight size={16} strokeWidth={1.8} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          custom={1}
          variants={cardEntranceVariants}
          initial="hidden"
          animate="visible"
          className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_8px_28px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 dark:border-white/10 dark:bg-white/4 dark:shadow-[0_10px_30px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.08)] sm:p-7"
        >
          <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-brand-300/15 blur-3xl dark:bg-brand-300/10" />

          <div className="relative flex h-full flex-col">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-brand-300/30 bg-brand-100/80 text-brand-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-brand-200 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
              <Stethoscope size={20} strokeWidth={1.75} />
            </div>

            <h2 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-foreground dark:text-white">
              Your clinic, connected.
            </h2>

            <p className="mt-2 text-[13.5px] leading-6 tracking-[-0.01em] text-muted-foreground">
              Everything you need to manage your clinic in one calm, organized
              workspace.
            </p>

            <div className="mt-auto space-y-2.5 pt-7">
              <Link
                to="/patients"
                className="group/link flex items-center justify-between rounded-2xl border border-black/5 bg-white/70 px-4 py-3 text-[13.5px] font-medium tracking-[-0.01em] text-foreground shadow-[0_2px_8px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md transition-all duration-200 hover:bg-white hover:shadow-[0_4px_14px_rgba(15,23,42,0.06)] dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/12"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-brand-100/80 text-brand-700 transition-transform duration-200 group-hover/link:scale-105 dark:bg-brand-300/15 dark:text-brand-300">
                    <Users size={15} strokeWidth={1.8} />
                  </span>
                  <span>Patients</span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="text-muted-foreground transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-foreground dark:group-hover/link:text-white"
                />
              </Link>

              <Link
                to={isDoctor ? "/doctor/appointments" : "/appointments"}
                className="group/link flex items-center justify-between rounded-2xl border border-black/5 bg-white/70 px-4 py-3 text-[13.5px] font-medium tracking-[-0.01em] text-foreground shadow-[0_2px_8px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md transition-all duration-200 hover:bg-white hover:shadow-[0_4px_14px_rgba(15,23,42,0.06)] dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/12"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-brand-100/80 text-brand-700 transition-transform duration-200 group-hover/link:scale-105 dark:bg-brand-300/15 dark:text-brand-300">
                    <CalendarCheck size={15} strokeWidth={1.8} />
                  </span>
                  <span>Appointments</span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="text-muted-foreground transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-foreground dark:group-hover/link:text-white"
                />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
      
    </>
  )
}
