
import { motion } from "framer-motion";
import {
  Activity,
  CalendarCheck,
  CalendarDays,
  CheckCircle2,
  Clock3,
  RefreshCw,
  Stethoscope,
  UserPlus,
  Users,
  XCircle,
} from "lucide-react";
import { useState } from "react";

import {
  headerContainerVariants,
  headerItemVariants,
  staggerContainerVariants,
  staggerItemVariants,
  statsContainerVariants,
  statCardVariants,
} from "@/constants/animations";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";
import { formatMonth, formatNumber, getCurrentMonth } from "@/lib/utils";
import DoctorPerformance from "../components/DoctorPerformance";
import MonthlyAppointmentsCharts from "../components/MonthlyAppointmentsChart";
import MonthlyOverviewSkeleton from "../components/MonthlyOverviewSkeleton";
import MonthlyOverviewStatCard from "../components/MonthlyOverviewStatCard";
import { useMonthlyOverview } from "../hooks/useMonthlyOverview";

const glassCardClass =
  "overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]";

export default function MonthlyOverviewPage() {
  const { activeClinicId, isPending: isClinicPending } = useActiveClinic();

  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth());

  const monthForQuery = `${selectedMonth}-01`;

  const {
    data,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useMonthlyOverview(activeClinicId ?? null, monthForQuery);

  const isLoading = isClinicPending || isPending;

  const summary = data?.summary;
  const comparison = data?.comparison;

  return (
    <main className="mx-auto max-w-7xl space-y-7 pb-10">
     
      <motion.header
        initial="hidden"
        animate="visible"
        variants={headerContainerVariants}
        className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
      >
        <motion.div
          variants={headerItemVariants}
          className="space-y-1.5"
        >
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/75 bg-white/70 px-3 py-1 text-[11px] font-semibold tracking-tight text-brand-800 shadow-[0_2px_8px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md dark:border-white/10 dark:bg-white/6 dark:text-brand-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <Activity className="size-3.5" strokeWidth={1.85} />
            <span>Clinic analytics</span>
          </div>

          <h1 className="text-2xl font-semibold tracking-[-0.03em] text-foreground dark:text-white sm:text-3xl">
            Monthly Overview
          </h1>

          <p className="text-[13.5px] tracking-[-0.01em] text-muted-foreground">
            Track your clinic performance and patient activity.
          </p>
        </motion.div>

        <motion.div
          variants={headerItemVariants}
          className="flex flex-wrap items-center gap-2.5"
        >
          <div className="flex h-10 items-center gap-2 rounded-full border border-white/75 bg-white/75 px-3.5 shadow-[0_4px_14px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl transition-all hover:bg-white/90 dark:border-white/10 dark:bg-white/6 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/10">
            <CalendarDays
              className="size-4 text-muted-foreground"
              strokeWidth={1.8}
            />

            <input
              type="month"
              value={selectedMonth}
              max={getCurrentMonth()}
              onChange={(event) => setSelectedMonth(event.target.value)}
              className="min-w-0 bg-transparent text-[13px] font-medium tracking-[-0.01em] text-foreground outline-none dark:text-white"
              aria-label="Select report month"
            />
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => refetch()}
            disabled={isFetching || isLoading}
            aria-label="Refresh report"
            className="size-10 rounded-full border border-white/75 bg-white/75 text-foreground shadow-[0_4px_14px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl transition-all duration-200 hover:scale-105 hover:bg-white active:scale-95 disabled:opacity-50 dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/12"
          >
            <RefreshCw
              className={`size-4 ${isFetching ? "animate-spin" : ""}`}
              strokeWidth={1.85}
            />
          </Button>
        </motion.div>
      </motion.header>


      {isLoading ? (
        <MonthlyOverviewSkeleton />
      ) : isError ? (
   
        <Card className={`${glassCardClass} border-rose-500/20`}>
          <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-500/20 bg-rose-500/10 text-rose-600 dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-300">
              <XCircle className="size-6" strokeWidth={1.85} />
            </div>

            <h2 className="text-base font-semibold tracking-[-0.02em] text-foreground dark:text-white">
              Unable to load monthly overview
            </h2>

            <p className="max-w-md text-[13px] text-muted-foreground">
              {error instanceof Error
                ? error.message
                : "Something went wrong while loading the report."}
            </p>

            <Button
              type="button"
              onClick={() => refetch()}
              variant="ghost"
              className="mt-1 h-10 rounded-full border border-black/10 bg-white/70 px-5 text-[13px] font-medium text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md transition-all hover:bg-white dark:border-white/10 dark:bg-white/8 dark:text-white dark:hover:bg-white/15"
            >
              Try again
            </Button>
          </CardContent>
        </Card>
      ) : !data || !summary || !comparison ? (
        <Card className={glassCardClass}>
          <CardContent className="py-12 text-center text-[13.5px] font-medium text-muted-foreground">
            No report data available for this month.
          </CardContent>
        </Card>
      ) : (
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainerVariants}
          className="space-y-6"
        >
          <motion.div
            variants={staggerItemVariants}
            className="flex items-center justify-between"
          >
            <p className="text-[13px] font-medium tracking-[-0.01em] text-muted-foreground">
              Report for{" "}
              <span className="font-semibold text-foreground dark:text-white">
                {formatMonth(selectedMonth)}
              </span>
            </p>

            {isFetching && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/65 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground backdrop-blur-md dark:border-white/10 dark:bg-white/6">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-700 dark:bg-brand-300" />
                Updating...
              </span>
            )}
          </motion.div>

          <motion.section
            variants={statsContainerVariants}
            className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
          >
            <MonthlyOverviewStatCard
              title="Total Appointments"
              value={summary.total_appointments}
              description="Appointments scheduled this month"
              icon={CalendarDays}
              change={comparison.appointments_change}
            />

            <MonthlyOverviewStatCard
              title="Completed Appointments"
              value={summary.completed_appointments}
              description="Successfully completed appointments"
              icon={CalendarCheck}
            />

            <MonthlyOverviewStatCard
              title="New Patients"
              value={summary.new_patients}
              description="Patients registered this month"
              icon={UserPlus}
              change={comparison.new_patients_change}
            />

            <MonthlyOverviewStatCard
              title="Completion Rate"
              value={`${summary.completion_rate.toFixed(1)}%`}
              description="Appointment completion rate"
              icon={CheckCircle2}
            />
          </motion.section>

          <motion.section
            variants={staggerItemVariants}
            className="grid gap-5 lg:grid-cols-2"
          >
            <MonthlyAppointmentsCharts
              data={data.weekly_appointments}
            />

            <DoctorPerformance
              doctors={data.doctor_performance}
            />
          </motion.section>

          <motion.section
            variants={statsContainerVariants}
            className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
          >
            <motion.div variants={statCardVariants}>
              <Card
                className={`${glassCardClass} hover:-translate-y-0.5 hover:bg-white/85 dark:hover:bg-white/[0.07]`}
              >
                <CardContent className="flex items-center gap-4 p-5">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-brand-300/30 bg-brand-100/80 text-brand-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] dark:border-white/15 dark:bg-white/10 dark:text-brand-300 dark:shadow-none">
                    <Users className="size-5" strokeWidth={1.85} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] font-medium text-muted-foreground">
                      Returning Patients
                    </p>

                    <p className="mt-0.5 text-2xl font-semibold tracking-[-0.02em] tabular-nums text-foreground dark:text-white">
                      {formatNumber(summary.returning_patients)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={statCardVariants}>
              <Card
                className={`${glassCardClass} hover:-translate-y-0.5 hover:bg-white/85 dark:hover:bg-white/[0.07]`}
              >
                <CardContent className="flex items-center gap-4 p-5">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-brand-300/30 bg-brand-100/80 text-brand-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] dark:border-white/15 dark:bg-white/10 dark:text-brand-300 dark:shadow-none">
                    <Stethoscope className="size-5" strokeWidth={1.85} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] font-medium text-muted-foreground">
                      Completed Visits
                    </p>

                    <p className="mt-0.5 text-2xl font-semibold tracking-[-0.02em] tabular-nums text-foreground dark:text-white">
                      {formatNumber(summary.completed_medical_visits)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={statCardVariants}>
              <Card
                className={`${glassCardClass} hover:-translate-y-0.5 hover:bg-white/85 dark:hover:bg-white/[0.07]`}
              >
                <CardContent className="flex items-center gap-4 p-5">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-rose-500/20 bg-rose-500/10 text-rose-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-300 dark:shadow-none">
                    <XCircle className="size-5" strokeWidth={1.85} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] font-medium text-muted-foreground">
                      Cancelled
                    </p>

                    <p className="mt-0.5 text-2xl font-semibold tracking-[-0.02em] tabular-nums text-foreground dark:text-white">
                      {formatNumber(summary.cancelled_appointments)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={statCardVariants}>
              <Card
                className={`${glassCardClass} hover:-translate-y-0.5 hover:bg-white/85 dark:hover:bg-white/[0.07]`}
              >
                <CardContent className="flex items-center gap-4 p-5">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10 text-amber-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:border-amber-400/20 dark:bg-amber-400/15 dark:text-amber-300 dark:shadow-none">
                    <Clock3 className="size-5" strokeWidth={1.85} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] font-medium text-muted-foreground">
                      No-show
                    </p>

                    <p className="mt-0.5 text-2xl font-semibold tracking-[-0.02em] tabular-nums text-foreground dark:text-white">
                      {formatNumber(summary.no_show_appointments)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.section>

          <motion.div variants={staggerItemVariants}>
            <Card
              className={`${glassCardClass} group relative border-white/80 bg-linear-to-br from-brand-100/80 via-white/75 to-brand-300/25 dark:border-white/15 dark:from-brand-900/40 dark:via-white/5 dark:to-brand-700/20`}
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-300/25 blur-3xl transition-transform duration-500 group-hover:scale-110 dark:bg-brand-300/15" />

              <div className="pointer-events-none absolute -bottom-20 -left-12 h-40 w-40 rounded-full bg-sky-400/15 blur-3xl dark:bg-sky-400/10" />

              <CardContent className="relative flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
                <div className="flex items-center gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/85 bg-brand-800 text-white shadow-[0_10px_24px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md transition-transform duration-300 group-hover:scale-105 dark:border-white/20 dark:bg-brand-300 dark:text-brand-950 dark:shadow-[0_10px_24px_rgba(0,0,0,0.35)]">
                    <Stethoscope className="size-5" strokeWidth={1.9} />
                  </div>

                  <div className="min-w-0">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-700/15 bg-white/70 px-2.5 py-0.5 text-[10.5px] font-semibold tracking-tight text-brand-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/8 dark:text-brand-300 dark:shadow-none">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-700 dark:bg-brand-300" />
                      Most Active Doctor
                    </span>

                    <p className="mt-1.5 truncate text-base font-semibold tracking-[-0.02em] text-foreground dark:text-white sm:text-lg">
                      {data.most_active_doctor?.doctor_name ??
                        "No completed visits yet"}
                    </p>
                  </div>
                </div>

                {data.most_active_doctor && (
                  <div className="flex items-baseline gap-2.5 rounded-2xl border border-white/80 bg-white/65 px-4 py-2.5 shadow-[0_4px_14px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl dark:border-white/10 dark:bg-white/6 dark:shadow-none sm:flex-col sm:items-end sm:gap-0.5 sm:px-5 sm:py-3">
                    <p className="text-2xl font-bold tracking-[-0.03em] tabular-nums text-foreground dark:text-white">
                      {data.most_active_doctor.completed_visits}
                    </p>

                    <p className="text-[11.5px] font-medium text-muted-foreground">
                      Completed medical visits
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </main>
  );
}
