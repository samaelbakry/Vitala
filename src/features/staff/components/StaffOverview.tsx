import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";
import { useClinicDoctors } from "@/features/patients/hooks/useClinicDoctors";
import { Stethoscope, UserRound, Users } from "lucide-react";
import { useState } from "react";
import type { ClinicStaffMember } from "../staff.type";
import DoctorDetail from "./DoctorDetail";

import { ChevronDown, ChevronUp } from "lucide-react";

export default function StaffOverview({ staff }: { staff: ClinicStaffMember[] }) {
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
    <>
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
              className={`group relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 p-5 shadow-[0_8px_28px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 dark:border-white/10 dark:bg-white/4 dark:shadow-[0_10px_30px_rgba(0,0,0,0.3)] ${
                isDoctorStat
                  ? "cursor-pointer hover:-translate-y-0.5 hover:border-primary/30 hover:bg-white/85 dark:hover:border-sky-400/30 dark:hover:bg-white/[0.07]"
                  : ""
              }`}
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-sky-400/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100 dark:bg-sky-500/10" />

              <div className="relative flex items-center justify-between">
                <p className="text-[13.5px] font-medium tracking-[-0.01em] text-muted-foreground">
                  {stat.label}
                </p>

                <div className="flex items-center gap-2">
                  {isDoctorStat &&
                    (showDoctors ? (
                      <ChevronUp
                        size={16}
                        className="text-primary dark:text-sky-300"
                      />
                    ) : (
                      <ChevronDown
                        size={16}
                        className="text-muted-foreground"
                      />
                    ))}

                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-black/5 bg-white/75 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-sky-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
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
        <section className="overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/4">
          <div className="flex items-center justify-between border-b border-black/5 p-5 dark:border-white/10 sm:px-7">
            <div>
              <h2 className="text-base font-semibold text-foreground dark:text-white">
                Clinic Doctors
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Doctor profiles and professional information
              </p>
            </div>

            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary dark:bg-sky-400/10 dark:text-sky-300">
              {doctors.length} Doctors
            </span>
          </div>

          <div className="p-5 sm:p-7">
            {doctorsPending ? (
              <div className="flex justify-center py-10">
                <div className="h-8 w-8 animate-spin rounded-full border-[3px] border-primary/20 border-t-primary" />
              </div>
            ) : doctorsError ? (
              <p className="py-8 text-center text-sm text-rose-500">
                {doctorsErrorMessage?.message ||
                  "Unable to load doctor profiles."}
              </p>
            ) : doctors.length === 0 ? (
              <p className="py-10 text-center text-sm text-muted-foreground">
                No active doctors found in this clinic.
              </p>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {doctors.map((doctor) => (
                  <div
                    key={doctor.id}
                    className="rounded-2xl border border-black/5 bg-white/60 p-5 dark:border-white/10 dark:bg-white/3"
                  >
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary dark:bg-sky-400/10 dark:text-sky-300">
                        <Stethoscope size={20} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-foreground dark:text-white">
                          Dr. {doctor.full_name}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {doctor.specialty || "Specialty not specified"}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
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
                      <p className="mb-2 text-xs font-semibold text-muted-foreground">
                        Work schedule
                      </p>

                      {doctor.work_schedule ? (
                        <pre className="overflow-x-auto rounded-xl bg-black/3 p-3 text-xs leading-6 text-foreground dark:bg-white/4 dark:text-white">
                          {JSON.stringify(doctor.work_schedule, null, 2)}
                        </pre>
                      ) : (
                        <p className="text-xs text-muted-foreground">
                          No work schedule configured.
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}
