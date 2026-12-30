
import { motion } from "framer-motion";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  staggerContainerVariants,
  staggerItemVariants,
  DOCTOR_PERFORMANCE_BAR_TRANSITION,
} from "@/constants/animations";

interface DoctorPerformanceProps {
  doctors: {
    doctor_id: string;
    doctor_name: string;
    completed_visits: number;
  }[];
}

const glassCardClass =
  "relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]";

export default function DoctorPerformance({
  doctors,
}: DoctorPerformanceProps) {
  const maxVisits = Math.max(
    ...doctors.map((doctor) => doctor.completed_visits),
    1,
  );

  return (
    <Card className={glassCardClass}>
      <div className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-brand-300/15 blur-3xl dark:bg-brand-300/10" />

      <CardHeader className="relative border-b border-black/5 pb-4 dark:border-white/10">
        <CardTitle className="text-base font-semibold tracking-[-0.02em] text-foreground dark:text-white">
          Doctor Performance
        </CardTitle>

        <p className="text-[12.5px] tracking-[-0.01em] text-muted-foreground">
          Doctors ranked by completed medical visits
        </p>
      </CardHeader>

      <CardContent className="relative pt-5">
        {doctors.length === 0 ? (
          <div className="flex h-48 items-center justify-center rounded-2xl border border-dashed border-black/10 bg-white/40 text-[13px] text-muted-foreground backdrop-blur-md dark:border-white/10 dark:bg-white/2">
            No completed medical visits yet.
          </div>
        ) : (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainerVariants}
            className="space-y-4"
          >
            {doctors.map((doctor, index) => (
              <motion.div
                key={doctor.doctor_id}
                variants={staggerItemVariants}
                className="space-y-2 rounded-2xl border border-white/75 bg-white/60 p-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.02),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md transition-colors hover:bg-white/80 dark:border-white/8 dark:bg-white/3 dark:shadow-none dark:hover:bg-white/6"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-xl border border-brand-300/30 bg-brand-100/80 text-xs font-semibold tabular-nums text-brand-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] dark:border-white/15 dark:bg-white/10 dark:text-brand-300 dark:shadow-none">
                      {index + 1}
                    </div>

                    <p className="truncate text-[13.5px] font-medium tracking-[-0.01em] text-foreground dark:text-white">
                      {doctor.doctor_name}
                    </p>
                  </div>

                  <span className="shrink-0 rounded-full border border-black/6 bg-white/75 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/10 dark:bg-white/8 dark:text-white dark:shadow-none">
                    {doctor.completed_visits}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-black/6 dark:bg-white/8">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${(doctor.completed_visits / maxVisits) * 100}%`,
                    }}
                    transition={DOCTOR_PERFORMANCE_BAR_TRANSITION}
                    className="h-full rounded-full bg-brand-700 dark:bg-brand-300"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}
