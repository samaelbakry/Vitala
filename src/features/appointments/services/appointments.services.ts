import { supabase } from "@/lib/supabase";
import type {
  Appointment,
  CreateAppointmentPayload,
} from "../appointments.type";

const appointmentSelect = `
  id,
  clinic_id,
  patient_id,
  doctor_id,
  scheduled_at,
  duration_minutes,
  status,
  reason,
  notes,
  created_by,
  created_at,
  updated_at
`;

export async function getAppointments( clinicId: string): Promise<Appointment[]> {
  const { data, error } = await supabase
    .from("appointments")
    .select(appointmentSelect)
    .eq("clinic_id", clinicId)
    .order("scheduled_at", { ascending: true });

  if (error) throw new Error(error.message);

  return (data ?? []) as Appointment[];
}

export async function createAppointment( payload: CreateAppointmentPayload): Promise<Appointment> {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error("You must be signed in to create an appointment.");
  }

  const { data, error } = await supabase
    .from("appointments")
    .insert({
      clinic_id: payload.clinicId,
      patient_id: payload.patientId,
      doctor_id: payload.doctorId,
      scheduled_at: payload.scheduledAt,
      duration_minutes: payload.durationMinutes,
      reason: payload.reason?.trim() || null,
      notes: payload.notes?.trim() || null,
      created_by: user.id,
    })
    .select(appointmentSelect)
    .single();

  if (error) throw new Error(error.message);

  return data as Appointment;
}