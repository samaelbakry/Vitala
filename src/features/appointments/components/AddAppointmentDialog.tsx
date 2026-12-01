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
  const { data: patients = [], isPending: patientsPending } =
    usePatients(clinicId, "");
  const { data: doctors = [], isPending: doctorsPending } =
    useClinicDoctors(clinicId);

  function updateField(field: keyof typeof initialForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const scheduledAt = new Date(
      `${form.date}T${form.time}`,
    ).toISOString();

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
      <DialogTrigger >
        <Button className="gap-2 rounded-xl">
          <Plus size={16} />
          Add appointment
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>New appointment</DialogTitle>
          <DialogDescription>
            Choose a patient, doctor, and appointment time.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>Patient</Label>
            <Select
              value={form.patientId}
              onValueChange={(value) => updateField("patientId", value as string)}
              disabled={patientsPending || patients.length === 0}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select patient" />
              </SelectTrigger>
              <SelectContent>
                {patients.map((patient) => (
                  <SelectItem key={patient.id} value={patient.id}>
                    {patient.full_name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Doctor</Label>
            <Select
              value={form.doctorId}
              onValueChange={(value) => updateField("doctorId", value as string)}
              disabled={doctorsPending || doctors.length === 0}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select doctor" />
              </SelectTrigger>
              <SelectContent>
                {doctors.map((doctor) => (
                  <SelectItem key={doctor.id} value={doctor.id}>
                    {doctor.full_name}
                    {doctor.specialty ? ` — ${doctor.specialty}` : ""}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="appointment-date">Date</Label>
              <Input
                id="appointment-date"
                type="date"
                value={form.date}
                onChange={(event) => updateField("date", event.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="appointment-time">Time</Label>
              <Input
                id="appointment-time"
                type="time"
                value={form.time}
                onChange={(event) => updateField("time", event.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="appointment-duration">Duration</Label>
            <Select
              value={form.duration}
              onValueChange={(value) => updateField("duration", value as string)}
            >
              <SelectTrigger id="appointment-duration">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="15">15 minutes</SelectItem>
                <SelectItem value="30">30 minutes</SelectItem>
                <SelectItem value="45">45 minutes</SelectItem>
                <SelectItem value="60">60 minutes</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="appointment-reason">Reason</Label>
            <Input
              id="appointment-reason"
              value={form.reason}
              onChange={(event) => updateField("reason", event.target.value)}
              placeholder="e.g. Follow-up"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="appointment-notes">Notes</Label>
            <Textarea
              id="appointment-notes"
              value={form.notes}
              onChange={(event) => updateField("notes", event.target.value)}
              placeholder="Additional notes"
              rows={3}
            />
          </div>

          {noOptions && !isLoadingOptions && (
            <p className="text-sm text-destructive" role="alert">
              Add an active patient and doctor to this clinic before scheduling.
            </p>
          )}

          {createAppointment.isError && (
            <p className="text-sm text-destructive" role="alert">
              {createAppointment.error.message}
            </p>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
              disabled={createAppointment.isPending}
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
            >
              {createAppointment.isPending ? "Creating..." : "Create appointment"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}