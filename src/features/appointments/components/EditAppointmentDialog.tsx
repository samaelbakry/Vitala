import { useEffect, useState, type FormEvent } from "react";

import { useUpdateAppointment } from "../hooks/useUpdateAppointment";
import { usePatients } from "@/features/patients/hooks/usePatients";
import { useClinicDoctors } from "@/features/patients/hooks/useClinicDoctors";
import type { Appointment, AppointmentStatus } from "../appointments.type";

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

const statusOptions: { value: AppointmentStatus; label: string }[] = [
  { value: "scheduled", label: "Scheduled" },
  { value: "confirmed", label: "Confirmed" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
  { value: "no_show", label: "No show" },
];

function toDateTimeLocal(value: string) {
  const date = new Date(value);
  const offset = date.getTimezoneOffset();

  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 16);
}

export default function EditAppointmentDialog({
  appointment,
  clinicId,
}: {
  appointment: Appointment;
  clinicId: string;
}) {
  const [open, setOpen] = useState(false);
  const [patientId, setPatientId] = useState(appointment.patient_id);
  const [doctorId, setDoctorId] = useState(appointment.doctor_id);
  const [scheduledAt, setScheduledAt] = useState(
    toDateTimeLocal(appointment.scheduled_at),
  );
  const [durationMinutes, setDurationMinutes] = useState(
    String(appointment.duration_minutes),
  );
  const [status, setStatus] = useState<AppointmentStatus>(appointment.status);
  const [reason, setReason] = useState(appointment.reason ?? "");
  const [notes, setNotes] = useState(appointment.notes ?? "");

  const { data: patients = [], isPending: patientsPending } = usePatients(
    clinicId,
    "",
  );
  const { data: doctors = [], isPending: doctorsPending } =
    useClinicDoctors(clinicId);

  const updateAppointment = useUpdateAppointment();

  useEffect(() => {
    if (!open) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPatientId(appointment.patient_id);
    setDoctorId(appointment.doctor_id);
    setScheduledAt(toDateTimeLocal(appointment.scheduled_at));
    setDurationMinutes(String(appointment.duration_minutes));
    setStatus(appointment.status);
    setReason(appointment.reason ?? "");
    setNotes(appointment.notes ?? "");
  }, [open, appointment]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    updateAppointment.mutate(
      {
        clinicId,
        appointmentId: appointment.id,
        values: {
          patientId,
          doctorId,
          scheduledAt: new Date(scheduledAt).toISOString(),
          durationMinutes: Number(durationMinutes),
          status,
          reason,
          notes,
        },
      },
      {
        onSuccess: () => setOpen(false),
      },
    );
  }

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

        <form onSubmit={handleSubmit} className="mt-2 space-y-4">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
            <div className="space-y-1.5">
              <Label className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85">
                Patient
              </Label>
              <Select
                value={
                  patients.find((p) => p.id === patientId)?.full_name ?? ""
                }
                onValueChange={(value) => setPatientId(value as string)}
                disabled={patientsPending || updateAppointment.isPending}
              >
                <SelectTrigger className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all focus:ring-2 focus:ring-primary/30 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                  <SelectValue placeholder="Select patient" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border border-white/60 bg-white/85 shadow-[0_16px_40px_rgba(15,23,42,0.14)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/15 dark:bg-neutral-900/85 dark:shadow-[0_16px_48px_rgba(0,0,0,0.5)]">
                  {patients.map((patient) => (
                    <SelectItem
                      key={patient.id}
                      value={patient.id}
                      className="rounded-xl text-[13.5px] focus:bg-black/[0.05] dark:focus:bg-white/10"
                    >
                      {patient.full_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85">
                Doctor
              </Label>
              <Select
                value={doctors.find((d) => d.id === doctorId)?.full_name ?? ""}
                onValueChange={(value) => setDoctorId(value as string)}
                disabled={doctorsPending || updateAppointment.isPending}
              >
                <SelectTrigger className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all focus:ring-2 focus:ring-primary/30 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                  <SelectValue placeholder="Select doctor" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border border-white/60 bg-white/85 shadow-[0_16px_40px_rgba(15,23,42,0.14)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/15 dark:bg-neutral-900/85 dark:shadow-[0_16px_48px_rgba(0,0,0,0.5)]">
                  {doctors.map((doctor) => (
                    <SelectItem
                      key={doctor.id}
                      value={doctor.id}
                      className="rounded-xl text-[13.5px] focus:bg-black/[0.05] dark:focus:bg-white/10"
                    >
                      {doctor.full_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85">
                Date and time
              </Label>
              <Input
                type="datetime-local"
                value={scheduledAt}
                onChange={(event) => setScheduledAt(event.target.value)}
                required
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
                value={durationMinutes}
                onChange={(event) => setDurationMinutes(event.target.value)}
                required
                className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <Label className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85">
                Status
              </Label>
              <Select
                value={status}
                onValueChange={(value) => setStatus(value as AppointmentStatus)}
              >
                <SelectTrigger className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all focus:ring-2 focus:ring-primary/30 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border border-white/60 bg-white/85 shadow-[0_16px_40px_rgba(15,23,42,0.14)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/15 dark:bg-neutral-900/85 dark:shadow-[0_16px_48px_rgba(0,0,0,0.5)]">
                  {statusOptions.map((option) => (
                    <SelectItem
                      key={option.value}
                      value={option.value}
                      className="rounded-xl text-[13.5px] focus:bg-black/[0.05] dark:focus:bg-white/10"
                    >
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <Label className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85">
                Reason
              </Label>
              <Input
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <Label className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85">
                Notes
              </Label>
              <Textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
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
