import type { DoctorWorkSchedule } from "./doctors.type";

export const WEEK_DAYS = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

export type WeekDay = (typeof WEEK_DAYS)[number];

export const INITIAL_SCHEDULE: DoctorWorkSchedule = Object.fromEntries(
  WEEK_DAYS.map((day) => [
    day,
    {
      enabled: day !== "friday",
      start: "09:00",
      end: "17:00",
    },
  ]),
) as DoctorWorkSchedule;

type ScheduleDay = {
  enabled: boolean;
  start: string;
  end: string;
};

export type WorkSchedule = Partial<
  Record<(typeof WEEK_DAYS)[number], ScheduleDay>
>;

export function formatTime(time?: string) {
  if (!time) return "--:--";

  const [hours, minutes] = time.split(":");
  const date = new Date();

  date.setHours(Number(hours), Number(minutes), 0, 0);

  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}