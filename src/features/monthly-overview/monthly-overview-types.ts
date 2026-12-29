export interface MonthlyOverviewSummary {
  total_appointments: number;
  completed_appointments: number;
  cancelled_appointments: number;
  no_show_appointments: number;
  upcoming_appointments: number;
  completion_rate: number;
  new_patients: number;
  returning_patients: number;
  completed_medical_visits: number;
}

export interface MonthlyOverviewComparison {
  previous_appointments: number;
  previous_new_patients: number;
  appointments_change: number | null;
  new_patients_change: number | null;
}

export interface WeeklyAppointmentStats {
  week_start: string;
  total: number;
  completed: number;
}

export interface DoctorPerformance {
  doctor_id: string;
  doctor_name: string;
  completed_visits: number;
}

export interface MonthlyOverviewResponse {
  month: string;
  summary: MonthlyOverviewSummary;
  comparison: MonthlyOverviewComparison;
  weekly_appointments: WeeklyAppointmentStats[];
  doctor_performance: DoctorPerformance[];
  most_active_doctor: DoctorPerformance | null;
}