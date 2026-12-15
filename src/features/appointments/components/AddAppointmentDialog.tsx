import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { Plus } from "lucide-react";

import { useCreateAppointment } from "../hooks/useCreateAppointment";
import { usePatients } from "@/features/patients/hooks/usePatients";
import { useClinicDoctors } from "@/features/patients/hooks/useClinicDoctors";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { AppointmentFormValues } from "../appointments.type";

const durationOptions = [
  { value: "15", label: "15 minutes" },
  { value: "30", label: "30 minutes" },
  { value: "45", label: "45 minutes" },
  { value: "60", label: "60 minutes" },
];

const initialForm: AppointmentFormValues = {
  patientId: "",
  doctorId: "",
  scheduledAt: "",
  duration: "30",
  reason: "",
  notes: "",
};

const fieldClassName =
  "h-10 w-full rounded-xl border-black/10 bg-white/65 px-3 text-[13.5px] tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 hover:bg-white/80 focus-visible:border-primary/40 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-primary/15 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:bg-white/[0.08] dark:focus-visible:border-sky-400/40 dark:focus-visible:bg-white/[0.1] dark:focus-visible:ring-sky-400/15";

const selectContentClassName =
  "rounded-2xl border border-white/70 bg-white/90 p-1 text-foreground shadow-[0_18px_44px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/15 dark:bg-neutral-900/90 dark:text-white dark:shadow-[0_18px_52px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.1)]";

const selectItemClassName =
  "rounded-xl py-2 text-[13.5px] tracking-[-0.01em] transition-colors focus:bg-black/[0.05] dark:focus:bg-white/10";

const labelClassName =
  "block text-[12.5px] font-medium tracking-[-0.01em] text-foreground/90 dark:text-white/90";

export default function AddAppointmentDialog({
  clinicId,
}: {
  clinicId: string;
}) {
  const [open, setOpen] = useState(false);

  const createAppointment = useCreateAppointment();

  const { data: patients = [], isPending: patientsPending } = usePatients(
    clinicId,
    "",
  );

  const { data: doctors = [], isPending: doctorsPending } =
    useClinicDoctors(clinicId);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<AppointmentFormValues>({
    defaultValues: initialForm,
    mode: "onChange",
  });

  function onSubmit(values: AppointmentFormValues) {
    createAppointment.mutate(
      {
        clinicId,
        patientId: values.patientId,
        doctorId: values.doctorId,
        scheduledAt: new Date(values.scheduledAt).toISOString(),
        durationMinutes: Number(values.duration),
        reason: values.reason,
        notes: values.notes,
      },
      {
        onSuccess: () => {
          reset(initialForm);
          setOpen(false);
        },
      },
    );
  }

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);

    if (!nextOpen) {
      createAppointment.reset();
      reset(initialForm);
    }
  }

  const isLoadingOptions = patientsPending || doctorsPending;
  const noOptions = patients.length === 0 || doctors.length === 0;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger>
        <Button
          type="button"
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-primary/90 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md backdrop-saturate-150 transition-all duration-200 hover:scale-[1.02] hover:bg-primary active:scale-[0.98] dark:shadow-[0_8px_24px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.2)] sm:w-auto"
        >
          <Plus size={16} strokeWidth={2} />
          <span>Add appointment</span>
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-3xl border border-white/70 bg-white/80 p-5 text-foreground shadow-[0_24px_60px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 dark:border-white/15 dark:bg-neutral-950/80 dark:shadow-[0_24px_70px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)] sm:max-w-xl sm:p-7">
        <DialogHeader className="space-y-1.5 border-b border-black/5 pb-4 text-left dark:border-white/10">
          <DialogTitle className="text-lg font-semibold tracking-[-0.02em] text-foreground dark:text-white">
            New appointment
          </DialogTitle>

          <DialogDescription className="text-[13px] tracking-[-0.01em] text-muted-foreground">
            Choose a patient, doctor, and appointment time.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label
                htmlFor="appointment-patient"
                className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85"
              >
                Patient
              </Label>

              <Controller
                name="patientId"
                control={control}
                rules={{ required: "Please select a patient" }}
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={patientsPending || createAppointment.isPending}
                  >
                    <SelectTrigger
                      id="appointment-patient"
                      className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all focus:ring-2 focus:ring-primary/30 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                    >
                      <SelectValue placeholder="Select patient">
                        {
                          patients.find((patient) => patient.id === field.value)
                            ?.full_name
                        }
                      </SelectValue>
                    </SelectTrigger>

                    <SelectContent className="rounded-lg border border-white/60 bg-white/85 shadow-[0_16px_40px_rgba(15,23,42,0.14)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/15 dark:bg-neutral-900/85 dark:shadow-[0_16px_48px_rgba(0,0,0,0.5)]">
                      {patients.map((patient) => (
                        <SelectItem
                          key={patient.id}
                          value={patient.id}
                          className="rounded-lg text-[13.5px] focus:bg-black/5 dark:focus:bg-white/10"
                        >
                          {patient.full_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />

              {errors.patientId && (
                <p
                  className="text-[12px] font-medium text-rose-600 dark:text-rose-400"
                  role="alert"
                >
                  {errors.patientId.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="appointment-doctorId"
                className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85"
              >
                Doctor
              </Label>

              <Controller
                name="doctorId"
                control={control}
                rules={{ required: "Please select a doctor" }}
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={doctorsPending || createAppointment.isPending}
                  >
                    <SelectTrigger
                      id="appointment-doctorId"
                      className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all focus:ring-2 focus:ring-primary/30 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                    >
                      <SelectValue placeholder="Select doctor">
                        {
                          doctors.find((doctor) => doctor.id === field.value)
                            ?.full_name
                        }
                      </SelectValue>
                    </SelectTrigger>

                    <SelectContent className="rounded-lg border border-white/60 bg-white/85 shadow-[0_16px_40px_rgba(15,23,42,0.14)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/15 dark:bg-neutral-900/85 dark:shadow-[0_16px_48px_rgba(0,0,0,0.5)]">
                      {doctors.map((doctor) => (
                        <SelectItem
                          key={doctor.id}
                          value={doctor.id}
                          className="rounded-lg text-[13.5px] focus:bg-black/5 dark:focus:bg-white/10"
                        >
                          {doctor.full_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />

              {errors.doctorId && (
                <p
                  className="text-[12px] font-medium text-rose-600 dark:text-rose-400"
                  role="alert"
                >
                  {errors.doctorId.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="appointment-scheduled-at"
                className={labelClassName}
              >
                Date and time
              </Label>

              <Input
                id="appointment-scheduled-at"
                type="datetime-local"
                {...register("scheduledAt", {
                  required: "Please select a date and time",
                })}
                className={fieldClassName}
              />

              {errors.scheduledAt && (
                <p
                  className="text-[12px] font-medium text-rose-600 dark:text-rose-400"
                  role="alert"
                >
                  {errors.scheduledAt.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="appointment-duration" className={labelClassName}>
                Duration
              </Label>

              <Controller
                name="duration"
                control={control}
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={createAppointment.isPending}
                  >
                    <SelectTrigger
                      id="appointment-duration"
                      className={fieldClassName}
                    >
                      <SelectValue />
                    </SelectTrigger>

                    <SelectContent className={selectContentClassName}>
                      {durationOptions.map((option) => (
                        <SelectItem
                          key={option.value}
                          value={option.value}
                          className={selectItemClassName}
                        >
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="appointment-reason" className={labelClassName}>
                Reason
              </Label>

              <Input
                id="appointment-reason"
                {...register("reason")}
                placeholder="e.g. Follow-up"
                className={fieldClassName}
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="appointment-notes" className={labelClassName}>
                Notes
              </Label>

              <Textarea
                id="appointment-notes"
                {...register("notes")}
                placeholder="Additional notes"
                rows={3}
                className="min-h-24 w-full resize-y rounded-xl border-black/10 bg-white/65 px-3 py-2.5 text-[13.5px] tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 hover:bg-white/80 focus-visible:border-primary/40 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-primary/15 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:bg-white/[0.08] dark:focus-visible:border-sky-400/40 dark:focus-visible:bg-white/[0.1] dark:focus-visible:ring-sky-400/15"
              />
            </div>
          </div>

          {noOptions && !isLoadingOptions && (
            <div
              className="rounded-2xl border border-rose-500/20 bg-rose-500/10 px-3.5 py-2.5 text-[13px] font-medium text-rose-600 backdrop-blur-md dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-300"
              role="alert"
            >
              Add an active patient and doctor to this clinic before scheduling.
            </div>
          )}

          {createAppointment.isError && (
            <div
              className="rounded-2xl border border-rose-500/20 bg-rose-500/10 px-3.5 py-2.5 text-[13px] font-medium text-rose-600 backdrop-blur-md dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-300"
              role="alert"
            >
              {createAppointment.error.message}
            </div>
          )}

          <DialogFooter className="mt-6 flex-col-reverse gap-2 border-t border-black/5 pt-4 dark:border-white/10 sm:flex-row sm:items-center sm:justify-end sm:gap-2.5">
            <Button
              type="button"
              variant="ghost"
              onClick={() => handleOpenChange(false)}
              disabled={createAppointment.isPending}
              className="h-10 w-full rounded-full border border-black/10 bg-white/60 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all hover:bg-white/90 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/15 sm:w-auto"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={
                createAppointment.isPending ||
                isLoadingOptions ||
                noOptions ||
                !isValid
              }
              className="h-10 w-full rounded-full bg-primary/90 px-6 text-[13.5px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:bg-primary active:scale-[0.98] disabled:opacity-50 dark:shadow-[0_8px_24px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] sm:w-auto"
            >
              {createAppointment.isPending
                ? "Creating..."
                : "Create appointment"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
