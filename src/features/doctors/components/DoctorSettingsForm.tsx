import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CalendarDays,
  Loader2,
  Save,
  Stethoscope,
} from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import {
  cardEntranceVariants,
  fadeUpVariants,
  headerContainerVariants,
  headerItemVariants,
  scaleInVariants,
  staggerContainerVariants,
} from "@/constants/animations";

import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";
import type { DoctorWorkSchedule } from "@/features/doctors/doctors.type";
import { useUpdateDoctorSettings } from "@/features/doctors/hooks/useUpdateDoctorSettings";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  doctorSettingsSchema,
  type DoctorSettingsFormValues,
} from "../doctorSettings.schema";
import { INITIAL_SCHEDULE, WEEK_DAYS, type WeekDay } from "../helper";

export default function DoctorSettingsForm() {
  const { activeClinicId, activeMembership } = useActiveClinic();

  const updateDoctorSettings = useUpdateDoctorSettings();
  const isSubmitting = updateDoctorSettings.isPending;

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<DoctorSettingsFormValues>({
    resolver: zodResolver(doctorSettingsSchema),
    defaultValues: {
      specialty: "",
      licenseNumber: "",
      workSchedule: INITIAL_SCHEDULE,
    },
  });

  const workSchedule = useWatch({
    control,
    name: "workSchedule",
  });

  async function onSubmit(values: DoctorSettingsFormValues) {
    if (!activeClinicId || !activeMembership?.id) {
      toast.error("Your active clinic membership could not be found.");
      return;
    }

    try {
      await updateDoctorSettings.mutateAsync({
        clinic_id: activeClinicId,
        membership_id: activeMembership.id,
        specialty: values.specialty,
        license_number: values.licenseNumber,
        work_schedule: values.workSchedule as DoctorWorkSchedule,
      });

      toast.success("Doctor profile created successfully.");

      reset({
        specialty: "",
        licenseNumber: "",
        workSchedule: INITIAL_SCHEDULE,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Something went wrong.";

      toast.error(message);
    }
  }

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      variants={fadeUpVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={cardEntranceVariants} custom={0}>
        <Card className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/4 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]">
          <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-brand-300/15 blur-2xl dark:bg-brand-300/10" />

          <CardHeader className="relative border-b border-black/5 p-5 dark:border-white/10 sm:px-6 sm:py-5">
            <motion.div
              variants={headerContainerVariants}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-3.5"
            >
              <motion.div
                variants={headerItemVariants}
                className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-brand-300/30 bg-brand-100/80 text-brand-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-brand-300 dark:shadow-none"
              >
                <Stethoscope className="size-5" strokeWidth={1.75} />
              </motion.div>

              <div>
                <motion.div variants={headerItemVariants}>
                  <CardTitle className="text-base font-semibold tracking-[-0.02em] text-foreground dark:text-white">
                    Professional information
                  </CardTitle>
                </motion.div>

                <motion.div variants={headerItemVariants}>
                  <CardDescription className="mt-0.5 text-[13px] tracking-[-0.01em] text-muted-foreground">
                    Add your medical credentials and professional details.
                  </CardDescription>
                </motion.div>
              </div>
            </motion.div>
          </CardHeader>

          <CardContent className="relative grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 sm:p-6">
            <div className="space-y-1.5">
              <Label
                htmlFor="specialty"
                className="block text-[12.5px] font-medium tracking-[-0.01em] text-foreground/90 dark:text-white/90"
              >
                Medical specialty
              </Label>

              <Input
                id="specialty"
                {...register("specialty")}
                placeholder="e.g. Cardiology"
                disabled={isSubmitting}
                aria-invalid={!!errors.specialty}
                className="h-10 w-full rounded-xl border-black/10 bg-white/65 px-3 text-[13.5px] tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 hover:bg-white/80 focus-visible:border-primary/40 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-primary/15 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:bg-white/8 dark:focus-visible:border-sky-400/40 dark:focus-visible:bg-white/10 dark:focus-visible:ring-sky-400/15"
              />

              {errors.specialty?.message && (
                <p className="text-xs font-medium text-rose-500">
                  {errors.specialty.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="licenseNumber"
                className="block text-[12.5px] font-medium tracking-[-0.01em] text-foreground/90 dark:text-white/90"
              >
                Medical license number
              </Label>

              <Input
                id="licenseNumber"
                {...register("licenseNumber")}
                placeholder="Enter your license number"
                disabled={isSubmitting}
                aria-invalid={!!errors.licenseNumber}
                className="h-10 w-full rounded-xl border-black/10 bg-white/65 px-3 text-[13.5px] tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 hover:bg-white/80 focus-visible:border-primary/40 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-primary/15 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:bg-white/8 dark:focus-visible:border-sky-400/40 dark:focus-visible:bg-white/10 dark:focus-visible:ring-sky-400/15"
              />

              {errors.licenseNumber?.message && (
                <p className="text-xs font-medium text-rose-500">
                  {errors.licenseNumber.message}
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={cardEntranceVariants} custom={1}>
        <Card className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/4 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]">
          <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-sky-400/15 blur-2xl dark:bg-sky-500/10" />

          <CardHeader className="relative border-b border-black/5 p-5 dark:border-white/10 sm:px-6 sm:py-5">
            <motion.div
              variants={headerContainerVariants}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-3.5"
            >
              <motion.div
                variants={headerItemVariants}
                className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-brand-300/30 bg-brand-100/80 text-brand-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-brand-300 dark:shadow-none"
              >
                <CalendarDays className="size-5" strokeWidth={1.75} />
              </motion.div>

              <div>
                <motion.div variants={headerItemVariants}>
                  <CardTitle className="text-base font-semibold tracking-[-0.02em] text-foreground dark:text-white">
                    Working schedule
                  </CardTitle>
                </motion.div>

                <motion.div variants={headerItemVariants}>
                  <CardDescription className="mt-0.5 text-[13px] tracking-[-0.01em] text-muted-foreground">
                    Select your available days and working hours.
                  </CardDescription>
                </motion.div>
              </div>
            </motion.div>
          </CardHeader>

          <CardContent className="relative space-y-3 p-5 sm:p-6">
            <motion.div
              variants={staggerContainerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-3"
            >
              {WEEK_DAYS.map((day: WeekDay, index) => {
                const schedule = workSchedule[day];

                return (
                  <motion.div
                    key={day}
                    variants={cardEntranceVariants}
                    custom={index}
                    className={`grid grid-cols-1 gap-3.5 rounded-2xl border p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-md transition-all duration-200 sm:grid-cols-[1.1fr_1fr_1fr] sm:items-center dark:shadow-none ${
                      schedule.enabled
                        ? "border-brand-300/40 bg-white/75 dark:border-brand-300/25 dark:bg-white/6"
                        : "border-black/5 bg-white/45 opacity-80 dark:border-white/[0.07] dark:bg-white/2"
                    }`}
                  >
                    <label className="flex cursor-pointer items-center gap-3">
                      <input
                        type="checkbox"
                        {...register(`workSchedule.${day}.enabled`)}
                        disabled={isSubmitting}
                        className="size-4 rounded border-black/20 accent-brand-700 focus:ring-2 focus:ring-brand-400/30 dark:accent-brand-300"
                      />

                      <span className="text-[13.5px] font-semibold capitalize tracking-[-0.01em] text-foreground dark:text-white">
                        {day}
                      </span>
                    </label>

                    <div className="space-y-1.5">
                      <Label
                        htmlFor={`${day}-start`}
                        className="block text-[11.5px] font-medium tracking-[-0.01em] text-muted-foreground"
                      >
                        Start time
                      </Label>

                      <Input
                        id={`${day}-start`}
                        type="time"
                        {...register(`workSchedule.${day}.start`)}
                        disabled={!schedule.enabled || isSubmitting}
                        className="h-10 w-full rounded-xl border-black/10 bg-white/70 px-3 text-[13px] tabular-nums text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] transition-all hover:bg-white/85 focus-visible:border-primary/40 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-primary/15 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:bg-white/8 dark:focus-visible:border-sky-400/40 dark:focus-visible:bg-white/10 dark:focus-visible:ring-sky-400/15"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label
                        htmlFor={`${day}-end`}
                        className="block text-[11.5px] font-medium tracking-[-0.01em] text-muted-foreground"
                      >
                        End time
                      </Label>

                      <Input
                        id={`${day}-end`}
                        type="time"
                        {...register(`workSchedule.${day}.end`)}
                        disabled={!schedule.enabled || isSubmitting}
                        className="h-10 w-full rounded-xl border-black/10 bg-white/70 px-3 text-[13px] tabular-nums text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] transition-all hover:bg-white/85 focus-visible:border-primary/40 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-primary/15 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:bg-white/8 dark:focus-visible:border-sky-400/40 dark:focus-visible:bg-white/10 dark:focus-visible:ring-sky-400/15"
                      />
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>

      {errors.root?.message && (
        <motion.div
          variants={scaleInVariants}
          initial="hidden"
          animate="visible"
          role="alert"
          className="flex items-start gap-2.5 rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-[13px] font-medium text-rose-600 shadow-[0_4px_16px_rgba(225,29,72,0.06),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-xl dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-300 dark:shadow-none"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" strokeWidth={1.85} />
          <span>{errors.root.message}</span>
        </motion.div>
      )}

      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col-reverse justify-end gap-2.5 border-t border-black/5 pt-4 dark:border-white/10 sm:flex-row sm:items-center"
      >
        <Button
          type="submit"
          disabled={isSubmitting || !activeClinicId || !activeMembership?.id}
          className="h-10 w-full rounded-full bg-primary/90 px-6 text-[13.5px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:scale-[1.02] hover:bg-primary active:scale-[0.98] disabled:opacity-50 dark:shadow-[0_8px_24px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 size-4 animate-spin" />
              <span>Saving profile...</span>
            </>
          ) : (
            <>
              <Save className="mr-2 size-4" strokeWidth={1.85} />
              <span>Save profile</span>
            </>
          )}
        </Button>
      </motion.div>
    </motion.form>
  );
}
