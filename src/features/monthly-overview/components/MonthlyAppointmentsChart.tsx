import { motion } from "framer-motion";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  staggerContainerVariants,
  staggerItemVariants,
  MONTHLY_APPOINTMENTS_BAR_TRANSITION,
} from "@/constants/animations";

interface WeeklyAppointmentStat {
  week_start: string;
  total: number;
  completed: number;
}

interface MonthlyAppointmentsChartsProps {
  data: WeeklyAppointmentStat[];
}

const glassCardClass =
  "relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 dark:border-white/10 dark:bg-white/4 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]";

export default function MonthlyAppointmentsCharts({
  data,
}: MonthlyAppointmentsChartsProps) {
  const maxValue = Math.max(...data.map((item) => item.total), 1);

  return (
    <Card className={glassCardClass}>
      <div className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-brand-300/15 blur-3xl dark:bg-brand-300/10" />

      <CardHeader className="relative border-b border-black/5 pb-4 dark:border-white/10">
        <CardTitle className="text-base font-semibold tracking-[-0.02em] text-foreground dark:text-white">
          Weekly Appointments
        </CardTitle>

        <p className="text-[12.5px] tracking-[-0.01em] text-muted-foreground">
          Appointment activity throughout the month
        </p>
      </CardHeader>

      <CardContent className="relative pt-5">
        {data.length === 0 ? (
          <div className="flex h-48 items-center justify-center rounded-2xl border border-dashed border-black/10 bg-white/40 text-[13px] text-muted-foreground backdrop-blur-md dark:border-white/10 dark:bg-white/2">
            No appointment activity this month.
          </div>
        ) : (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainerVariants}
            className="space-y-4"
          >
            {data.map((week, index) => {
              const totalWidth = (week.total / maxValue) * 100;

              const completedWidth =
                week.total > 0 ? (week.completed / week.total) * 100 : 0;

              return (
                <motion.div
                  key={week.week_start}
                  variants={staggerItemVariants}
                  className="space-y-2.5 rounded-2xl border border-white/75 bg-white/60 p-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.02),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md transition-colors hover:bg-white/80 dark:border-white/8 dark:bg-white/3 dark:shadow-none dark:hover:bg-white/6"
                >
                  <div className="flex items-center justify-between gap-3 text-[13px]">
                    <span className="font-semibold tracking-[-0.01em] text-foreground dark:text-white">
                      Week {index + 1}
                    </span>

                    <span className="rounded-full border border-black/6 bg-white/75 px-2.5 py-0.5 text-[11.5px] font-medium tabular-nums text-muted-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/10 dark:bg-white/8 dark:text-white/80 dark:shadow-none">
                      {week.completed} / {week.total} completed
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-black/6 dark:bg-white/8">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${totalWidth}%` }}
                      transition={MONTHLY_APPOINTMENTS_BAR_TRANSITION}
                      className="h-full overflow-hidden rounded-full bg-brand-300 dark:bg-brand-700"
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${completedWidth}%` }}
                        transition={MONTHLY_APPOINTMENTS_BAR_TRANSITION}
                        className="h-full rounded-full bg-brand-800 dark:bg-brand-300"
                      />
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        <div className="mt-6 flex flex-wrap gap-4 border-t border-black/5 pt-4 text-[12px] font-medium text-muted-foreground dark:border-white/10">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-brand-300 dark:bg-brand-700" />
            <span>Total appointments</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-brand-800 dark:bg-brand-300" />
            <span>Completed appointments</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
