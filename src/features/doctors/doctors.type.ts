export type WorkScheduleDay = {
  enabled: boolean;
  start: string;
  end: string;
};

export type DoctorWorkSchedule = {
  [day: string]: WorkScheduleDay;
};

export type CreateDoctorProfilePayload = {
  clinic_id: string;
  membership_id: string;
  specialty: string;
  license_number: string;
  work_schedule: DoctorWorkSchedule;
};