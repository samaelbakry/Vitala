export type PatientGender = "female" | "male" ;

export type Patient = {
  id: string;
  clinic_id: string;
  doctor_id: string | null;
  full_name: string;
  phone: string | null;
  email: string | null;
  date_of_birth: string | null;
  gender: PatientGender | null;
  notes: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
};

export type CreatePatientPayload = {
  clinicId: string;
  doctorId: string;
  fullName: string;
  phone?: string;
  email?: string;
  dateOfBirth?: string;
  gender?: Patient["gender"];
  notes?: string;
};

export interface ClinicDoctor {
  id: string;
  clinic_id: string;
  membership_id: string;
  specialty: string | null;
  license_number: string | null;
  work_schedule: unknown;
  created_at: string;
  updated_at: string;
  full_name: string;
}

export type PatientFormValues = {
  doctorId: string;
  fullName: string;
  phone: string;
  email: string;
  dateOfBirth: string;
  gender: PatientGender | "";
  notes: string;
};