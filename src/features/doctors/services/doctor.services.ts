import type { DoctorAppointment } from "@/features/appointments/appointments.type";
import { appointmentSelect } from "@/features/appointments/services/appointments.services";
import { supabase } from "@/lib/supabase";
import type { CreateDoctorProfilePayload } from "../doctors.type";

export async function getDoctorProfileId(
  membershipId: string,
): Promise<string | null> {
  const { data, error } = await supabase
    .from("doctor_profiles")
    .select("id")
    .eq("membership_id", membershipId)
    .maybeSingle();

  if (error) throw new Error(error.message);

  return data?.id ?? null;
}

export async function getDoctorAppointments(
  clinicId: string,
  doctorId: string,
): Promise<DoctorAppointment[]> {
  const { data, error } = await supabase
    .from("appointments")
    .select(`
      ${appointmentSelect},
      patient:patients!appointments_patient_clinic_fkey (
        id,
        full_name,
        phone,
        email,
        gender,
        date_of_birth
      )
    `)
    .eq("clinic_id", clinicId)
    .eq("doctor_id", doctorId)
    .order("scheduled_at", { ascending: true });

  if (error) throw new Error(error.message);

  return (data ?? []) as unknown as DoctorAppointment[];
}

export async function getDoctorProfileByMembership(
  clinicId: string,
  membershipId: string,
) {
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
      updated_at
    `)
    .eq("clinic_id", clinicId)
    .eq("membership_id", membershipId)
    .maybeSingle();

  if (error) throw new Error(error.message);

  return data;
}


export async function createDoctorProfile(
  payload: CreateDoctorProfilePayload,
) {
  const { data, error } = await supabase
    .from("doctor_profiles")
    .upsert(payload , {onConflict:"membership_id"})
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
