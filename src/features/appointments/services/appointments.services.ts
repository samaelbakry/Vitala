import { supabase } from "@/lib/supabase";
import type {
  Appointment,
  CreateAppointmentPayload,
  DeleteAppointmentPayload,
  UpdateAppointmentPayload,
} from "../appointments.type";

export const appointmentSelect = `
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

export async function getAppointments(
  clinicId: string,
  doctorId?: string,
): Promise<Appointment[]> {
  let query = supabase
    .from("appointments")
    .select(appointmentSelect)
    .eq("clinic_id", clinicId)
    .order("scheduled_at", { ascending: true });

  if (doctorId) {
    query = query.eq("doctor_id", doctorId);
  }

  const { data, error } = await query;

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

export async function updateAppointment(
  payload: UpdateAppointmentPayload,
): Promise<Appointment> {
  const values = payload.values;

  const { data, error } = await supabase
    .from("appointments")
    .update({
      ...(values.patientId !== undefined && {
        patient_id: values.patientId,
      }),
      ...(values.doctorId !== undefined && {
        doctor_id: values.doctorId,
      }),
      ...(values.scheduledAt !== undefined && {
        scheduled_at: values.scheduledAt,
      }),
      ...(values.durationMinutes !== undefined && {
        duration_minutes: values.durationMinutes,
      }),
      ...(values.status !== undefined && {
        status: values.status,
      }),
      ...(values.reason !== undefined && {
        reason: values.reason?.trim() || null,
      }),
      ...(values.notes !== undefined && {
        notes: values.notes?.trim() || null,
      }),
    })
    .eq("clinic_id", payload.clinicId)
    .eq("id", payload.appointmentId)
    .select(appointmentSelect)
    .single();

  if (error) throw new Error(error.message);

  return data as Appointment;
}

export async function deleteAppointment(
  payload: DeleteAppointmentPayload,
): Promise<void> {
  const { error } = await supabase
    .from("appointments")
    .delete()
    .eq("clinic_id", payload.clinicId)
    .eq("id", payload.appointmentId);

  if (error) throw new Error(error.message);
}