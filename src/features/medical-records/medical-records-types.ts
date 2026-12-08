
export type MedicalVisitStatus =
  | "pending"
  | "in_progress"
  | "completed"
  | "voided";

export interface MedicalRecord {
  id: string;
  clinic_id: string;
  patient_id: string;
  created_at: string;
  updated_at: string;
}

export interface MedicalVisit {
  id: string;
  medical_record_id: string;
  appointment_id: string;
  clinic_id: string;
  patient_id: string;
  doctor_id: string;
  diagnosis: string | null;
  symptoms: string | null;
  examination_notes: string | null;
  treatment_plan: string | null;
  follow_up_notes: string | null;
  status: MedicalVisitStatus;
  created_at: string;
  updated_at: string;
}

export interface MedicalVisitFormValues {
  diagnosis: string | null;
  symptoms: string | null;
  examination_notes: string | null;
  treatment_plan: string | null;
  follow_up_notes: string | null;
}

export interface MedicalVisitAuditLog {
  id: string;
  medical_visit_id: string;
  clinic_id: string;
  actor_id: string;
  action: "amended" | "voided";
  reason: string;
  old_data: Record<string, unknown>;
  new_data: Record<string, unknown>;
  created_at: string;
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