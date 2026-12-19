import {
  CalendarPlus,
  FileHeart,
  Stethoscope,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";

import {
  headerContainerVariants,
  headerItemVariants,
  statsContainerVariants,
  statCardVariants,
} from "@/constants/animations";

import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";
import { Card, CardContent } from "@/components/ui/card";

import { useMedicalRecords } from "../hooks/useMedicalRecords";

export default function MedicalRecordHeader() {
  const { activeClinicId, isPending: isClinicPending } = useActiveClinic();

  const {
    data: records = [],
    isPending: isRecordsPending,
    isError,
  } = useMedicalRecords(activeClinicId ?? null, "");

  const isLoading = isClinicPending || isRecordsPending;

  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const newThisMonth = records.filter((record) => {
    return new Date(record.created_at) >= startOfMonth;
  }).length;

  const assignedRecords = records.filter(
    (record) => record.patient.doctor_id !== null,
  ).length;

  const unassignedRecords = records.length - assignedRecords;

  const stats = [
    {
      label: "Total medical records",
      value: records.length,
      description: "Patient histories in this clinic",
      icon: FileHeart,
      iconClass:
        "border-brand-300/30 bg-brand-100/80 text-brand-700 dark:border-white/15 dark:bg-white/10 dark:text-brand-300",
      glowClass: "bg-brand-300/15 dark:bg-brand-300/10",
    },
    {
      label: "New this month",
      value: newThisMonth,
      description: "Records created this month",
      icon: CalendarPlus,
      iconClass:
        "border-sky-300/30 bg-sky-100/80 text-sky-700 dark:border-sky-300/20 dark:bg-sky-500/10 dark:text-sky-300",
      glowClass: "bg-sky-400/15 dark:bg-sky-500/10",
    },
    {
      label: "Doctor assignment",
      value: assignedRecords,
      description: `${unassignedRecords} ${
        unassignedRecords === 1 ? "record" : "records"
      } unassigned`,
      icon: Stethoscope,
      iconClass:
        "border-violet-300/30 bg-violet-100/80 text-violet-700 dark:border-violet-300/20 dark:bg-violet-500/10 dark:text-violet-300",
      glowClass: "bg-violet-400/15 dark:bg-violet-500/10",
    },
  ];

  return (
    <section className="space-y-5">
      <motion.div
        variants={headerContainerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
      >
        <div className="space-y-1.5">
          <motion.div
            variants={headerItemVariants}
            className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-3 py-1 text-[11px] font-semibold tracking-tight text-brand-700 shadow-[0_2px_8px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/6 dark:text-brand-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-700 dark:bg-brand-300" />
            Patient care
          </motion.div>

          <motion.h1
            variants={headerItemVariants}
            className="text-2xl font-semibold tracking-[-0.03em] text-foreground dark:text-white sm:text-3xl"
          >
            Medical Records
          </motion.h1>

          <motion.p
            variants={headerItemVariants}
            className="text-[13.5px] tracking-[-0.01em] text-muted-foreground"
          >
            Monitor patient histories and doctor assignments.
          </motion.p>
        </div>

        <motion.div
          variants={headerItemVariants}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-white/75 bg-white/70 px-3.5 py-1.5 text-[12px] font-medium tracking-[-0.01em] text-foreground shadow-[0_4px_14px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
        >
          <Users className="size-3.5 text-brand-700 dark:text-brand-300" />
          <span>Clinic overview</span>
        </motion.div>
      </motion.div>

      <motion.div
        variants={statsContainerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.div
              key={stat.label}
              variants={statCardVariants}
              custom={index}
            >
              <Card className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_28px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/85 hover:shadow-[0_14px_36px_rgba(15,23,42,0.07),inset_0_1px_0_rgba(255,255,255,0.95)] dark:border-white/10 dark:bg-white/4 dark:shadow-[0_10px_30px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:border-white/20 dark:hover:bg-white/[0.07]">
                <div
                  className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full blur-2xl transition-opacity duration-300 group-hover:opacity-100 ${stat.glowClass}`}
                />

                <CardContent className="relative flex items-center justify-between gap-3 p-5">
                  <div className="min-w-0 space-y-1">
                    <p className="text-[13.5px] font-medium tracking-[-0.01em] text-muted-foreground">
                      {stat.label}
                    </p>

                    <p className="text-[34px] font-semibold tracking-[-0.04em] text-foreground tabular-nums dark:text-white">
                      {isLoading || isError ? "—" : stat.value}
                    </p>

                    <p className="text-[11.5px] text-muted-foreground">
                      {isLoading || isError
                        ? "Data currently unavailable"
                        : stat.description}
                    </p>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.7, rotate: -12 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.35 + index * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] ${stat.iconClass}`}
                  >
                    <Icon className="size-5" strokeWidth={1.75} />
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}