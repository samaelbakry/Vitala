export type AppointmentStatus =
  | "scheduled"
  | "confirmed"
  | "completed"
  | "cancelled"
  | "no_show";

export type Appointment = {
  id: string;
  clinic_id: string;
  patient_id: string;
  doctor_id: string;
  scheduled_at: string;
  duration_minutes: number;
  status: AppointmentStatus;
  reason: string | null;
  notes: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
};

export type CreateAppointmentPayload = {
  clinicId: string;
  patientId: string;
  doctorId: string;
  scheduledAt: string;
  durationMinutes: number;
  reason?: string;
  notes?: string;
};

export type UpdateAppointmentPayload = {
  clinicId: string;
  appointmentId: string;
  values: {
    patientId?: string;
    doctorId?: string;
    scheduledAt?: string;
    durationMinutes?: number;
    status?: AppointmentStatus;
    reason?: string | null;
    notes?: string | null;
  };
};

export type DeleteAppointmentPayload = {
  clinicId: string;
  appointmentId: string;
};