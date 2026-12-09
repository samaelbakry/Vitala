import { AlertCircle, ArrowLeft, Loader2 } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import { Button } from "@/components/ui/button";

import type { Patient } from "@/features/patients/patients.type";
import ClinicalExamination from "../components/ClinicalExamination";
import MedicalVisitHeader from "../components/MedicalVisitHeader";
import MedicalVisitPatientInfo from "../components/MedicalVisitPatientInfo";
import MedicalVisitPrescriptions from "../components/MedicalVisitPrescriptions";
import { useMedicalRecordById } from "../../medical-records/hooks/useMedicalRecords";
import { useMedicalVisit } from "../hooks/useMedicalVisits";
import MedicalVisitHistory from "../components/MedicalVisitHistory";

export default function MedicalVisitDetailsPage() {
  const navigate = useNavigate();

  const { recordId, visitId } = useParams<{
    recordId: string;
    visitId: string;
  }>();

  const { data: record, isPending: isRecordPending } = useMedicalRecordById(
    recordId ?? null,
  );

  const {
    data: visit,
    isPending: isVisitPending,
    isError: isVisitError,
    error: visitError,
    refetch: refetchVisit,
  } = useMedicalVisit(visitId ?? null);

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
      <MedicalVisitHeader visit={visit} />
      <MedicalVisitPatientInfo patient={patient as Patient} />

      <ClinicalExamination visit={visit} />
      <MedicalVisitPrescriptions visitId={visitId} />

      <MedicalVisitHistory visitId={visitId} />
    </main>
  );
}
