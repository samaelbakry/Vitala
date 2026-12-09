import { ClipboardList } from "lucide-react";
import DetailSection from "@/features/medical-records/components/DetailsSections";
import DetailField from "@/features/medical-records/components/DetailField";

import type { MedicalVisit } from "../medical-visits-types";

export default function ClinicalExamination({
  visit,
}: {
  visit: MedicalVisit;
}) {
  return (
    <>
      <DetailSection
        title="Clinical examination"
        description="Diagnosis and clinical notes recorded during this visit."
        icon={ClipboardList}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <DetailField label="Diagnosis" value={visit.diagnosis} />
          <DetailField label="Symptoms" value={visit.symptoms} />
          <DetailField
            label="Examination notes"
            value={visit.examination_notes}
          />
          <DetailField label="Treatment plan" value={visit.treatment_plan} />
          <div className="sm:col-span-2">
            <DetailField
              label="Follow-up notes"
              value={visit.follow_up_notes}
            />
          </div>
        </div>
        <div className="border-t border-black/5 pt-4 mt-3 mx-2 text-xs text-muted-foreground dark:border-white/10">
          Last updated:{" "}
          {visit.updated_at
            ? new Date(visit.updated_at).toLocaleString()
            : "Not available"}
        </div>
      </DetailSection>
    </>
  );
}
