import {
  formatTime,
  WEEK_DAYS,
  type WorkSchedule,
} from "@/features/doctors/helper";
import type { useClinicDoctors } from "@/features/patients/hooks/useClinicDoctors";
import { memo, useMemo } from "react";
import { motion } from "framer-motion";
import DoctorDetail from "./DoctorDetail";
import { formatDate } from "@/lib/utils";
import { CalendarDays, Clock3 } from "lucide-react";
import { Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";
import { useRemoveClinicDoctor } from "@/features/staff/hooks/useRemoveClinicDoctor";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { cardEntranceVariants } from "@/constants/animations";

type Doctor = NonNullable<ReturnType<typeof useClinicDoctors>["data"]>[number];

export default memo(function DoctorCard({
  doctor,
  index,
}: {
  doctor: Doctor;
  index: number;
}) {
  const schedule = doctor.work_schedule as WorkSchedule | null;

  const activeDays = useMemo(
    () => WEEK_DAYS.filter((day) => schedule?.[day]?.enabled),
    [schedule],
  );

  const { role } = useActiveClinic();

  const removeDoctor = useRemoveClinicDoctor();

  const isAdmin = role === "admin";

  const handleRemoveDoctor = async () => {
    try {
      await removeDoctor.mutateAsync({
        clinicId: doctor.clinic_id,
        membershipId: doctor.membership_id,
      });
      toast.success(`${doctor.full_name} has been removed from the clinic.`);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to remove doctor.",
      );
    }
  };

  return (
    <motion.article
      custom={index}
      variants={cardEntranceVariants}
      initial="hidden"
      animate="visible"
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/70 bg-white/80 p-5 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] transition-[transform,background-color,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:bg-white/90 hover:shadow-[0_14px_40px_rgba(15,23,42,0.07),inset_0_1px_0_rgba(255,255,255,0.95)] dark:border-white/10 dark:bg-white/5 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:border-white/20 dark:hover:bg-white/8 sm:p-6"
    >
      <div className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-[radial-gradient(circle,var(--color-brand-300)_0%,transparent_70%)] opacity-20 dark:opacity-10" />

      <div className="relative">
        <div className="mb-5 flex items-start justify-between gap-3 border-b border-black/5 pb-5 dark:border-white/10">
          <div className="flex min-w-0 items-center gap-3.5">
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-white/80 bg-brand-100/90 text-lg font-semibold text-brand-800 shadow-[0_6px_16px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] dark:border-white/15 dark:bg-brand-700/40 dark:text-brand-100 dark:shadow-none">
              {(doctor.full_name ?? "D").charAt(0).toUpperCase()}
            </div>

            <div className="min-w-0">
              <h2 className="truncate text-base font-semibold tracking-[-0.02em] text-foreground dark:text-white">
                Dr. {doctor.full_name}
              </h2>
              <p className="mt-0.5 truncate text-[12.5px] font-medium tracking-[-0.01em] text-muted-foreground">
                {doctor.specialty || "Specialty not specified"}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/15 dark:text-emerald-300">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Active
            </span>

            {isAdmin && (
              <AlertDialog>
                <AlertDialogTrigger>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    disabled={removeDoctor.isPending}
                    aria-label={`Remove Dr. ${doctor.full_name}`}
                    className="size-9 shrink-0 rounded-full border border-rose-500/15 bg-rose-500/10 text-rose-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-rose-500/20 active:scale-95 disabled:opacity-50 dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-300 dark:shadow-none dark:hover:bg-rose-500/25"
                  >
                    <Trash2 className="size-4" strokeWidth={1.85} />
                  </Button>
                </AlertDialogTrigger>

                <AlertDialogContent className="rounded-3xl border border-white/70 bg-white/85 p-5 text-foreground shadow-[0_24px_60px_rgba(15,23,42,0.18),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 dark:border-white/15 dark:bg-neutral-950/85 dark:text-white dark:shadow-[0_24px_70px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.1)] sm:max-w-md sm:p-7">
                  <AlertDialogHeader className="space-y-2 text-left">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-500/20 bg-rose-500/10 text-rose-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-md dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-300 dark:shadow-none">
                      <Trash2 className="size-5" strokeWidth={1.85} />
                    </div>

                    <AlertDialogTitle className="text-lg font-semibold tracking-[-0.02em] text-foreground dark:text-white">
                      Remove doctor from clinic?
                    </AlertDialogTitle>

                    <AlertDialogDescription className="text-[13.5px] leading-relaxed tracking-[-0.01em] text-muted-foreground">
                      Dr. {doctor.full_name} will lose access to this clinic.
                      Their professional profile will also be removed. This
                      action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>

                  <AlertDialogFooter className="mt-6 flex-col-reverse gap-2 border-t border-black/5 pt-4 dark:border-white/10 sm:flex-row sm:items-center sm:justify-end sm:gap-2.5">
                    <AlertDialogCancel
                      disabled={removeDoctor.isPending}
                      className="mt-0 h-10 w-full rounded-full border border-black/10 bg-white/65 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md transition-all hover:bg-white/90 dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/15 sm:w-auto"
                    >
                      Cancel
                    </AlertDialogCancel>

                    <AlertDialogAction
                      onClick={handleRemoveDoctor}
                      disabled={removeDoctor.isPending}
                      className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-rose-600/95 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-white shadow-[0_8px_20px_rgba(225,29,72,0.28),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:scale-[1.02] hover:bg-rose-600 active:scale-[0.98] disabled:opacity-50 dark:shadow-[0_8px_24px_rgba(225,29,72,0.4),inset_0_1px_0_rgba(255,255,255,0.22)] sm:w-auto"
                    >
                      {removeDoctor.isPending ? (
                        <>
                          <Loader2 className="size-4 animate-spin" />
                          <span>Removing...</span>
                        </>
                      ) : (
                        <>
                          <Trash2 className="size-4" strokeWidth={1.85} />
                          <span>Remove</span>
                        </>
                      )}
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <DoctorDetail label="License number" value={doctor.license_number} />
          <DoctorDetail label="Doctor profile ID" value={doctor.id} />
          <DoctorDetail label="Membership ID" value={doctor.membership_id} />
          <DoctorDetail
            label="Created at"
            value={formatDate(doctor.created_at)}
          />
          <DoctorDetail
            label="Last updated"
            value={formatDate(doctor.updated_at)}
          />
        </div>
      </div>

      <div className="relative mt-5 h-55 overflow-y-auto border-t border-black/5 pt-4 dark:border-white/10">
        {" "}
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-[12px] font-semibold tracking-[-0.01em] text-foreground/85 dark:text-white/85">
            <CalendarDays
              className="size-3.5 text-brand-700 dark:text-brand-300"
              strokeWidth={1.85}
            />
            <span>Work schedule</span>
          </div>

          <span className="rounded-full border border-brand-300/30 bg-brand-100/80 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-brand-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:border-brand-300/20 dark:bg-brand-500/15 dark:text-brand-500 dark:shadow-none">
            {activeDays.length} working days
          </span>
        </div>
        {activeDays.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-black/10 bg-white/55 px-4 py-3.5 text-center text-[12.5px] text-muted-foreground dark:border-white/10 dark:bg-white/2">
            No work schedule configured.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {activeDays.map((day) => {
              const daySchedule = schedule?.[day];

              return (
                <div
                  key={day}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/80 bg-white/75 px-3.5 py-2.5 shadow-[0_2px_8px_rgba(15,23,42,0.02),inset_0_1px_0_rgba(255,255,255,0.85)] transition-colors hover:bg-white/90 dark:border-white/[0.07] dark:bg-white/4 dark:shadow-none dark:hover:bg-white/[0.07]"
                >
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-semibold capitalize tracking-[-0.01em] text-foreground dark:text-white">
                      {day}
                    </p>

                    <p className="mt-0.5 flex items-center gap-1.5 text-[11px] font-medium tabular-nums text-muted-foreground">
                      <Clock3 className="size-3 shrink-0" strokeWidth={1.8} />
                      <span className="truncate">
                        {formatTime(daySchedule?.start)} –{" "}
                        {formatTime(daySchedule?.end)}
                      </span>
                    </p>
                  </div>

                  <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] dark:bg-emerald-400" />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </motion.article>
  );
});
