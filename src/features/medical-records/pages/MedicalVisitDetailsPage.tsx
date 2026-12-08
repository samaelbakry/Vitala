
import {
    AlertCircle,
    ArrowLeft,
    CalendarDays,
    ClipboardList,
    Clock3,
    History,
    Loader2,
    Pill,
    Stethoscope,
    UserRound
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent
} from "@/components/ui/card";

import { usePrescriptions } from "@/features/prescriptions/hooks/usePrescriptions";
import type { Prescription } from "@/features/prescriptions/prescriptions-types";
import { formatDate } from "@/lib/utils";
import { useMedicalRecordById } from "../hooks/useMedicalRecords";
import {
    useMedicalVisit,
    useMedicalVisitAuditLogs,
} from "../hooks/useMedicalVisits";
import DetailSection from "../components/DetailsSections";
import DetailField from "../components/DetailField";
import { getVisitStatusStyle } from "../helper";


export default function MedicalVisitDetailsPage() {
  const navigate = useNavigate();

  const { recordId, visitId } = useParams<{
    recordId: string;
    visitId: string;
  }>();

  const {
    data: record,
    isPending: isRecordPending,
  } = useMedicalRecordById(recordId ?? null);

  const {
    data: visit,
    isPending: isVisitPending,
    isError: isVisitError,
    error: visitError,
    refetch: refetchVisit,
  } = useMedicalVisit(visitId ?? null);

  const {
    data: prescriptions = [],
    isPending: isPrescriptionsPending,
  } = usePrescriptions(visitId ?? null);

  const {
    data: auditLogs = [],
    isPending: isAuditPending,
  } = useMedicalVisitAuditLogs(visitId ?? null);

  if (!recordId || !visitId) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="rounded-3xl border border-rose-500/20 bg-rose-500/10 p-6 text-[13.5px] text-rose-600 dark:text-rose-300">
          Medical visit information is incomplete.
        </div>
      </main>
    );
  }

  if (isRecordPending || isVisitPending) {
    return (
      <main className="flex min-h-[50vh] items-center justify-center gap-2.5 text-[13.5px] text-muted-foreground">
        <Loader2 className="size-4 animate-spin text-brand-700 dark:text-brand-300" />
        Loading medical visit...
      </main>
    );
  }

  if (isVisitError || !visit) {
    return (
      <main className="mx-auto flex min-h-[50vh] max-w-2xl flex-col items-center justify-center gap-4 px-4 text-center">
        <div className="flex size-14 items-center justify-center rounded-2xl border border-rose-500/20 bg-rose-500/10 dark:border-rose-400/20 dark:bg-rose-500/15">
          <AlertCircle className="size-6 text-rose-600 dark:text-rose-400" />
        </div>

        <div>
          <p className="text-[15px] font-semibold text-foreground dark:text-white">
            Unable to load medical visit
          </p>
          <p className="mt-1 text-[13px] text-muted-foreground">
            {visitError instanceof Error
              ? visitError.message
              : "This visit may not exist or you may not have access to it."}
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => refetchVisit()}
          className="rounded-full"
        >
          Try again
        </Button>
      </main>
    );
  }

  const patient = record?.patient;

  return (
    <main className="mx-auto max-w-7xl space-y-7 pb-8">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => navigate(`/medical-records/${recordId}`)}
        className="inline-flex h-9 items-center gap-2 rounded-full border border-white/75 bg-white/70 px-4 text-[13px] font-medium text-foreground shadow-sm backdrop-blur-xl hover:bg-white dark:border-white/10 dark:bg-white/6 dark:text-white dark:hover:bg-white/12"
      >
        <ArrowLeft className="size-3.5" />
        Medical Record
      </Button>

      <Card className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/4">
        <div className="pointer-events-none absolute -right-16 -top-16 size-44 rounded-full bg-brand-300/15 blur-3xl" />

        <CardContent className="relative p-5 sm:p-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-white/80 bg-brand-100/90 text-brand-800 shadow-sm dark:border-white/15 dark:bg-brand-700/40 dark:text-brand-100">
                <Stethoscope className="size-6" strokeWidth={1.7} />
              </div>

              <div className="min-w-0 space-y-1.5">
                <div className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-3 py-1 text-[11px] font-semibold text-brand-700 dark:border-white/10 dark:bg-white/6 dark:text-brand-300">
                  <span className="size-1.5 rounded-full bg-brand-700 dark:bg-brand-300" />
                  Medical visit
                </div>

                <h1 className="text-2xl font-semibold tracking-[-0.03em] text-foreground dark:text-white sm:text-3xl">
                  {visit.diagnosis || "Medical Examination"}
                </h1>

                <p className="text-[12px] font-medium text-muted-foreground">
                  Visit ID: {visit.id}
                </p>
              </div>
            </div>

            <Badge
              variant="outline"
              className={`w-fit rounded-full border px-3.5 py-1.5 text-[12px] font-medium capitalize ${getVisitStatusStyle(visit.status)}`}
            >
              {visit.status.replace("_", " ")}
            </Badge>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-3 border-t border-black/5 pt-5 dark:border-white/10 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-center gap-3 rounded-2xl border border-black/5 bg-white/55 p-3.5 dark:border-white/8 dark:bg-white/3">
              <CalendarDays className="size-4 text-brand-700 dark:text-brand-300" />
              <div>
                <p className="text-[11px] text-muted-foreground">Visit created</p>
                <p className="text-[13px] font-medium text-foreground dark:text-white">
                  {formatDate(visit.created_at)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-black/5 bg-white/55 p-3.5 dark:border-white/8 dark:bg-white/3">
              <Clock3 className="size-4 text-brand-700 dark:text-brand-300" />
              <div>
                <p className="text-[11px] text-muted-foreground">Last updated</p>
                <p className="text-[13px] font-medium text-foreground dark:text-white">
                  {formatDate(visit.updated_at)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-black/5 bg-white/55 p-3.5 dark:border-white/8 dark:bg-white/3">
              <UserRound className="size-4 text-brand-700 dark:text-brand-300" />
              <div className="min-w-0">
                <p className="text-[11px] text-muted-foreground">Patient</p>
                <p className="truncate text-[13px] font-medium text-foreground dark:text-white">
                  {patient?.full_name || "Patient"}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <DetailSection
        title="Patient information"
        description="Basic information about the patient."
        icon={UserRound}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <DetailField
            label="Full name"
            value={patient?.full_name ?? null}
          />
          <DetailField
            label="Phone"
            value={patient?.phone ?? null}
          />
          <DetailField
            label="Email"
            value={patient?.email ?? null}
          />
        </div>
      </DetailSection>

      <DetailSection
        title="Clinical examination"
        description="Diagnosis and clinical notes recorded during this visit."
        icon={ClipboardList}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <DetailField
            label="Diagnosis"
            value={visit.diagnosis}
          />
          <DetailField
            label="Symptoms"
            value={visit.symptoms}
          />
          <DetailField
            label="Examination notes"
            value={visit.examination_notes}
          />
          <DetailField
            label="Treatment plan"
            value={visit.treatment_plan}
          />
          <div className="sm:col-span-2">
            <DetailField
              label="Follow-up notes"
              value={visit.follow_up_notes}
            />
          </div>
        </div>
      </DetailSection>

      <DetailSection
        title="Prescriptions"
        description="Medications prescribed during this medical visit."
        icon={Pill}
      >
        {isPrescriptionsPending ? (
          <div className="flex justify-center py-8">
            <Loader2 className="size-5 animate-spin text-brand-700 dark:text-brand-300" />
          </div>
        ) : prescriptions.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-8 text-center">
            <Pill className="size-7 text-muted-foreground/60" />
            <p className="text-[13px] text-muted-foreground">
              No prescriptions added to this visit.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            {prescriptions.map((prescription:Prescription) => (
              <div
                key={prescription.id}
                className="rounded-2xl border border-black/5 bg-white/55 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] dark:border-white/8 dark:bg-white/3"
              >
                <div className="flex items-start gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-brand-300/20 bg-brand-100/80 text-brand-700 dark:border-white/10 dark:bg-white/8 dark:text-brand-300">
                    <Pill className="size-4" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-[14px] font-semibold text-foreground dark:text-white">
                      {prescription.medication_name}
                    </h3>

                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <DetailField
                        label="Dosage"
                        value={prescription.dosage}
                      />
                      <DetailField
                        label="Frequency"
                        value={prescription.frequency}
                      />
                      <DetailField
                        label="Duration"
                        value={prescription.duration}
                      />
                      <DetailField
                        label="Instructions"
                        value={prescription.instructions}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </DetailSection>

      <DetailSection
        title="Visit history"
        description="Recorded amendments and status changes for this visit."
        icon={History}
      >
        {isAuditPending ? (
          <div className="flex justify-center py-8">
            <Loader2 className="size-5 animate-spin text-brand-700 dark:text-brand-300" />
          </div>
        ) : auditLogs.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-8 text-center">
            <History className="size-7 text-muted-foreground/60" />
            <p className="text-[13px] text-muted-foreground">
              No audit history available for this visit.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {auditLogs.map((log) => (
              <div
                key={log.id}
                className="rounded-2xl border border-black/5 bg-white/55 p-4 dark:border-white/8 dark:bg-white/3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge
                    variant="outline"
                    className="rounded-full border-black/10 capitalize dark:border-white/15"
                  >
                    {log.action}
                  </Badge>

                  <span className="text-[11px] text-muted-foreground">
                    {formatDate(log.created_at)}
                  </span>
                </div>

                <p className="mt-3 text-[13px] font-medium text-foreground dark:text-white">
                  Reason
                </p>
                <p className="mt-1 whitespace-pre-wrap text-[13px] leading-relaxed text-muted-foreground">
                  {log.reason}
                </p>
              </div>
            ))}
          </div>
        )}
      </DetailSection>

    </main>
  );
}
