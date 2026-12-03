import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";

import { useCreatePatient } from "../hooks/useCreatePatient";
import { useClinicDoctors } from "../hooks/useClinicDoctors";
import type { PatientGender } from "../patients.type";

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

const genderOptions: { value: PatientGender; label: string }[] = [
  { value: "female", label: "Female" },
  { value: "male", label: "Male" },
];

const initialForm = {
  doctorId: "",
  fullName: "",
  phone: "",
  email: "",
  dateOfBirth: "",
  gender: "" as PatientGender | "",
  notes: "",
};

export default function AddPatientDialog({ clinicId }: { clinicId: string }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const createPatient = useCreatePatient();
  const {
    data: doctors = [],
    isPending: isDoctorsPending,
    isError: isDoctorsError,
    error: doctorsError,
  } = useClinicDoctors(clinicId);

  function updateField(field: keyof typeof initialForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    createPatient.mutate(
      {
        clinicId,
        doctorId: form.doctorId,
        fullName: form.fullName,
        phone: form.phone,
        email: form.email,
        dateOfBirth: form.dateOfBirth,
        gender: form.gender || null,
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
      createPatient.reset();
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger>
        <Button
          type="button"
          className="gap-2 rounded-full bg-primary/90 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:scale-[1.02] hover:bg-primary active:scale-[0.98] dark:shadow-[0_8px_24px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.2)]"
        >
          <Plus size={16} strokeWidth={2} />
          Add patient
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-3xl border border-white/60 bg-white/80 p-5 text-foreground shadow-[0_24px_60px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 dark:border-white/15 dark:bg-neutral-950/80 dark:shadow-[0_24px_70px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)] sm:max-w-xl sm:p-7">
        <DialogHeader className="space-y-1.5 text-left">
          <DialogTitle className="text-lg font-semibold tracking-[-0.02em] text-foreground dark:text-white">
            Add new patient
          </DialogTitle>
          <DialogDescription className="text-[13px] tracking-[-0.01em] text-muted-foreground">
            Enter the patient’s details. Only the full name is required.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-2 space-y-4">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
            <div className="space-y-1.5 sm:col-span-2">
              <Label
                htmlFor="patient-full-name"
                className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85"
              >
                Full name
              </Label>
              <Input
                id="patient-full-name"
                value={form.fullName}
                onChange={(event) =>
                  updateField("fullName", event.target.value)
                }
                placeholder="Enter full name"
                required
                autoFocus
                className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-white/10 dark:bg-white/6 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
              />
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="patient-phone"
                className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85"
              >
                Phone
              </Label>
              <Input
                id="patient-phone"
                type="tel"
                value={form.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                placeholder="Phone number"
                className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-white/10 dark:bg-white/6 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
              />
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="patient-email"
                className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85"
              >
                Email
              </Label>
              <Input
                id="patient-email"
                type="email"
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                placeholder="name@example.com"
                className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-white/10 dark:bg-white/6 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
              />
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="patient-date-of-birth"
                className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85"
              >
                Date of birth
              </Label>
              <Input
                id="patient-date-of-birth"
                type="date"
                value={form.dateOfBirth}
                onChange={(event) =>
                  updateField("dateOfBirth", event.target.value)
                }
                className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-white/10 dark:bg-white/6 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
              />
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="patient-gender"
                className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85"
              >
                Gender
              </Label>
              <Select
                value={
                  genderOptions.find((g) => g.value === form.gender)?.label ??
                  ""
                }
                onValueChange={(value) =>
                  updateField("gender", value as PatientGender)
                }
                disabled={createPatient.isPending}
              >
                <SelectTrigger
                  id="patient-gender"
                  className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all focus:ring-2 focus:ring-primary/30 dark:border-white/10 dark:bg-white/6 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                >
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border border-white/60 bg-white/85 shadow-[0_16px_40px_rgba(15,23,42,0.14)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/15 dark:bg-neutral-900/85 dark:shadow-[0_16px_48px_rgba(0,0,0,0.5)]">
                  {genderOptions.map((option) => (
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
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <Label
                htmlFor="patient-doctor"
                className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85"
              >
                Assigned doctor
              </Label>
              <Select
                value={
                  doctors.find((d) => d.id === form.doctorId)?.full_name ?? ""
                }
                onValueChange={(value) =>
                  updateField("doctorId", value as string)
                }
                disabled={
                  isDoctorsPending ||
                  doctors.length === 0 ||
                  createPatient.isPending
                }
              >
                <SelectTrigger
                  id="patient-doctor"
                  className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all focus:ring-2 focus:ring-primary/30 dark:border-white/10 dark:bg-white/6 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                >
                  <SelectValue
                    placeholder={
                      isDoctorsPending
                        ? "Loading doctors..."
                        : "Select a doctor"
                    }
                  />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border border-white/60 bg-white/85 shadow-[0_16px_40px_rgba(15,23,42,0.14)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/15 dark:bg-neutral-900/85 dark:shadow-[0_16px_48px_rgba(0,0,0,0.5)]">
                  {doctors.map((doctor) => (
                    <SelectItem
                      key={doctor.id}
                      value={doctor.id}
                      className="rounded-xl text-[13.5px] focus:bg-black/5 dark:focus:bg-white/10"
                    >
                      {doctor.full_name}
                      {doctor.specialty ? ` — ${doctor.specialty}` : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {isDoctorsError && (
                <p
                  className="text-[12.5px] font-medium text-rose-600 dark:text-rose-300"
                  role="alert"
                >
                  {doctorsError.message}
                </p>
              )}

              {!isDoctorsPending && !isDoctorsError && doctors.length === 0 && (
                <p className="text-[12.5px] text-muted-foreground">
                  No active doctors are available in this clinic.
                </p>
              )}
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <Label
                htmlFor="patient-notes"
                className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85"
              >
                Notes
              </Label>
              <Textarea
                id="patient-notes"
                value={form.notes}
                onChange={(event) => updateField("notes", event.target.value)}
                placeholder="Additional patient information"
                rows={3}
                className="rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-white/10 dark:bg-white/6 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
              />
            </div>
          </div>

          {createPatient.isError && (
            <div
              className="rounded-2xl border border-rose-500/20 bg-rose-500/10 px-3.5 py-2.5 text-[13px] font-medium text-rose-600 backdrop-blur-md dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-300"
              role="alert"
            >
              {createPatient.error.message}
            </div>
          )}

          <DialogFooter className="mt-6 flex-col-reverse gap-2 border-t border-black/5 pt-4 dark:border-white/10 sm:flex-row sm:justify-end sm:gap-2.5">
            <Button
              type="button"
              variant="ghost"
              onClick={() => handleOpenChange(false)}
              disabled={createPatient.isPending}
              className="w-full rounded-full border border-black/10 bg-white/60 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all hover:bg-white/90 dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/15 sm:w-auto"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={
                createPatient.isPending ||
                isDoctorsPending ||
                doctors.length === 0 ||
                !form.doctorId
              }
              className="w-full rounded-full bg-primary/90 px-6 text-[13.5px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:bg-primary active:scale-[0.98] disabled:opacity-50 dark:shadow-[0_8px_24px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] sm:w-auto"
            >
              {createPatient.isPending ? "Adding..." : "Add patient"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}