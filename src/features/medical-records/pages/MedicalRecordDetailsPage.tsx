import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  FileHeart,
  Mail,
  Phone,
  UserRound,
  Loader2,
  AlertCircle,
  ClipboardList,
  ArrowUpRight,
  Stethoscope,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { useMedicalRecordById } from "../hooks/useMedicalRecords";
import { formatDate } from "@/lib/utils";
import { getVisitStatusStyle } from "../helper";
import { useClinicDoctors } from "@/features/patients/hooks/useClinicDoctors";
import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";
import { useMedicalVisits } from "@/features/medical-visits/hooks/useMedicalVisits";

export default function MedicalRecordDetailsPage() {
  const navigate = useNavigate();
  const { recordId } = useParams<{ recordId: string }>();

  const {
    data: record,
    isPending: isRecordPending,
    isError: isRecordError,
    error: recordError,
    refetch: refetchRecord,
  } = useMedicalRecordById(recordId ?? null);

  const { activeClinicId } = useActiveClinic();

  const { data: doctors = [] } = useClinicDoctors(activeClinicId);

  const {
    data: visits = [],
    isPending: isVisitsPending,
    isError: isVisitsError,
    error: visitsError,
    refetch: refetchVisits,
  } = useMedicalVisits(recordId ?? null);

  if (!recordId) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="rounded-3xl border border-rose-500/20 bg-rose-500/10 p-6 text-[13.5px] font-medium text-rose-600 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-2xl dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-300">
          Medical record ID is missing.
        </div>
      </main>
    );
  }

  if (isRecordPending) {
    return (
      <main className="flex min-h-[50vh] items-center justify-center gap-2.5 text-[13.5px] text-muted-foreground">
        <Loader2 className="size-4 animate-spin text-brand-700 dark:text-brand-300" />
        <span>Loading medical record...</span>
      </main>
    );
  }

  if (isRecordError) {
    return (
      <main className="mx-auto flex min-h-[50vh] max-w-2xl flex-col items-center justify-center gap-3.5 px-4 py-8 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-500/20 bg-rose-500/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] backdrop-blur-md dark:border-rose-400/20 dark:bg-rose-500/15 dark:shadow-none">
          <AlertCircle className="size-6 text-rose-600 dark:text-rose-400" strokeWidth={1.8} />
        </div>
        <div>
          <p className="text-[15px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
            Unable to load medical record
          </p>
          <p className="mt-1 text-[13px] text-muted-foreground">
            {recordError instanceof Error
              ? recordError.message
              : "Something went wrong."}
          </p>
        </div>
        <Button
          type="button"
          variant="ghost"
          onClick={() => refetchRecord()}
          className="rounded-full border border-black/10 bg-white/75 px-5 text-[13px] font-medium tracking-[-0.01em] text-foreground shadow-[0_2px_8px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md transition-all hover:bg-white dark:border-white/15 dark:bg-white/[0.08] dark:text-white dark:hover:bg-white/15"
        >
          Try again
        </Button>
      </main>
    );
  }

  if (!record) {
    return (
      <main className="mx-auto flex min-h-[50vh] max-w-2xl flex-col items-center justify-center gap-3.5 px-4 py-8 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-black/5 bg-white/70 shadow-[0_4px_12px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06] dark:shadow-none">
          <FileHeart className="size-6 text-muted-foreground/70" strokeWidth={1.7} />
        </div>
        <div>
          <p className="text-[15px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
            Medical record not found
          </p>
          <p className="mt-1 text-[13px] text-muted-foreground">
            This record may not exist or you may not have access to it.
          </p>
        </div>
        <Button
          type="button"
          variant="ghost"
          onClick={() => navigate("/medical-records")}
          className="rounded-full border border-black/10 bg-white/75 px-5 text-[13px] font-medium tracking-[-0.01em] text-foreground shadow-[0_2px_8px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md transition-all hover:bg-white dark:border-white/15 dark:bg-white/[0.08] dark:text-white dark:hover:bg-white/15"
        >
          Back to medical records
        </Button>
      </main>
    );
  }

  const patient = record.patient;
  const patientAssignedTo = doctors.find(
    (doctor) => doctor.id === record.patient.doctor_id,
  );
  const completedVisits = visits.filter(
    (visit) => visit.status === "completed",
  ).length;

  return (
    <main className="mx-auto max-w-7xl space-y-8 pb-8">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="inline-flex h-9 items-center gap-2 rounded-full border border-white/75 bg-white/70 px-4 text-[13px] font-medium tracking-[-0.01em] text-foreground shadow-[0_2px_10px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl transition-all hover:bg-white dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/[0.12]"
        onClick={() => navigate("/medical-records")}
      >
        <ArrowLeft className="size-3.5" strokeWidth={1.9} />
        <span>Medical Records</span>
      </Button>

      <Card className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]">
        <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-brand-300/15 blur-3xl dark:bg-brand-300/10" />

        <CardContent className="relative p-5 sm:p-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/80 bg-brand-100/90 text-xl font-semibold text-brand-800 shadow-[0_6px_18px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md dark:border-white/15 dark:bg-brand-700/40 dark:text-brand-100 dark:shadow-none">
                {patient.full_name.charAt(0).toUpperCase()}
              </div>

              <div className="min-w-0 space-y-1.5">
                <div className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-3 py-0.5 text-[11px] font-semibold tracking-tight text-brand-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06] dark:text-brand-300 dark:shadow-none">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-700 dark:bg-brand-300" />
                  Patient medical record
                </div>

                <h1 className="text-2xl font-semibold tracking-[-0.03em] text-foreground dark:text-white sm:text-3xl">
                  {patient.full_name}
                </h1>

                <p className="text-[12px] font-medium text-muted-foreground">
                  Record ID: {record.id}
                </p>
              </div>
            </div>

            <Badge
              variant="outline"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-white/75 bg-white/70 px-3.5 py-1.5 text-[12px] font-medium tracking-[-0.01em] text-foreground shadow-[0_4px_14px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
            >
              <FileHeart className="size-3.5 text-brand-700 dark:text-brand-300" strokeWidth={1.85} />
              <span>Medical History</span>
            </Badge>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-3.5 border-t border-black/5 pt-5 dark:border-white/10 sm:grid-cols-2 lg:grid-cols-5">
            <div className="flex items-center gap-3 rounded-2xl border border-black/5 bg-white/55 p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md dark:border-white/[0.08] dark:bg-white/[0.03] dark:shadow-none">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-black/5 bg-white/80 text-brand-700 dark:border-white/10 dark:bg-white/[0.07] dark:text-brand-300">
                <Phone className="size-4" strokeWidth={1.8} />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-muted-foreground">
                  Phone
                </p>
                <p className="truncate text-[13.5px] font-semibold tracking-[-0.01em] text-foreground tabular-nums dark:text-white">
                  {patient.phone || "Not provided"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-black/5 bg-white/55 p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md dark:border-white/[0.08] dark:bg-white/[0.03] dark:shadow-none">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-black/5 bg-white/80 text-brand-700 dark:border-white/10 dark:bg-white/[0.07] dark:text-brand-300">
                <Mail className="size-4" strokeWidth={1.8} />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-muted-foreground">
                  Email
                </p>
                <p className="truncate text-[13.5px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
                  {patient.email || "Not provided"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-black/5 bg-white/55 p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md dark:border-white/[0.08] dark:bg-white/[0.03] dark:shadow-none">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-black/5 bg-white/80 text-brand-700 dark:border-white/10 dark:bg-white/[0.07] dark:text-brand-300">
                <UserRound className="size-4" strokeWidth={1.8} />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-muted-foreground">
                  Gender
                </p>
                <p className="truncate text-[13.5px] font-semibold capitalize tracking-[-0.01em] text-foreground dark:text-white">
                  {patient.gender || "Not provided"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-black/5 bg-white/55 p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md dark:border-white/[0.08] dark:bg-white/[0.03] dark:shadow-none">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-black/5 bg-white/80 text-brand-700 dark:border-white/10 dark:bg-white/[0.07] dark:text-brand-300">
                <Stethoscope className="size-4" strokeWidth={1.8} />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-muted-foreground">
                  Assigned Doctor
                </p>
                <p className="truncate text-[13.5px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
                  {patientAssignedTo?.full_name || "Not assigned"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-black/5 bg-white/55 p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md dark:border-white/[0.08] dark:bg-white/[0.03] dark:shadow-none">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-black/5 bg-white/80 text-brand-700 dark:border-white/10 dark:bg-white/[0.07] dark:text-brand-300">
                <CalendarDays className="size-4" strokeWidth={1.8} />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-muted-foreground">
                  Date of birth
                </p>
                <p className="truncate text-[13.5px] font-semibold tracking-[-0.01em] text-foreground tabular-nums dark:text-white">
                  {patient.date_of_birth
                    ? formatDate(patient.date_of_birth)
                    : "Not provided"}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_28px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/85 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_10px_30px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/[0.07]">
          <CardContent className="p-5">
            <p className="text-[13.5px] font-medium tracking-[-0.01em] text-muted-foreground">
              Total visits
            </p>
            <p className="mt-3 text-[34px] font-semibold tracking-[-0.04em] text-foreground tabular-nums dark:text-white">
              {isVisitsPending ? "—" : visits.length}
            </p>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_28px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/85 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_10px_30px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/[0.07]">
          <CardContent className="p-5">
            <p className="text-[13.5px] font-medium tracking-[-0.01em] text-muted-foreground">
              Completed visits
            </p>
            <p className="mt-3 text-[34px] font-semibold tracking-[-0.04em] text-foreground tabular-nums dark:text-white">
              {isVisitsPending ? "—" : completedVisits}
            </p>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_28px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/85 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_10px_30px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/[0.07]">
          <CardContent className="p-5">
            <p className="text-[13.5px] font-medium tracking-[-0.01em] text-muted-foreground">
              Record created
            </p>
            <p className="mt-3 text-xl font-semibold tracking-tight text-foreground tabular-nums dark:text-white sm:text-2xl">
              {formatDate(record.created_at)}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]">
        <CardHeader className="border-b border-black/5 p-5 dark:border-white/10 sm:px-6">
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-brand-300/30 bg-brand-100/80 text-brand-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-brand-300 dark:shadow-none">
              <ClipboardList className="size-5" strokeWidth={1.75} />
            </div>

            <div>
              <div className="flex items-center gap-2.5">
                <CardTitle className="text-base font-semibold tracking-[-0.02em] text-foreground dark:text-white">
                  Medical visits
                </CardTitle>
                <span className="rounded-full border border-brand-300/30 bg-brand-100/80 px-2.5 py-0.5 text-xs font-semibold text-brand-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:border-brand-300/20 dark:bg-brand-500/15 dark:text-brand-300 dark:shadow-none">
                  {visits.length}
                </span>
              </div>
              <CardDescription className="mt-0.5 text-[13px] tracking-[-0.01em] text-muted-foreground">
                The patient&apos;s appointment and examination history.
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-5 sm:p-6">
          {isVisitsPending ? (
            <div className="flex min-h-40 items-center justify-center gap-2.5 text-[13.5px] text-muted-foreground">
              <Loader2 className="size-4 animate-spin text-brand-700 dark:text-brand-300" />
              <span>Loading visits...</span>
            </div>
          ) : isVisitsError ? (
            <div className="flex flex-col items-center gap-3 py-10 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-500/20 bg-rose-500/10 dark:border-rose-400/20 dark:bg-rose-500/15">
                <AlertCircle className="size-6 text-rose-600 dark:text-rose-400" strokeWidth={1.8} />
              </div>
              <p className="text-[13.5px] text-muted-foreground">
                {visitsError instanceof Error
                  ? visitsError.message
                  : "Unable to load medical visits."}
              </p>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => refetchVisits()}
                className="rounded-full border border-black/10 bg-white/75 px-4 text-[12.5px] font-medium tracking-[-0.01em] text-foreground shadow-[0_2px_8px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md transition-all hover:bg-white dark:border-white/15 dark:bg-white/[0.08] dark:text-white dark:hover:bg-white/15"
              >
                Try again
              </Button>
            </div>
          ) : visits.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-black/5 bg-white/70 shadow-[0_4px_12px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06] dark:shadow-none">
                <ClipboardList
                  size={24}
                  strokeWidth={1.6}
                  className="text-muted-foreground/70"
                />
              </div>
              <p className="text-[15px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
                No medical visits yet
              </p>
              <p className="max-w-xs text-[13px] text-muted-foreground">
                Visits will appear here when appointments are created.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {visits.map((visit) => {
                const doctor = doctors.find(
                  (doc) => doc.id === visit.doctor_id,
                );

                return (
                  <div
                    key={visit.id}
                    className="flex flex-col gap-4 rounded-2xl border border-white/80 bg-white/65 p-4 shadow-[0_4px_16px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl transition-all duration-200 hover:bg-white/85 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none dark:hover:bg-white/[0.07] sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex min-w-0 items-start gap-3.5">
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-black/5 bg-white/80 text-brand-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/10 dark:bg-white/[0.08] dark:text-brand-300 dark:shadow-none">
                        <ClipboardList className="size-5" strokeWidth={1.8} />
                      </div>

                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-[14px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
                            {visit.diagnosis || "Medical examination"}
                          </p>

                          <Badge
                            variant="outline"
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium capitalize tracking-[-0.01em] ${getVisitStatusStyle(visit.status)}`}
                          >
                            {visit.status.replace("_", " ")}
                          </Badge>
                        </div>

                        <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] font-medium tabular-nums text-muted-foreground">
                          <span>Dr. {doctor?.full_name || "Unknown doctor"}</span>
                          <span>•</span>
                          <span>Visit created: {formatDate(visit.created_at)}</span>
                        </p>

                        <p className="line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
                          {visit.treatment_plan || "No treatment plan added yet."}
                        </p>
                      </div>
                    </div>

                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-black/10 bg-white/75 px-3.5 text-[12.5px] font-medium tracking-[-0.01em] text-foreground shadow-[0_2px_8px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md transition-all duration-200 hover:scale-[1.02] hover:bg-white active:scale-[0.98] dark:border-white/15 dark:bg-white/[0.08] dark:text-white dark:shadow-[0_2px_10px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.1)] dark:hover:bg-white/15"
                      onClick={() =>
                        navigate(
                          `/medical-records/${record.id}/visits/${visit.id}`,
                        )
                      }
                    >
                      <span>View visit</span>
                      <ArrowUpRight className="size-3.5" strokeWidth={1.9} />
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </main>
  );
}