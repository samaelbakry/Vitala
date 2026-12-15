import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Plus } from "lucide-react";

import { useCreatePatient } from "../hooks/useCreatePatient";
import { useClinicDoctors } from "../hooks/useClinicDoctors";
import type { PatientFormValues, PatientGender } from "../patients.type";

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

const defaultValues: PatientFormValues = {
  doctorId: "",
  fullName: "",
  phone: "",
  email: "",
  dateOfBirth: "",
  gender: "",
  notes: "",
};

const genderOptions: { value: PatientGender; label: string }[] = [
  { value: "female", label: "Female" },
  { value: "male", label: "Male" },
];

const fieldClassName =
  "h-10 w-full rounded-xl border-black/10 bg-white/65 px-3 text-[13.5px] tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 hover:bg-white/80 focus-visible:border-primary/40 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-primary/15 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:bg-white/[0.08] dark:focus-visible:border-sky-400/40 dark:focus-visible:bg-white/[0.1] dark:focus-visible:ring-sky-400/15";

const selectContentClassName =
  "rounded-2xl border border-white/70 bg-white/90 p-1 text-foreground shadow-[0_18px_44px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/15 dark:bg-neutral-900/90 dark:text-white dark:shadow-[0_18px_52px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.1)]";

const selectItemClassName =
  "rounded-xl py-2 text-[13.5px] tracking-[-0.01em] transition-colors focus:bg-black/[0.05] dark:focus:bg-white/10";

const labelClassName =
  "block text-[12.5px] font-medium tracking-[-0.01em] text-foreground/90 dark:text-white/90";

export default function AddPatientDialog({ clinicId }: { clinicId: string }) {
  const [open, setOpen] = useState(false);
  const createPatient = useCreatePatient();

  const {
    data: doctors = [],
    isPending: isDoctorsPending,
    isError: isDoctorsError,
    error: doctorsError,
  } = useClinicDoctors(clinicId);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PatientFormValues>({
    defaultValues,
    mode: "onSubmit",
  });

  function onSubmit(values: PatientFormValues) {
    createPatient.mutate(
      {
        clinicId,
        doctorId: values.doctorId,
        fullName: values.fullName,
        phone: values.phone,
        email: values.email,
        dateOfBirth: values.dateOfBirth,
        gender: values.gender || null,
        notes: values.notes,
      },
      {
        onSuccess: () => {
          reset(defaultValues);
          setOpen(false);
        },
      },
    );
  }

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);

    if (!nextOpen) {
      createPatient.reset();
      reset(defaultValues);
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger>
        <Button
          type="button"
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-primary/90 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md backdrop-saturate-150 transition-all duration-200 hover:scale-[1.02] hover:bg-primary active:scale-[0.98] dark:shadow-[0_8px_24px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.2)] sm:w-auto"
        >
          <Plus size={16} strokeWidth={2} />
          <span>Add patient</span>
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-3xl border border-white/70 bg-white/80 p-5 text-foreground shadow-[0_24px_60px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 dark:border-white/15 dark:bg-neutral-950/80 dark:shadow-[0_24px_70px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)] sm:max-w-xl sm:p-7">
        <DialogHeader className="space-y-1.5 border-b border-black/5 pb-4 text-left dark:border-white/10">
          <DialogTitle className="text-lg font-semibold tracking-[-0.02em] text-foreground dark:text-white">
            Add new patient
          </DialogTitle>
          <DialogDescription className="text-[13px] tracking-[-0.01em] text-muted-foreground">
            Enter the patient’s details. Full name and assigned doctor are
            required.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="patient-full-name" className={labelClassName}>
                Full name
              </Label>
              <Input
                id="patient-full-name"
                {...register("fullName", {
                  required: "Full name is required",
                  minLength: {
                    value: 2,
                    message: "Name must be at least 2 characters",
                  },
                })}
                placeholder="Enter full name"
                autoFocus
                className={fieldClassName}
              />
              {errors.fullName && (
                <p
                  className="text-[12px] font-medium text-rose-600 dark:text-rose-400"
                  role="alert"
                >
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="patient-phone" className={labelClassName}>
                Phone
              </Label>
              <Input
                id="patient-phone"
                type="tel"
                {...register("phone")}
                placeholder="Phone number"
                className={fieldClassName}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="patient-email" className={labelClassName}>
                Email
              </Label>
              <Input
                id="patient-email"
                type="email"
                {...register("email")}
                placeholder="name@example.com"
                className={fieldClassName}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="patient-date-of-birth" className={labelClassName}>
                Date of birth
              </Label>
              <Input
                id="patient-date-of-birth"
                type="date"
                {...register("dateOfBirth")}
                className={fieldClassName}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="patient-gender" className={labelClassName}>
                Gender
              </Label>
              <Controller
                name="gender"
                control={control}
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={createPatient.isPending}
                  >
                    <SelectTrigger
                      id="patient-gender"
                      className={fieldClassName}
                    >
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent className={selectContentClassName}>
                      {genderOptions.map((option) => (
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
              <Label htmlFor="edit-patient-doctor" className={labelClassName}>
                Assigned doctor
              </Label>
              <Controller
                name="doctorId"
                control={control}
                rules={{ required: "Please select a doctor" }}
                render={({ field }) => (
                  <Select
                    value={
                      doctors.find((doctor) => doctor.id === field.value)
                        ?.full_name ?? ""
                    }
                    onValueChange={(doctorName) => {
                      const selectedDoctor = doctors.find(
                        (doctor) => doctor.full_name === doctorName,
                      );

                      field.onChange(selectedDoctor?.id ?? "");
                    }}
                    disabled={createPatient.isPending}
                  >
                    <SelectTrigger
                      id="edit-patient-doctor"
                      className={fieldClassName}
                    >
                      <SelectValue
                        placeholder={
                          isDoctorsPending
                            ? "Loading doctors..."
                            : "Select doctor"
                        }
                      />
                    </SelectTrigger>

                    <SelectContent className={selectContentClassName}>
                      {doctors.map((doctor) => (
                        <SelectItem key={doctor.id} value={doctor.full_name}>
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
              <Label htmlFor="patient-notes" className={labelClassName}>
                Notes
              </Label>
              <Textarea
                id="patient-notes"
                {...register("notes")}
                placeholder="Additional patient information"
                rows={3}
                className="min-h-24 w-full resize-y rounded-xl border-black/10 bg-white/65 px-3 py-2.5 text-[13.5px] tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 hover:bg-white/80 focus-visible:border-primary/40 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-primary/15 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:bg-white/[0.08] dark:focus-visible:border-sky-400/40 dark:focus-visible:bg-white/[0.1] dark:focus-visible:ring-sky-400/15"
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

          <DialogFooter className="mt-6 flex-col-reverse gap-2 border-t border-black/5 pt-4 dark:border-white/10 sm:flex-row sm:items-center sm:justify-end sm:gap-2.5">
            <Button
              type="button"
              variant="ghost"
              onClick={() => handleOpenChange(false)}
              disabled={createPatient.isPending}
              className="h-10 w-full rounded-full border border-black/10 bg-white/60 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all hover:bg-white/90 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/15 sm:w-auto"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={
                createPatient.isPending ||
                isDoctorsPending ||
                doctors.length === 0
              }
              className="h-10 w-full rounded-full bg-primary/90 px-6 text-[13.5px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:bg-primary active:scale-[0.98] disabled:opacity-50 dark:shadow-[0_8px_24px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] sm:w-auto"
            >
              {createPatient.isPending ? "Adding..." : "Add patient"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
