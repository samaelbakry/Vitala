import { z } from "zod";

import { WEEK_DAYS, type WeekDay } from "./helper";

const scheduleDaySchema = z.object({
  enabled: z.boolean(),
  start: z.string(),
  end: z.string(),
});

const workScheduleSchema = z.object(
  Object.fromEntries(
    WEEK_DAYS.map((day) => [day, scheduleDaySchema]),
  ) as Record<WeekDay, typeof scheduleDaySchema>,
);

export const doctorSettingsSchema = z
  .object({
    specialty: z
      .string()
      .trim()
      .min(1, "Please enter your medical specialty."),
    licenseNumber: z
      .string()
      .trim()
      .min(1, "Please enter your medical license number."),
    workSchedule: workScheduleSchema,
  })
  .superRefine(({ workSchedule }, ctx) => {
    const enabledDays = WEEK_DAYS.filter(
      (day) => workSchedule[day].enabled,
    );

    if (enabledDays.length === 0) {
      ctx.addIssue({
        code: "custom",
        path: ["root"],
        message: "Please select at least one working day.",
      });

      return;
    }

    const hasInvalidHours = enabledDays.some((day) => {
      const schedule = workSchedule[day];

      return !schedule.start || !schedule.end || schedule.start >= schedule.end;
    });

    if (hasInvalidHours) {
      ctx.addIssue({
        code: "custom",
        path: ["root"],
        message: "Please check your working hours.",
      });
    }
  });

export type DoctorSettingsFormValues = z.infer<
  typeof doctorSettingsSchema
>;