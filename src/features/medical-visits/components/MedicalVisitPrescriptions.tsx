
import { Loader2, Pill } from "lucide-react";

import type { Prescription } from "@/features/prescriptions/prescriptions-types";
import { usePrescriptions } from "@/features/prescriptions/hooks/usePrescriptions";
import DetailSection from "@/features/medical-records/components/DetailsSections";
import DetailField from "@/features/medical-records/components/DetailField";

export default function MedicalVisitPrescriptions({ visitId }: { visitId: string | null }) {
     const {
    data: prescriptions = [],
    isPending: isPrescriptionsPending,
  } = usePrescriptions(visitId ?? null);
  return (
    <>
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
            {prescriptions.map((prescription: Prescription) => (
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
                      <DetailField label="Dosage" value={prescription.dosage} />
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
    </>
  );
}
