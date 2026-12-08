
import { supabase } from "@/lib/supabase";
import type { MedicalRecord, MedicalRecordWithPatient } from "../medical-records-types";


export async function getMedicalRecords(
  clinicId: string,
  search = "",
): Promise<MedicalRecordWithPatient[]> {
  let query = supabase
    .from("medical_records")
    .select(`
      *,
     patient:patients!medical_records_patient_clinic_fkey (
  id,
  full_name,
  phone,
  email,
  gender,
  date_of_birth,
  doctor_id
)
    `)
    .eq("clinic_id", clinicId)
    .order("created_at", { ascending: false });

  const normalizedSearch = search.trim();

  if (normalizedSearch) {
    const { data: patients, error: patientsError } = await supabase
      .from("patients")
      .select("id")
      .eq("clinic_id", clinicId)
      .ilike("full_name", `%${normalizedSearch}%`);

    if (patientsError) throw new Error(patientsError.message);

    const patientIds = (patients ?? []).map((patient) => patient.id);

    if (patientIds.length === 0) return [];

    query = query.in("patient_id", patientIds);
  }

  const { data, error } = await query;

  if (error) throw new Error(error.message);

  return (data ?? []) as unknown as MedicalRecordWithPatient[];
}

export async function getMedicalRecordByPatient( clinicId: string,patientId: string ): Promise<MedicalRecord | null> {
  const { data, error } = await supabase
    .from("medical_records")
    .select("*")
    .eq("clinic_id", clinicId)
    .eq("patient_id", patientId)
    .maybeSingle();

  if (error) throw new Error(error.message);

  return data as MedicalRecord | null;
}


export async function getMedicalRecordById(
  recordId: string,
): Promise<MedicalRecordWithPatient | null> {
  const { data, error } = await supabase
    .from("medical_records")
    .select(`
      *,
      patient:patients!medical_records_patient_clinic_fkey (
        id,
        full_name,
        phone,
        email,
        gender,
        date_of_birth,
        doctor_id
      )
    `)
    .eq("id", recordId)
    .maybeSingle();

  if (error) throw new Error(error.message);

  return data as unknown as MedicalRecordWithPatient | null;
}
