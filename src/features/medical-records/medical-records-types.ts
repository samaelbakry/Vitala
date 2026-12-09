
export interface MedicalRecord {
  id: string;
  clinic_id: string;
  patient_id: string;
  created_at: string;
  updated_at: string;
}

export type MedicalRecordWithPatient = MedicalRecord & {
  patient: {
    id: string;
    full_name: string;
    phone: string | null;
    email: string | null;
    gender: string | null;
    date_of_birth: string | null;
    doctor_id: string | null;
  };
};