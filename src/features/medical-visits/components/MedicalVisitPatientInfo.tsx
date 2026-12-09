import type { Patient } from "@/features/patients/patients.type";
import { UserRound } from "lucide-react";
import DetailSection from "@/features/medical-records/components/DetailsSections";
import DetailField from "@/features/medical-records/components/DetailField";

export default function MedicalVisitPatientInfo({
  patient,
}: {
  patient: Patient;
}) {
  return (
    <>
      <DetailSection
        title="Patient information"
        description="Basic information about the patient."
        icon={UserRound}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <DetailField label="Full name" value={patient?.full_name ?? null} />
          <DetailField label="Phone" value={patient?.phone ?? null} />
          <DetailField label="Email" value={patient?.email ?? null} />
        </div>
      </DetailSection>
    </>
  );
}
