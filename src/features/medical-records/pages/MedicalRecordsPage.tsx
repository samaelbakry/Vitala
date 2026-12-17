import MedicalRecordHeader from "../components/MedicalRecordHeader";
import MedicalRecordTable from "../components/MedicalRecordTable";

export default function MedicalRecordsPage() {
  return (
    <main className="mx-auto max-w-7xl space-y-8 pb-8">
      <MedicalRecordHeader />
      <MedicalRecordTable />
    </main>
  );
}
