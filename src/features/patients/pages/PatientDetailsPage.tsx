import {
  ArrowLeft,
  CalendarDays,
  FileText,
  Mail,
  Phone,
  Stethoscope,
  UserRound,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";
import { displayValue, formatDate } from "@/lib/utils";

import DeletePatientButton from "../components/DeletePatientButton";
import EditPatientDialog from "../components/EditPatientDialog";
import InfoItem from "../components/InfoItem";
import QuickInfo from "../components/QuickInfo";
import { usePatient } from "../hooks/usePatient";
import { useClinicDoctors } from "../hooks/useClinicDoctors";
import { calculateAge } from "../helper";

export default function PatientDetailsPage() {
  const { patientId } = useParams();
  const {
    activeClinicId,
    isPending: isClinicPending,
    role,
  } = useActiveClinic();

  const {
    data: patient,
    isPending: isPatientPending,
    isError,
    error,
  } = usePatient(activeClinicId, patientId ?? "");

  const { data: doctors = [], isLoading: isLoadingDoctors } = useClinicDoctors(
    patient?.clinic_id ?? "",
  );

  if (isClinicPending || isPatientPending) {
    return (
      <main className="mx-auto max-w-5xl space-y-6 pb-8">
        <div className="h-9 w-36 animate-pulse rounded-full bg-black/4 dark:bg-white/6" />
        <div className="h-52 animate-pulse rounded-3xl bg-black/4 dark:bg-white/6" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="h-64 animate-pulse rounded-3xl bg-black/4 dark:bg-white/6" />
          <div className="h-64 animate-pulse rounded-3xl bg-black/4 dark:bg-white/6" />
        </div>
      </main>
    );
  }

  if (isError) {
    return (
      <main className="mx-auto max-w-5xl rounded-3xl border border-rose-500/20 bg-rose-500/10 p-8 text-center shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-2xl backdrop-saturate-150 dark:border-rose-400/20 dark:bg-rose-500/15 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35)]">
        <p className="text-base font-semibold tracking-[-0.01em] text-foreground dark:text-white">
          Couldn’t load patient details
        </p>
        <p className="mt-1.5 text-[13.5px] text-muted-foreground">
          {error instanceof Error ? error.message : "Please try again."}
        </p>
        <Button
          variant="ghost"
          className="mt-5 rounded-full border border-black/10 bg-white/75 px-5 text-[13px] font-medium tracking-[-0.01em] text-foreground shadow-[0_4px_12px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md transition-all hover:scale-[1.02] hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
        >
          <Link to="/patients">Back to patients</Link>
        </Button>
      </main>
    );
  }

  if (!patient) {
    return (
      <main className="mx-auto max-w-5xl rounded-3xl border border-white/70 bg-white/70 p-8 text-center shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/4 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]">
        <p className="text-base font-semibold tracking-[-0.01em] text-foreground dark:text-white">
          Patient not found
        </p>
        <p className="mt-1.5 text-[13.5px] text-muted-foreground">
          This patient may have been removed or may not belong to this clinic.
        </p>
        <Button
          variant="ghost"
          className="mt-5 rounded-full border border-black/10 bg-white/75 px-5 text-[13px] font-medium tracking-[-0.01em] text-foreground shadow-[0_4px_12px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md transition-all hover:scale-[1.02] hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
        >
          <Link to="/patients">Back to patients</Link>
        </Button>
      </main>
    );
  }

  const initials = patient.full_name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  const assignedDoctor = doctors.find((doc) => doc.id === patient.doctor_id);

  return (
    <main className="mx-auto max-w-5xl space-y-6 pb-8">
      <Button
        variant="ghost"
        className="h-9 w-fit rounded-full border border-black/5 bg-white/70 px-4 text-[13px] font-medium tracking-[-0.01em] text-muted-foreground shadow-[0_2px_8px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md transition-all duration-200 hover:scale-[1.02] hover:bg-white hover:text-foreground dark:border-white/10 dark:bg-white/6 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/12 dark:hover:text-white"
      >
        <Link to="/patients" className="inline-flex items-center gap-2">
          <ArrowLeft size={15} strokeWidth={1.8} />
          Back to patients
        </Link>
      </Button>

      <section className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_12px_36px_rgba(15,23,42,0.05),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/4 dark:shadow-[0_16px_44px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.08)]">
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-brand-300/15 blur-3xl dark:bg-brand-300/10" />

        <div className="relative flex flex-col justify-between gap-5 p-5 sm:flex-row sm:items-center sm:p-7">
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl border border-white/80 bg-brand-100/85 text-xl font-semibold text-brand-800 shadow-[0_6px_18px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md dark:border-white/15 dark:bg-brand-500/20 dark:text-brand-200 dark:shadow-[0_6px_20px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.12)]">
              {initials || <UserRound size={26} strokeWidth={1.7} />}
            </div>

            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-black/5 bg-white/70 px-2.5 py-0.5 text-[11px] font-semibold tracking-tight text-brand-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/10 dark:bg-white/6 dark:text-brand-300 dark:shadow-none">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-700 dark:bg-brand-300" />
                Patient profile
              </div>

              <h1 className="mt-2 wrap-break-word text-2xl font-semibold tracking-[-0.03em] text-foreground dark:text-white sm:text-3xl">
                {patient.full_name}
              </h1>

              <div className="mt-2 inline-flex items-center gap-1.5 text-[13px] tracking-[-0.01em] text-muted-foreground">
                <Stethoscope
                  size={14}
                  strokeWidth={1.8}
                  className="shrink-0 text-brand-700 dark:text-brand-300"
                />
                <span>
                  Assigned Doctor:{" "}
                  <span className="font-medium text-foreground/90 dark:text-white/90">
                    {assignedDoctor?.full_name || "Not assigned"}
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <EditPatientDialog
              key={patient.id}
              patient={patient}
              doctors={doctors}
              isLoadingDoctors={isLoadingDoctors}
            />
            {role === "admin" && <DeletePatientButton patient={patient} />}
          </div>
        </div>

        <div className="relative grid grid-cols-1 gap-4 border-t border-black/5 bg-black/1.5 px-5 py-4 dark:border-white/10 dark:bg-white/2 sm:grid-cols-4 sm:px-7">
          <QuickInfo
            icon={<Phone size={15} strokeWidth={1.8} />}
            label="Phone"
            value={displayValue(patient.phone)}
          />
          <QuickInfo
            icon={<Mail size={15} strokeWidth={1.8} />}
            label="Email"
            value={displayValue(patient.email)}
          />
          <QuickInfo
            icon={<CalendarDays size={15} strokeWidth={1.8} />}
            label="Date of birth"
            value={formatDate(patient.date_of_birth)}
          />
          <QuickInfo
            icon={<CalendarDays size={15} strokeWidth={1.8} />}
            label="Age"
            value={
              patient.date_of_birth
                ? `${calculateAge(patient.date_of_birth)} Years old`
                : "Not available"
            }
          />
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Card className="overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/4 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]">
          <CardHeader className="border-b border-black/5 px-5 py-4 dark:border-white/10 sm:px-6">
            <div className="flex items-center gap-3.5">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-brand-300/30 bg-brand-100/80 text-brand-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-brand-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                <UserRound size={18} strokeWidth={1.75} />
              </div>
              <div>
                <CardTitle className="text-[15px] font-semibold tracking-[-0.015em] text-foreground dark:text-white">
                  Personal information
                </CardTitle>
                <p className="mt-0.5 text-[13px] tracking-[-0.01em] text-muted-foreground">
                  Basic information saved for this patient
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="grid grid-cols-1 gap-x-8 gap-y-5 p-5 sm:grid-cols-2 sm:p-6">
            <InfoItem label="Full name" value={patient.full_name} />
            <InfoItem
              label="Gender"
              value={
                patient.gender
                  ? patient.gender.charAt(0).toUpperCase() +
                    patient.gender.slice(1)
                  : "Not provided"
              }
            />
            <InfoItem
              label="Phone number"
              value={displayValue(patient.phone)}
            />
            <InfoItem
              label="Email address"
              value={displayValue(patient.email)}
            />
            <InfoItem
              label="Date of birth"
              value={formatDate(patient.date_of_birth)}
            />
            <InfoItem
              label="Added to clinic"
              value={formatDate(patient.created_at)}
            />
          </CardContent>
        </Card>

        <Card className="overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/4 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]">
          <CardHeader className="border-b border-black/5 px-5 py-4 dark:border-white/10 sm:px-6">
            <div className="flex items-center gap-3.5">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-brand-300/30 bg-brand-100/80 text-brand-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-brand-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                <FileText size={18} strokeWidth={1.75} />
              </div>
              <div>
                <CardTitle className="text-[15px] font-semibold tracking-[-0.015em] text-foreground dark:text-white">
                  Patient notes
                </CardTitle>
                <p className="mt-0.5 text-[13px] tracking-[-0.01em] text-muted-foreground">
                  Additional information
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-5 sm:p-6">
            {patient.notes?.trim() ? (
              <div className="rounded-2xl border border-black/4 bg-white/60 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/6 dark:bg-white/3 dark:shadow-none">
                <p className="whitespace-pre-wrap wrap-break-word text-[13.5px] leading-7 tracking-[-0.01em] text-foreground/95 dark:text-white/90">
                  {patient.notes}
                </p>
              </div>
            ) : (
              <div className="flex min-h-32 items-center justify-center rounded-2xl border border-dashed border-black/10 bg-black/1.5 p-5 text-center dark:border-white/10 dark:bg-white/2">
                <p className="text-[13px] text-muted-foreground">
                  No notes have been added for this patient.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
