import { useState, type FormEvent } from "react";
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

const initialForm = {
  patientId: "",
  doctorId: "",
  date: "",
  time: "",
  duration: "30",
  reason: "",
  notes: "",
};

export default function AddAppointmentDialog({
  clinicId,
}: {
  clinicId: string;
}) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(initialForm);

  const createAppointment = useCreateAppointment();
  const { data: patients = [], isPending: patientsPending } = usePatients(
    clinicId,
    "",
  );
  const { data: doctors = [], isPending: doctorsPending } =
    useClinicDoctors(clinicId);

  function updateField(field: keyof typeof initialForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const scheduledAt = new Date(`${form.date}T${form.time}`).toISOString();

    createAppointment.mutate(
      {
        clinicId,
        patientId: form.patientId,
        doctorId: form.doctorId,
        scheduledAt,
        durationMinutes: Number(form.duration),
        reason: form.reason,
        notes: form.notes,
      },
      {
        onSuccess: () => {
          setForm(initialForm);
          setOpen(false);
        },
      },
    );
  }

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);

    if (!nextOpen) {
      createAppointment.reset();
    }
  }

  const isLoadingOptions = patientsPending || doctorsPending;
  const noOptions = patients.length === 0 || doctors.length === 0;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger>
        <Button className="gap-2 rounded-full bg-primary/90 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:scale-[1.02] hover:bg-primary active:scale-[0.98] dark:shadow-[0_8px_24px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.2)]">
          <Plus size={16} strokeWidth={2} />
          Add appointment
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-3xl border border-white/60 bg-white/80 p-5 text-foreground shadow-[0_24px_60px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 dark:border-white/15 dark:bg-neutral-950/80 dark:shadow-[0_24px_70px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)] sm:max-w-lg sm:p-7">
        <DialogHeader className="space-y-1.5 text-left">
          <DialogTitle className="text-lg font-semibold tracking-[-0.02em] text-foreground dark:text-white">
            New appointment
          </DialogTitle>
          <DialogDescription className="text-[13px] tracking-[-0.01em] text-muted-foreground">
            Choose a patient, doctor, and appointment time.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-2 space-y-4">
          <div className="space-y-1.5">
            <Label className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85">
              Patient
            </Label>
            <Select
              value={form.patientId}
              onValueChange={(value) =>
                updateField("patientId", value as string)
              }
              disabled={patientsPending || patients.length === 0}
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
              value={form.doctorId}
              onValueChange={(value) =>
                updateField("doctorId", value as string)
              }
              disabled={doctorsPending || doctors.length === 0}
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
                    {doctor.specialty ? ` — ${doctor.specialty}` : ""}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label
                htmlFor="appointment-date"
                className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85"
              >
                Date
              </Label>
              <Input
                id="appointment-date"
                type="date"
                value={form.date}
                onChange={(event) => updateField("date", event.target.value)}
                required
                className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
              />
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="appointment-time"
                className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85"
              >
                Time
              </Label>
              <Input
                id="appointment-time"
                type="time"
                value={form.time}
                onChange={(event) => updateField("time", event.target.value)}
                required
                className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="appointment-duration"
              className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85"
            >
              Duration
            </Label>
            <Select
              value={form.duration}
              onValueChange={(value) =>
                updateField("duration", value as string)
              }
            >
              <SelectTrigger
                id="appointment-duration"
                className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all focus:ring-2 focus:ring-primary/30 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-2xl border border-white/60 bg-white/85 shadow-[0_16px_40px_rgba(15,23,42,0.14)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/15 dark:bg-neutral-900/85 dark:shadow-[0_16px_48px_rgba(0,0,0,0.5)]">
                <SelectItem
                  value="15"
                  className="rounded-xl text-[13.5px] focus:bg-black/[0.05] dark:focus:bg-white/10"
                >
                  15 minutes
                </SelectItem>
                <SelectItem
                  value="30"
                  className="rounded-xl text-[13.5px] focus:bg-black/[0.05] dark:focus:bg-white/10"
                >
                  30 minutes
                </SelectItem>
                <SelectItem
                  value="45"
                  className="rounded-xl text-[13.5px] focus:bg-black/[0.05] dark:focus:bg-white/10"
                >
                  45 minutes
                </SelectItem>
                <SelectItem
                  value="60"
                  className="rounded-xl text-[13.5px] focus:bg-black/[0.05] dark:focus:bg-white/10"
                >
                  60 minutes
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="appointment-reason"
              className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85"
            >
              Reason
            </Label>
            <Input
              id="appointment-reason"
              value={form.reason}
              onChange={(event) => updateField("reason", event.target.value)}
              placeholder="e.g. Follow-up"
              className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
            />
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="appointment-notes"
              className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85"
            >
              Notes
            </Label>
            <Textarea
              id="appointment-notes"
              value={form.notes}
              onChange={(event) => updateField("notes", event.target.value)}
              placeholder="Additional notes"
              rows={3}
              className="rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
            />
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

          <DialogFooter className="mt-6 flex-col-reverse gap-2 border-t border-black/5 pt-4 dark:border-white/10 sm:flex-row sm:justify-end sm:gap-2.5">
            <Button
              type="button"
              variant="ghost"
              onClick={() => handleOpenChange(false)}
              disabled={createAppointment.isPending}
              className="w-full rounded-full border border-black/10 bg-white/60 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all hover:bg-white/90 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/15 sm:w-auto"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={
                createAppointment.isPending ||
                isLoadingOptions ||
                noOptions ||
                !form.patientId ||
                !form.doctorId ||
                !form.date ||
                !form.time
              }
              className="w-full rounded-full bg-primary/90 px-6 text-[13.5px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:bg-primary active:scale-[0.98] disabled:opacity-50 dark:shadow-[0_8px_24px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] sm:w-auto"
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
