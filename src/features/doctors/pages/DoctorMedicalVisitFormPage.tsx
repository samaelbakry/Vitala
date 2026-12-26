import { ArrowLeft, Loader2, Stethoscope } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

import { useAppointments } from "@/features/appointments/hooks/useAppointments";
import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";
import { usePatients } from "@/features/patients/hooks/usePatients";

import {
  useMedicalVisitAuditLogs,
  useMedicalVisitByAppointment,
  useStartMedicalVisit,
} from "@/features/medical-visits/hooks/useMedicalVisits";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ClinicalExamination from "@/features/medical-visits/components/ClinicalExamination";
import MedicalVisitStatus from "@/features/medical-visits/components/MedicalVisitStatus";
import PrescriptionForm from "@/features/prescriptions/components/PrescriptionForm";
import ClinicalExaminationForm from "@/features/medical-visits/components/ClinicalExaminationForm";
import AmendCompletedMedicalVisitDialog from "@/features/medical-visits/components/AmendCompletedMedicalVisitDialog";
import MedicalVisitAuditLog from "@/features/medical-visits/components/MedicalVisitAuditLog";

export default function DoctorMedicalVisitFormPage() {
  const navigate = useNavigate();
  const { appointmentId } = useParams<{ appointmentId: string }>();

  const { activeClinicId } = useActiveClinic();

  const { data: appointments = [], isPending: appointmentsPending } =
    useAppointments(activeClinicId);

  const appointment = appointments.find((item) => item.id === appointmentId);

  const { data: patients = [], isPending: patientsPending } = usePatients(
    activeClinicId,
    "",
  );

  const patient = patients.find((item) => item.id === appointment?.patient_id);

  const {
    data: visit,
    isPending: visitPending,
    isError: visitError,
    error: visitErrorMessage,
  } = useMedicalVisitByAppointment(appointmentId ?? null);

  const { data: auditLogs = [], isPending: auditLogsPending } =
    useMedicalVisitAuditLogs(visit?.id ?? null);

  const recordId = visit?.medical_record_id ?? "";

  const startVisit = useStartMedicalVisit(recordId);

  async function handleStartVisit() {
    if (!visit) return;

    try {
      await startVisit.mutateAsync(visit.id);
      toast.success("Medical visit started.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to start visit.",
      );
    }
  }

  if (
    !appointmentId ||
    appointmentsPending ||
    visitPending ||
    patientsPending
  ) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="size-5 animate-spin" />
        Loading patient visit...
      </div>
    );
  }

  if (!appointment || !visit) {
    return (
      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-5 text-sm text-rose-600 dark:text-rose-300">
        {visitError
          ? visitErrorMessage instanceof Error
            ? visitErrorMessage.message
            : "Unable to load medical visit."
          : "Appointment or its medical visit could not be found."}
      </div>
    );
  }

  const isEditable = visit.status === "in_progress";

  return (
    <main className="mx-auto max-w-5xl space-y-8 pb-10">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="inline-flex h-9 items-center gap-2 rounded-full border border-white/75 bg-white/70 px-4 text-[13px] font-medium tracking-[-0.01em] text-foreground shadow-[0_2px_10px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl transition-all hover:bg-white dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/12"
        onClick={() => navigate("/doctor/appointments")}
      >
        <ArrowLeft className="size-3.5" strokeWidth={1.9} />
        <span>Back to appointments</span>
      </Button>

      <Card className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/4 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]">
        <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-brand-300/15 blur-3xl dark:bg-brand-300/10" />

        <CardContent className="relative flex flex-col justify-between gap-5 p-5 sm:flex-row sm:items-center sm:p-7">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/80 bg-brand-100/90 text-xl font-semibold text-brand-800 shadow-[0_6px_18px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md dark:border-white/15 dark:bg-brand-700/40 dark:text-brand-100 dark:shadow-none">
              {(patient?.full_name ?? "P").charAt(0).toUpperCase()}
            </div>

            <div className="min-w-0 space-y-1.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-3 py-0.5 text-[11px] font-semibold tracking-tight text-brand-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/6 dark:text-brand-300 dark:shadow-none">
                <Stethoscope className="size-3.5" strokeWidth={1.85} />
                <span>Patient examination</span>
              </div>

              <h1 className="text-2xl font-semibold tracking-[-0.03em] text-foreground dark:text-white sm:text-3xl">
                {patient?.full_name ?? "Patient"}
              </h1>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-muted-foreground">
                <span className="tabular-nums">
                  {patient?.phone ?? "No phone number"}
                </span>
                <span className="text-muted-foreground/40">•</span>
                <span className="tabular-nums">
                  Appointment:{" "}
                  {new Date(appointment.scheduled_at).toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:flex-col sm:items-end">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-medium capitalize tracking-[-0.01em] shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] backdrop-blur-md dark:shadow-none ${
                visit.status === "completed"
                  ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/15 dark:text-emerald-300"
                  : visit.status === "in_progress"
                    ? "border-sky-500/20 bg-sky-500/10 text-sky-700 dark:border-sky-400/20 dark:bg-sky-400/15 dark:text-sky-300"
                    : visit.status === "voided"
                      ? "border-rose-500/20 bg-rose-500/10 text-rose-700 dark:border-rose-400/20 dark:bg-rose-400/15 dark:text-rose-300"
                      : "border-amber-500/20 bg-amber-500/10 text-amber-700 dark:border-amber-400/20 dark:bg-amber-400/15 dark:text-amber-300"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  visit.status === "completed"
                    ? "bg-emerald-500 dark:bg-emerald-400"
                    : visit.status === "in_progress"
                      ? "bg-sky-500 dark:bg-sky-400"
                      : visit.status === "voided"
                        ? "bg-rose-500 dark:bg-rose-400"
                        : "bg-amber-500 dark:bg-amber-400"
                }`}
              />
              {visit.status.replace("_", " ")}
            </span>

            {visit.status === "pending" && (
              <Button
                type="button"
                onClick={handleStartVisit}
                disabled={startVisit.isPending || visit.status !== "pending"}
                className="h-10 rounded-full bg-primary/90 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:scale-[1.02] hover:bg-primary active:scale-[0.98] disabled:opacity-50 dark:shadow-[0_8px_24px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.2)]"
              >
                {startVisit.isPending && (
                  <Loader2 className="mr-2 size-4 animate-spin" />
                )}
                Start visit
              </Button>
            )}
            {visit.status === "completed" && (
              <AmendCompletedMedicalVisitDialog
                visit={visit}
                recordId={recordId}
              />
            )}
          </div>
        </CardContent>
      </Card>

      <MedicalVisitStatus visit={visit} />
      <ClinicalExaminationForm
        appointmentId={appointmentId}
        isEditable={isEditable}
      />
      <ClinicalExamination visit={visit} />
      <PrescriptionForm visit={visit} isEditable={isEditable} />
      <section className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 p-5 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)] sm:p-6">
        <div className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-brand-300/15 blur-3xl dark:bg-brand-300/10" />

        <div className="relative mb-5 flex flex-col justify-between gap-2 border-b border-black/5 pb-4 dark:border-white/10 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground dark:text-white">
              Visit history
            </h2>
            <p className="mt-0.5 text-[13px] tracking-[-0.01em] text-muted-foreground">
              Review amendments made after the visit was completed.
            </p>
          </div>

          {!auditLogsPending && (
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-brand-300/30 bg-brand-100/80 px-3 py-1 text-[11px] font-semibold tabular-nums text-brand-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:border-brand-300/20 dark:bg-brand-500/15 dark:text-brand-500 dark:shadow-none">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-700 dark:bg-brand-500" />
              {auditLogs.length} {auditLogs.length === 1 ? "entry" : "entries"}
            </span>
          )}
        </div>

        <div className="relative">
          <MedicalVisitAuditLog logs={auditLogs} isLoading={auditLogsPending} />
        </div>
      </section>
    </main>
  );
}
