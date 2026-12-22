import { motion } from "framer-motion";
import {
  BadgeCheck,
  CalendarDays,
  Clock3,
  FileBadge,
  Stethoscope,
} from "lucide-react";

import {
  cardEntranceVariants,
  fadeUpVariants,
  headerContainerVariants,
  headerItemVariants,
  scaleInVariants,
  staggerContainerVariants,
} from "@/constants/animations";
import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";
import { useMyDoctorProfile } from "@/features/patients/hooks/useClinicDoctors";
import { formatTime, WEEK_DAYS } from "../helper";

export default function DoctorProfileOverview() {
  const { activeClinicId, activeMembership } = useActiveClinic();

  const {
    data: doctorProfile,
    isPending,
    isError,
  } = useMyDoctorProfile(activeClinicId, activeMembership?.id ?? null);

  if (isPending) {
    return (
      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        animate="visible"
        className="animate-pulse rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/4 dark:shadow-none"
      >
        <div className="flex items-center gap-3.5">
          <div className="h-14 w-14 rounded-2xl bg-black/5 dark:bg-white/10" />
          <div className="space-y-2">
            <div className="h-5 w-44 rounded-lg bg-black/5 dark:bg-white/10" />
            <div className="h-3.5 w-60 rounded-lg bg-black/5 dark:bg-white/10" />
          </div>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="h-24 rounded-2xl bg-black/5 dark:bg-white/10" />
          <div className="h-24 rounded-2xl bg-black/5 dark:bg-white/10" />
        </div>
      </motion.div>
    );
  }

  if (isError) {
    return (
      <motion.div
        variants={scaleInVariants}
        initial="hidden"
        animate="visible"
        role="alert"
        className="rounded-3xl border border-rose-500/20 bg-rose-500/10 px-5 py-4 text-[13.5px] font-medium text-rose-600 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-2xl dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-300 dark:shadow-none"
      >
        Unable to load your professional profile.
      </motion.div>
    );
  }

  if (!doctorProfile) {
    return null;
  }

  const schedule = doctorProfile.work_schedule ?? {};
  const workingDays = WEEK_DAYS.filter((day) => schedule[day]?.enabled);

  return (
    <motion.section
      variants={fadeUpVariants}
      initial="hidden"
      animate="visible"
      className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/4 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]"
    >
      <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-brand-300/15 blur-3xl dark:bg-brand-300/10" />

      <motion.div
        variants={headerContainerVariants}
        initial="hidden"
        animate="visible"
        className="relative flex flex-col justify-between gap-4 border-b border-black/5 p-5 dark:border-white/10 sm:flex-row sm:items-center sm:px-6 sm:py-5"
      >
        <div className="flex items-center gap-3.5">
          <motion.div
            variants={headerItemVariants}
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/80 bg-brand-100/90 text-brand-800 shadow-[0_6px_18px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md dark:border-white/15 dark:bg-brand-700/40 dark:text-brand-100 dark:shadow-none"
          >
            <Stethoscope className="size-7" strokeWidth={1.7} />
          </motion.div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <motion.h2
                variants={headerItemVariants}
                className="text-lg font-semibold tracking-[-0.02em] text-foreground dark:text-white"
              >
                Professional overview
              </motion.h2>

              <motion.span
                variants={headerItemVariants}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium tracking-[-0.01em] text-emerald-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] backdrop-blur-md dark:border-emerald-400/20 dark:bg-emerald-400/15 dark:text-emerald-300 dark:shadow-none"
              >
                <BadgeCheck className="size-3.5" strokeWidth={1.9} />
                <span>Profile created</span>
              </motion.span>
            </div>

            <motion.p
              variants={headerItemVariants}
              className="mt-1 text-[13px] tracking-[-0.01em] text-muted-foreground"
            >
              Your professional information and availability.
            </motion.p>
          </div>
        </div>
      </motion.div>

      <div className="relative space-y-6 p-5 sm:p-6">
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <motion.div
            variants={cardEntranceVariants}
            custom={0}
            className="flex items-center gap-3.5 rounded-2xl border border-black/5 bg-white/55 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md dark:border-white/8 dark:bg-white/3 dark:shadow-none"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/5 bg-white/80 text-brand-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/10 dark:bg-white/[0.07] dark:text-brand-300 dark:shadow-none">
              <Stethoscope className="size-4.5" strokeWidth={1.8} />
            </div>

            <div className="min-w-0">
              <p className="text-[11.5px] font-medium tracking-[-0.01em] text-muted-foreground">
                Medical specialty
              </p>
              <p className="mt-0.5 truncate text-[15px] font-semibold tracking-[-0.015em] text-foreground dark:text-white">
                {doctorProfile.specialty || "Not specified"}
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={cardEntranceVariants}
            custom={1}
            className="flex items-center gap-3.5 rounded-2xl border border-black/5 bg-white/55 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md dark:border-white/8 dark:bg-white/3 dark:shadow-none"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/5 bg-white/80 text-brand-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/10 dark:bg-white/[0.07] dark:text-brand-300 dark:shadow-none">
              <FileBadge className="size-4.5" strokeWidth={1.8} />
            </div>

            <div className="min-w-0">
              <p className="text-[11.5px] font-medium tracking-[-0.01em] text-muted-foreground">
                License number
              </p>
              <p className="mt-0.5 truncate text-[15px] font-semibold tracking-[-0.015em] text-foreground tabular-nums dark:text-white">
                {doctorProfile.license_number || "Not specified"}
              </p>
            </div>
          </motion.div>
        </motion.div>

        <div>
          <motion.div
            variants={headerContainerVariants}
            initial="hidden"
            animate="visible"
            className="mb-3.5 flex items-center justify-between gap-2"
          >
            <motion.div
              variants={headerItemVariants}
              className="flex items-center gap-2"
            >
              <CalendarDays
                className="size-4 text-brand-700 dark:text-brand-300"
                strokeWidth={1.85}
              />
              <h3 className="text-[13.5px] font-semibold tracking-[-0.015em] text-foreground dark:text-white">
                Weekly availability
              </h3>
            </motion.div>

            <motion.span
              variants={headerItemVariants}
              className="rounded-full border border-brand-300/30 bg-brand-100/80 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-brand-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:border-brand-300/20 dark:bg-brand-500/15 dark:text-brand-500 dark:shadow-none"
            >
              {workingDays.length} working days
            </motion.span>
          </motion.div>

          {workingDays.length > 0 ? (
            <motion.div
              variants={staggerContainerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {workingDays.map((day, index) => {
                const daySchedule = schedule[day];

                return (
                  <motion.div
                    key={day}
                    variants={cardEntranceVariants}
                    custom={index}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-white/80 bg-white/65 px-4 py-3 shadow-[0_2px_10px_rgba(15,23,42,0.02),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl transition-all duration-200 hover:bg-white/85 dark:border-white/8 dark:bg-white/[0.035] dark:shadow-none dark:hover:bg-white/6"
                  >
                    <div>
                      <p className="text-[13.5px] font-semibold capitalize tracking-[-0.01em] text-foreground dark:text-white">
                        {day}
                      </p>

                      <p className="mt-1 flex items-center gap-1.5 text-[12px] font-medium tabular-nums text-muted-foreground">
                        <Clock3 className="size-3.5" strokeWidth={1.8} />
                        <span>
                          {formatTime(daySchedule.start)} –{" "}
                          {formatTime(daySchedule.end)}
                        </span>
                      </p>
                    </div>

                    <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] dark:bg-emerald-400" />
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              variants={scaleInVariants}
              initial="hidden"
              animate="visible"
              className="rounded-2xl border border-dashed border-black/10 bg-white/40 p-5 text-center text-[13px] text-muted-foreground backdrop-blur-md dark:border-white/10 dark:bg-white/2"
            >
              No working days have been configured.
            </motion.div>
          )}
        </div>

        {doctorProfile.updated_at && (
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            className="border-t border-black/5 pt-4 text-[11.5px] font-medium tabular-nums text-muted-foreground dark:border-white/10"
          >
            Last updated:{" "}
            {new Date(doctorProfile.updated_at).toLocaleDateString("en-US", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </motion.div>
        )}
      </div>
    </motion.section>
  );
}