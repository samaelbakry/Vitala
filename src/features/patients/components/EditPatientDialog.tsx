import { useState, type FormEvent } from "react";

import { useUpdatePatient } from "../hooks/useUpdatePatient";
import type { ClinicDoctor, Patient, PatientGender } from "../patients.type";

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

export default function EditPatientDialog({
  patient,
  doctors,
  isLoadingDoctors,
}: {
  patient: Patient;
  doctors: ClinicDoctor[];
  isLoadingDoctors: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [fullName, setFullName] = useState(patient.full_name);
  const [phone, setPhone] = useState(patient.phone ?? "");
  const [email, setEmail] = useState(patient.email ?? "");
  const [doctorId, setDoctorId] = useState(patient.doctor_id ?? "");
  const [dateOfBirth, setDateOfBirth] = useState(patient.date_of_birth ?? "");
  const [gender, setGender] = useState<PatientGender | "">(
    patient.gender ?? "",
  );
  const [notes, setNotes] = useState(patient.notes ?? "");

  const updatePatient = useUpdatePatient();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    updatePatient.mutate(
      {
        clinicId: patient.clinic_id,
        patientId: patient.id,
        values: {
          fullName,
          phone,
          email,
          dateOfBirth,
          gender: gender || null,
          doctorId,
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
      <DialogTrigger >
        <Button
          type="button"
          variant="ghost"
          className="h-9 rounded-full border border-black/10 bg-white/75 px-4 text-[13px] font-medium tracking-[-0.01em] text-foreground shadow-[0_2px_8px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md transition-all duration-200 hover:scale-[1.02] hover:bg-white active:scale-[0.98] dark:border-white/15 dark:bg-white/8 dark:text-white dark:shadow-[0_2px_10px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.1)] dark:hover:bg-white/15"
        >
          Edit patient
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-3xl border border-white/60 bg-white/80 p-5 text-foreground shadow-[0_24px_60px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 dark:border-white/15 dark:bg-neutral-950/80 dark:shadow-[0_24px_70px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)] sm:max-w-lg sm:p-7">
        <DialogHeader className="space-y-1.5 text-left">
          <DialogTitle className="text-lg font-semibold tracking-[-0.02em] text-foreground dark:text-white">
            Edit patient details
          </DialogTitle>
          <DialogDescription className="text-[13px] tracking-[-0.01em] text-muted-foreground">
            Update the patient’s information below.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-2 space-y-4">
          <div className="space-y-1.5">
            <Label
              htmlFor="edit-patient-name"
              className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85"
            >
              Full name
            </Label>
            <Input
              id="edit-patient-name"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              required
              className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-white/10 dark:bg-white/6 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
            />
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label
                htmlFor="edit-patient-phone"
                className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85"
              >
                Phone
              </Label>
              <Input
                id="edit-patient-phone"
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-white/10 dark:bg-white/6 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
              />
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="edit-patient-email"
                className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85"
              >
                Email
              </Label>
              <Input
                id="edit-patient-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-white/10 dark:bg-white/6 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-1.5">
              <Label
                htmlFor="edit-patient-birth"
                className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85"
              >
                Date of birth
              </Label>
              <Input
                id="edit-patient-birth"
                type="date"
                value={dateOfBirth}
                onChange={(event) => setDateOfBirth(event.target.value)}
                className="h-10 w-full rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-white/10 dark:bg-white/6 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
              />
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="edit-patient-gender"
                className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85"
              >
                Gender
              </Label>
              <Select
                value={gender}
                onValueChange={(value) => setGender(value as PatientGender)}
              >
                <SelectTrigger
                  id="edit-patient-gender"
                  className="h-10 w-full rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all focus:ring-2 focus:ring-primary/30 dark:border-white/10 dark:bg-white/6 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                >
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border border-white/60 bg-white/85 shadow-[0_16px_40px_rgba(15,23,42,0.14)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/15 dark:bg-neutral-900/85 dark:shadow-[0_16px_48px_rgba(0,0,0,0.5)]">
                  <SelectItem
                    value="female"
                    className="rounded-xl text-[13.5px] focus:bg-black/5 dark:focus:bg-white/10"
                  >
                    Female
                  </SelectItem>
                  <SelectItem
                    value="male"
                    className="rounded-xl text-[13.5px] focus:bg-black/5 dark:focus:bg-white/10"
                  >
                    Male
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5 sm:col-span-2 lg:col-span-1">
              <Label
                htmlFor="edit-patient-doctor"
                className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85"
              >
                Assigned doctor
              </Label>
              <Select
                value={
                  doctors.find((doc) => doc.id === patient.doctor_id)
                    ?.full_name || doctorId
                }
                onValueChange={(value) => setDoctorId(value as string)}
                disabled={isLoadingDoctors || updatePatient.isPending}
              >
                <SelectTrigger
                  id="edit-patient-doctor"
                  className="h-10 w-full rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all focus:ring-2 focus:ring-primary/30 dark:border-white/10 dark:bg-white/6 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                >
                  <SelectValue
                    placeholder={
                      isLoadingDoctors ? "Loading doctors..." : "Select doctor"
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
            </div>
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="edit-patient-notes"
              className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85"
            >
              Notes
            </Label>
            <Textarea
              id="edit-patient-notes"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              rows={3}
              className="rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-white/10 dark:bg-white/6 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
            />
          </div>

          {updatePatient.isError && (
            <div
              className="rounded-2xl border border-rose-500/20 bg-rose-500/10 px-3.5 py-2.5 text-[13px] font-medium text-rose-600 backdrop-blur-md dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-300"
              role="alert"
            >
              {updatePatient.error.message}
            </div>
          )}

          <DialogFooter className="mt-6 flex-col-reverse gap-2 border-t border-black/5 pt-4 dark:border-white/10 sm:flex-row sm:justify-end sm:gap-2.5">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setOpen(false)}
              disabled={updatePatient.isPending}
              className="w-full rounded-full border border-black/10 bg-white/60 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all hover:bg-white/90 dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/15 sm:w-auto"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={updatePatient.isPending}
              className="w-full rounded-full bg-primary/90 px-6 text-[13.5px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:bg-primary active:scale-[0.98] disabled:opacity-50 dark:shadow-[0_8px_24px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] sm:w-auto"
            >
              {updatePatient.isPending ? "Saving..." : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}