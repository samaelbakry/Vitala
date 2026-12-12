import { supabase } from "@/lib/supabase";
import type {
  ClinicDoctor,
  CreatePatientPayload,
  Patient,
} from "../patients.type";

const patientSelect = `
  id,
  clinic_id,
  doctor_id,
  full_name,
  phone,
  email,
  date_of_birth,
  gender,
  notes,
  created_by,
  created_at,
  updated_at
`;

export type UpdatePatientPayload = {
  fullName: string;
  phone: string;
  email: string;
  dateOfBirth: string;
  gender: Patient["gender"];
  notes: string;
  doctorId: string;
};

export async function getClinicDoctors(
  clinicId: string,
): Promise<ClinicDoctor[]> {
  const { data, error } = await supabase
    .from("doctor_profiles")
    .select(`
      id,
      clinic_id,
      membership_id,
      specialty,
      license_number,
      work_schedule,
      created_at,
      updated_at,
      clinic_member:clinic_members!doctor_profiles_membership_clinic_fkey (
        role,
        status,
        profile:profiles!clinic_members_user_id_fkey (
          full_name
        )
      )
    `)
    .eq("clinic_id", clinicId)
    .eq("clinic_member.role", "doctor")
    .eq("clinic_member.status", "active");

  if (error) throw new Error(error.message);

  return (data ?? []).flatMap((doctor) => {
    const member = Array.isArray(doctor.clinic_member)
      ? doctor.clinic_member[0]
      : doctor.clinic_member;

    const profile = member?.profile;
    const normalizedProfile = Array.isArray(profile)
      ? profile[0]
      : profile;

    if (!normalizedProfile?.full_name) return [];

    return [
      {
        id: doctor.id,
        clinic_id: doctor.clinic_id,
        membership_id: doctor.membership_id,
        specialty: doctor.specialty,
        license_number: doctor.license_number,
        work_schedule: doctor.work_schedule,
        created_at: doctor.created_at,
        updated_at: doctor.updated_at,
        full_name: normalizedProfile.full_name,
      },
    ];
  });
}

export async function getPatients(
  clinicId: string,
  search = "",
  doctorId?: string,
): Promise<Patient[]> {
  let query = supabase
    .from("patients")
    .select(patientSelect)
    .eq("clinic_id", clinicId)
    .order("created_at", { ascending: false });

  if (doctorId) {
    query = query.eq("doctor_id", doctorId);
  }

  const trimmedSearch = search.trim();

  if (trimmedSearch) {
    query = query.ilike("full_name", `%${trimmedSearch}%`);
  }

  const { data, error } = await query;

  if (error) throw new Error(error.message);

  return (data ?? []) as Patient[];
}

export async function getPatientById(
  clinicId: string,
  patientId: string,
): Promise<Patient> {
  const { data, error } = await supabase
    .from("patients")
    .select(patientSelect)
    .eq("clinic_id", clinicId)
    .eq("id", patientId)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as Patient;
}

export async function createPatient(
  payload: CreatePatientPayload,
): Promise<Patient> {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error("You must be signed in to add a patient.");
  }

  const { data, error } = await supabase
    .from("patients")
    .insert({
      clinic_id: payload.clinicId,
      doctor_id: payload.doctorId,
      full_name: payload.fullName.trim(),
      phone: payload.phone?.trim() || null,
      email: payload.email?.trim().toLowerCase() || null,
      date_of_birth: payload.dateOfBirth || null,
      gender: payload.gender || null,
      notes: payload.notes?.trim() || null,
      created_by: user.id,
    })
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as Patient;
}

export async function updatePatient(
  clinicId: string,
  patientId: string,
  values: UpdatePatientPayload,
): Promise<Patient> {
  const { data, error } = await supabase
    .from("patients")
    .update({
      full_name: values.fullName.trim(),
      phone: values.phone.trim() || null,
      email: values.email.trim().toLowerCase() || null,
      date_of_birth: values.dateOfBirth || null,
      gender: values.gender || null,
      notes: values.notes.trim() || null,
      doctor_id: values.doctorId || null,
      updated_at: new Date().toISOString(),
    })
    .eq("clinic_id", clinicId)
    .eq("id", patientId)
    .select(patientSelect)
    .single();

  if (error) throw new Error(error.message);

  return data as Patient;
}

export async function deletePatient(clinicId: string, patientId: string) {
  const { error } = await supabase
    .from("patients")
    .delete()
    .eq("clinic_id", clinicId)
    .eq("id", patientId);

  if (error) throw new Error(error.message);
}
