import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";
import { useClinicDoctors } from "@/features/patients/hooks/useClinicDoctors";
import {
  Stethoscope,
  UserRound,
  Users,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useState } from "react";
import type { ClinicStaffMember } from "../staff.type";
import DoctorDetail from "./DoctorDetail";
import {
  formatTime,
  WEEK_DAYS,
  type WorkSchedule,
} from "@/features/doctors/helper";

export default function StaffOverview({
  staff,
}: {
  staff: ClinicStaffMember[];
}) {
  const [showDoctors, setShowDoctors] = useState(false);
  const { activeClinicId } = useActiveClinic();

  const doctorCount = staff.filter(
    (member) => member.role === "doctor" && member.status === "active",
  ).length;

  const receptionistCount = staff.filter(
    (member) => member.role === "receptionist" && member.status === "active",
  ).length;

  const {
    data: doctors = [],
    isPending: doctorsPending,
    isError: doctorsError,
    error: doctorsErrorMessage,
  } = useClinicDoctors(activeClinicId ?? "");

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            label: "Total members",
            value: staff.length,
            icon: Users,
          },
          {
            label: "Active doctors",
            value: doctorCount,
            icon: Stethoscope,
          },
          {
            label: "Active receptionists",
            value: receptionistCount,
            icon: UserRound,
          },
        ].map((stat) => {
          const Icon = stat.icon;
          const isDoctorStat = stat.label === "Active doctors";

          return (
            <div
              key={stat.label}
              role={isDoctorStat ? "button" : undefined}
              tabIndex={isDoctorStat ? 0 : undefined}
              aria-expanded={isDoctorStat ? showDoctors : undefined}
              onClick={
                isDoctorStat ? () => setShowDoctors((prev) => !prev) : undefined
              }
              onKeyDown={
                isDoctorStat
                  ? (event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setShowDoctors((prev) => !prev);
                      }
                    }
                  : undefined
              }
              className={`group relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 p-5 shadow-[0_8px_28px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 dark:border-white/10 dark:bg-white/4 dark:shadow-[0_10px_30px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.08)] ${
                isDoctorStat
                  ? "cursor-pointer hover:-translate-y-0.5 hover:border-primary/30 hover:bg-white/85 hover:shadow-[0_14px_36px_rgba(15,23,42,0.07),inset_0_1px_0_rgba(255,255,255,0.95)] dark:hover:border-sky-400/30 dark:hover:bg-white/[0.07]"
                  : ""
              }`}
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-sky-400/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100 dark:bg-sky-500/10" />

              <div className="relative flex items-center justify-between gap-2">
                <p className="text-[13.5px] font-medium tracking-[-0.01em] text-muted-foreground">
                  {stat.label}
                </p>

                <div className="flex items-center gap-2">
                  {isDoctorStat && (
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-black/5 bg-white/60 text-muted-foreground transition-colors group-hover:text-primary dark:border-white/10 dark:bg-white/6 dark:group-hover:text-sky-300">
                      {showDoctors ? (
                        <ChevronUp size={15} strokeWidth={1.9} />
                      ) : (
                        <ChevronDown size={15} strokeWidth={1.9} />
                      )}
                    </span>
                  )}

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-black/5 bg-white/75 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-sky-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                    <Icon size={18} strokeWidth={1.75} />
                  </div>
                </div>
              </div>

              <p className="relative mt-5 text-[34px] font-semibold tracking-[-0.04em] text-foreground tabular-nums dark:text-white">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {showDoctors && (
        <section className="overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 dark:border-white/10 dark:bg-white/4 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]">
          <div className="flex flex-col justify-between gap-3 border-b border-black/5 p-5 dark:border-white/10 sm:flex-row sm:items-center sm:px-7">
            <div>
              <h2 className="text-base font-semibold tracking-[-0.02em] text-foreground dark:text-white">
                Clinic Doctors
              </h2>
              <p className="mt-0.5 text-[12.5px] tracking-[-0.01em] text-muted-foreground">
                Doctor profiles and professional information
              </p>
            </div>

            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-1 text-[11.5px] font-medium tracking-[-0.01em] text-sky-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] backdrop-blur-md dark:border-sky-400/20 dark:bg-sky-400/15 dark:text-sky-300 dark:shadow-none">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-500 dark:bg-sky-400" />
              <span className="tabular-nums">{doctors.length} Doctors</span>
            </span>
          </div>

          <div className="p-5 sm:p-7">
            {doctorsPending ? (
              <div className="flex justify-center py-10">
                <div className="h-8 w-8 animate-spin rounded-full border-[3px] border-primary/20 border-t-primary dark:border-white/15 dark:border-t-sky-300" />
              </div>
            ) : doctorsError ? (
              <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-center text-[13px] font-medium text-rose-600 backdrop-blur-md dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-300">
                {doctorsErrorMessage?.message ||
                  "Unable to load doctor profiles."}
              </div>
            ) : doctors.length === 0 ? (
              <div className="flex flex-col items-center gap-2.5 py-10 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-black/5 bg-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/6 dark:shadow-none">
                  <Stethoscope
                    size={20}
                    strokeWidth={1.7}
                    className="text-muted-foreground/70"
                  />
                </div>
                <p className="text-[13.5px] font-medium text-muted-foreground">
                  No active doctors found in this clinic.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {doctors.map((doctor) => (
                  <div
                    key={doctor.id}
                    className="rounded-2xl border border-white/80 bg-white/65 p-5 shadow-[0_4px_16px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl transition-all duration-200 hover:bg-white/85 dark:border-white/10 dark:bg-white/4 dark:shadow-none dark:hover:bg-white/[0.07]"
                  >
                    <div className="mb-5 flex items-center gap-3.5 border-b border-black/5 pb-4 dark:border-white/10">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-black/5 bg-white/80 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-sky-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                        <Stethoscope size={20} strokeWidth={1.8} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate text-[14.5px] font-semibold tracking-[-0.015em] text-foreground dark:text-white">
                          Dr. {doctor.full_name}
                        </h3>
                        <p className="mt-0.5 truncate text-[12px] tracking-[-0.01em] text-muted-foreground">
                          {doctor.specialty || "Specialty not specified"}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <DoctorDetail
                        label="License number"
                        value={doctor.license_number}
                      />

                      <DoctorDetail
                        label="Doctor profile ID"
                        value={doctor.id}
                      />

                      <DoctorDetail
                        label="Membership ID"
                        value={doctor.membership_id}
                      />

                      <DoctorDetail
                        label="Created at"
                        value={new Date(doctor.created_at).toLocaleDateString()}
                      />

                      <DoctorDetail
                        label="Last updated"
                        value={new Date(doctor.updated_at).toLocaleDateString()}
                      />
                    </div>

                    <div className="mt-5 border-t border-black/5 pt-4 dark:border-white/10">
                      <div className="mb-3 flex items-center justify-between">
                        <p className="text-[11.5px] font-semibold tracking-[-0.01em] text-muted-foreground">
                          Work schedule
                        </p>

                        {(() => {
                          const schedule =
                            doctor.work_schedule as WorkSchedule | null;

                          const activeDays = WEEK_DAYS.filter(
                            (day) => schedule?.[day]?.enabled,
                          );

                          return (
                            <span className="rounded-full border border-brand-300/30 bg-brand-100/70 px-2.5 py-1 text-[10.5px] font-medium text-brand-800 dark:border-brand-300/20 dark:bg-brand-300/10 dark:text-brand-300">
                              {activeDays.length} working days
                            </span>
                          );
                        })()}
                      </div>

                      {(() => {
                        const schedule =
                          doctor.work_schedule as WorkSchedule | null;

                        const activeDays = WEEK_DAYS.filter(
                          (day) => schedule?.[day]?.enabled,
                        );

                        if (activeDays.length === 0) {
                          return (
                            <p className="rounded-xl border border-dashed border-black/10 p-3 text-center text-xs text-muted-foreground dark:border-white/10">
                              No work schedule configured.
                            </p>
                          );
                        }

                        return (
                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {activeDays.map((day) => {
                              const daySchedule = schedule?.[day];

                              return (
                                <div
                                  key={day}
                                  className="flex items-center justify-between gap-3 rounded-xl border border-black/5 bg-white/60 px-3 py-2.5 dark:border-white/[0.07] dark:bg-white/[0.025]"
                                >
                                  <div>
                                    <p className="text-xs font-medium capitalize text-foreground dark:text-white">
                                      {day}
                                    </p>

                                    <p className="mt-1 text-[10.5px] text-muted-foreground">
                                      {formatTime(daySchedule?.start)} –{" "}
                                      {formatTime(daySchedule?.end)}
                                    </p>
                                  </div>

                                  <span className="size-2 rounded-full bg-brand-700 dark:bg-green-300" />
                                </div>
                              );
                            })}
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
