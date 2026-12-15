
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { useClinicDoctors } from "@/features/patients/hooks/useClinicDoctors";
import { usePatients } from "@/features/patients/hooks/usePatients";
import { statusOptions, type Appointment, type EditAppointmentFormValues } from "../appointments.type";
import { useUpdateAppointment } from "../hooks/useUpdateAppointment";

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


function toDateTimeLocal(value: string) {
  const date = new Date(value);
  const offset = date.getTimezoneOffset();

  return new Date(date.getTime() - offset * 60_000)
    .toISOString()
    .slice(0, 16);
}

export default function EditAppointmentDialog({
  appointment,
  clinicId,
}: {
  appointment: Appointment;
  clinicId: string;
}) {
  const [open, setOpen] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    reset,
  } = useForm<EditAppointmentFormValues>({
    defaultValues: {
      patientId: appointment.patient_id,
      doctorId: appointment.doctor_id,
      scheduledAt: toDateTimeLocal(appointment.scheduled_at),
      durationMinutes: String(appointment.duration_minutes),
      status: appointment.status,
      reason: appointment.reason ?? "",
      notes: appointment.notes ?? "",
    },
  });

  const { data: patients = [], isPending: patientsPending } =
    usePatients(clinicId, "");

  const { data: doctors = [], isPending: doctorsPending } =
    useClinicDoctors(clinicId);

  const updateAppointment = useUpdateAppointment();

  useEffect(() => {
    if (!open) return;

    reset({
      patientId: appointment.patient_id,
      doctorId: appointment.doctor_id,
      scheduledAt: toDateTimeLocal(appointment.scheduled_at),
      durationMinutes: String(appointment.duration_minutes),
      status: appointment.status,
      reason: appointment.reason ?? "",
      notes: appointment.notes ?? "",
    });
  }, [open, appointment, reset]);

  const onSubmit = (values: EditAppointmentFormValues) => {
    updateAppointment.mutate(
      {
        clinicId,
        appointmentId: appointment.id,
        values: {
          patientId: values.patientId,
          doctorId: values.doctorId,
          scheduledAt: new Date(values.scheduledAt).toISOString(),
          durationMinutes: Number(values.durationMinutes),
          status: values.status,
          reason: values.reason,
          notes: values.notes,
        },
      },
      {
        onSuccess: () => setOpen(false),
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-8 rounded-full border border-black/10 bg-white/70 px-3.5 text-[12.5px] font-medium tracking-[-0.01em] text-foreground shadow-[0_2px_8px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md transition-all duration-200 hover:scale-[1.02] hover:bg-white active:scale-[0.98] dark:border-white/10 dark:bg-white/[0.07] dark:text-white dark:shadow-[0_2px_10px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.1)] dark:hover:bg-white/15"
        >
          Edit
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-3xl border border-white/60 bg-white/80 p-5 text-foreground shadow-[0_24px_60px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 dark:border-white/15 dark:bg-neutral-950/80 dark:shadow-[0_24px_70px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)] sm:max-w-xl sm:p-7">
        <DialogHeader className="space-y-1.5 text-left">
          <DialogTitle className="text-lg font-semibold tracking-[-0.02em] text-foreground dark:text-white">
            Edit appointment
          </DialogTitle>
          <DialogDescription className="text-[13px] tracking-[-0.01em] text-muted-foreground">
            Update the appointment details below.
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-2 space-y-4"
        >
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
            <div className="space-y-1.5">
              <Label className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85">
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
                    disabled={patientsPending || updateAppointment.isPending}
                  >
                    <SelectTrigger className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all focus:ring-2 focus:ring-primary/30 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                      <SelectValue placeholder="Select patient">
                        {patients.find(
                          (patient) => patient.id === field.value,
                        )?.full_name}
                      </SelectValue>
                    </SelectTrigger>

                    <SelectContent className="rounded-2xl border border-white/60 bg-white/85 shadow-[0_16px_40px_rgba(15,23,42,0.14)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/15 dark:bg-neutral-900/85 dark:shadow-[0_16px_48px_rgba(0,0,0,0.5)]">
                      {patients.map((patient) => (
                        <SelectItem
                          key={patient.id}
                          value={patient.id}
                          className="rounded-xl text-[13.5px] focus:bg-black/5 dark:focus:bg-white/10"
                        >
                          {patient.full_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85">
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
                    disabled={doctorsPending || updateAppointment.isPending}
                  >
                    <SelectTrigger className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all focus:ring-2 focus:ring-primary/30 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                      <SelectValue placeholder="Select doctor">
                        {doctors.find(
                          (doctor) => doctor.id === field.value,
                        )?.full_name}
                      </SelectValue>
                    </SelectTrigger>

                    <SelectContent className="rounded-2xl border border-white/60 bg-white/85 shadow-[0_16px_40px_rgba(15,23,42,0.14)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/15 dark:bg-neutral-900/85 dark:shadow-[0_16px_48px_rgba(0,0,0,0.5)]">
                      {doctors.map((doctor) => (
                        <SelectItem
                          key={doctor.id}
                          value={doctor.id}
                          className="rounded-xl text-[13.5px] focus:bg-black/5 dark:focus:bg-white/10"
                        >
                          {doctor.full_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85">
                Date and time
              </Label>

              <Input
                type="datetime-local"
                required
                {...register("scheduledAt", {
                  required: "Please select a date and time",
                })}
                className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85">
                Duration (minutes)
              </Label>

              <Input
                type="number"
                min={1}
                required
                {...register("durationMinutes", {
                  required: "Duration is required",
                  min: {
                    value: 1,
                    message: "Duration must be at least 1 minute",
                  },
                })}
                className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <Label className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85">
                Status
              </Label>

              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all focus:ring-2 focus:ring-primary/30 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>

                    <SelectContent className="rounded-2xl border border-white/60 bg-white/85 shadow-[0_16px_40px_rgba(15,23,42,0.14)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/15 dark:bg-neutral-900/85 dark:shadow-[0_16px_48px_rgba(0,0,0,0.5)]">
                      {statusOptions.map((option) => (
                        <SelectItem
                          key={option.value}
                          value={option.value}
                          className="rounded-xl text-[13.5px] focus:bg-black/5 dark:focus:bg-white/10"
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
              <Label className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85">
                Reason
              </Label>

              <Input
                {...register("reason")}
                className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <Label className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85">
                Notes
              </Label>

              <Textarea
                {...register("notes")}
                rows={3}
                className="rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
              />
            </div>
          </div>

          {updateAppointment.isError && (
            <div
              className="rounded-2xl border border-rose-500/20 bg-rose-500/10 px-3.5 py-2.5 text-[13px] font-medium text-rose-600 backdrop-blur-md dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-300"
              role="alert"
            >
              {updateAppointment.error.message}
            </div>
          )}

          <DialogFooter className="mt-6 flex-col-reverse gap-2 border-t border-black/5 pt-4 dark:border-white/10 sm:flex-row sm:justify-end sm:gap-2.5">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setOpen(false)}
              disabled={updateAppointment.isPending}
              className="w-full rounded-full border border-black/10 bg-white/60 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all hover:bg-white/90 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/15 sm:w-auto"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={updateAppointment.isPending}
              className="w-full rounded-full bg-primary/90 px-6 text-[13.5px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:bg-primary active:scale-[0.98] disabled:opacity-50 dark:shadow-[0_8px_24px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] sm:w-auto"
            >
              {updateAppointment.isPending ? "Saving..." : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
