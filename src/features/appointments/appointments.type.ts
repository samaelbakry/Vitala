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

export const statusLabels: Record<AppointmentStatus, string> = {
  scheduled: "Scheduled",
  confirmed: "Confirmed",
  completed: "Completed",
  cancelled: "Cancelled",
  no_show: "No show",
};


export const statusStyles: Record<AppointmentStatus, string> = {
  scheduled:
    "border-sky-500/20 bg-sky-500/10 text-sky-700 dark:border-sky-400/20 dark:bg-sky-400/15 dark:text-sky-300",
  confirmed:
    "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/15 dark:text-emerald-300",
  completed:
    "border-indigo-500/20 bg-indigo-500/10 text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-400/15 dark:text-indigo-300",
  cancelled:
    "border-rose-500/20 bg-rose-500/10 text-rose-700 dark:border-rose-400/20 dark:bg-rose-400/15 dark:text-rose-300",
  no_show:
    "border-amber-500/20 bg-amber-500/10 text-amber-700 dark:border-amber-400/20 dark:bg-amber-400/15 dark:text-amber-300",
};

export interface DoctorAppointment extends Appointment {
  patient: {
    id: string;
    full_name: string;
    phone: string | null;
    email: string | null;
    gender: string | null;
    date_of_birth: string | null;
  };
}

export type AppointmentFormValues = {
  patientId: string;
  doctorId: string;
  scheduledAt: string;
  duration: string;
  reason: string;
  notes: string;
};

export type EditAppointmentFormValues = {
  patientId: string;
  doctorId: string;
  scheduledAt: string;
  durationMinutes: string;
  status: AppointmentStatus;
  reason: string;
  notes: string;
};

export const statusOptions: { value: AppointmentStatus; label: string }[] = [
  { value: "scheduled", label: "Scheduled" },
  { value: "confirmed", label: "Confirmed" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
  { value: "no_show", label: "No show" },
];
