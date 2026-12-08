export interface Prescription {
  id: string;
  medical_visit_id: string;
  medication_name: string;
  dosage: string | null;
  frequency: string | null;
  duration: string | null;
  instructions: string | null;
  created_at: string;
}

export interface PrescriptionFormValues {
  medication_name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
}