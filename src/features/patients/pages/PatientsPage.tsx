
import { AlertCircle, Search, Users } from "lucide-react";
import { useMemo, useState } from "react";

import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";
import { useClinicDoctors } from "@/features/patients/hooks/useClinicDoctors";

import PatientsHeader from "../components/PatientsHeader";
import PatientsTable from "../components/PatientsTable";
import { usePatients } from "../hooks/usePatients";

export default function PatientsPage() {
  const [search, setSearch] = useState("");

  const {
    activeClinicId,
    activeMembership,
    role,
    isPending: isClinicPending,
  } = useActiveClinic();

  const {
    data: patients = [],
    isPending: isPatientsPending,
    isError,
    error,
    refetch,
  } = usePatients(activeClinicId, "");

  const { data: doctors = [], isPending: isDoctorsPending } = useClinicDoctors(activeClinicId ?? "");

  const isLoading = isClinicPending || isPatientsPending || isDoctorsPending;

  const currentDoctorId = useMemo(() => {
    if (role !== "doctor" || !activeMembership.id) return null;

    return (
      doctors.find(
        (doctor) => doctor.membership_id === activeMembership.id,
      )?.id ?? null
    );
  }, [doctors, role, activeMembership.id]);

  const visiblePatients = useMemo(() => {
    if (role === "admin" || role === "receptionist") {
      return patients;
    }

    if (role === "doctor") {
      if (!currentDoctorId) return [];

      return patients.filter(
        (patient) => patient.doctor_id === currentDoctorId,
      );
    }

    return [];
  }, [patients, role, currentDoctorId]);

  const filteredPatients = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) return visiblePatients;

    return visiblePatients.filter((patient) =>
      patient.full_name.toLowerCase().includes(normalizedSearch),
    );
  }, [visiblePatients, search]);

  return (
    <main className="mx-auto max-w-7xl space-y-8 pb-8">
      <PatientsHeader
        activeClinicId={activeClinicId}
        search={search}
        setSearch={setSearch}
        patients={visiblePatients}
        role={role}
      />

      <section className="overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/4 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]">
        <div className="flex flex-col gap-4 border-b border-black/5 p-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-base font-semibold tracking-[-0.02em] text-foreground dark:text-white">
                {role === "doctor" ? "My patients" : "All patients"}
              </h2>

              <span className="rounded-full border border-brand-300/30 bg-brand-100/80 px-2.5 py-0.5 text-xs font-semibold text-brand-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:border-brand-300/20 dark:bg-brand-500/15 dark:text-secondary dark:shadow-none">
                {filteredPatients.length}
              </span>
            </div>

            <p className="mt-1 text-[13px] tracking-[-0.01em] text-muted-foreground">
              {isLoading
                ? "Loading patients..."
                : `${filteredPatients.length} patients ${
                    role === "doctor" ? "assigned to you" : "in your clinic"
                  }`}
            </p>
          </div>

          <div className="hidden h-10 w-10 items-center justify-center rounded-2xl border border-brand-300/30 bg-brand-100/80 text-brand-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-brand-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] sm:flex">
            <Users size={18} strokeWidth={1.75} />
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-3 p-5 sm:p-6">
            <div className="h-14 animate-pulse rounded-2xl bg-black/4 dark:bg-white/6" />
            <div className="h-14 animate-pulse rounded-2xl bg-black/4 dark:bg-white/6" />
            <div className="h-14 animate-pulse rounded-2xl bg-black/4 dark:bg-white/6" />
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center gap-3.5 px-5 py-14 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-500/20 bg-rose-500/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] backdrop-blur-md dark:border-rose-400/20 dark:bg-rose-500/15 dark:shadow-none">
              <AlertCircle className="h-6 w-6 text-rose-600 dark:text-rose-400" />
            </div>

            <div>
              <p className="text-[15px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
                Couldn’t load patients
              </p>

              <p className="mt-1 max-w-sm text-[13px] text-muted-foreground">
                {error instanceof Error
                  ? error.message
                  : "Something went wrong. Please try again."}
              </p>
            </div>

            <button
              type="button"
              onClick={() => refetch()}
              className="rounded-full bg-brand-800/95 px-5 py-2 text-[13px] font-medium tracking-[-0.01em] text-white shadow-[0_6px_18px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-md transition-all hover:scale-[1.02] hover:bg-brand-700 active:scale-[0.98] dark:bg-brand-300/90 dark:text-brand-950 dark:hover:bg-brand-200"
            >
              Try again
            </button>
          </div>
        ) : filteredPatients.length === 0 ? (
          <div className="flex min-h-72 flex-col items-center justify-center px-5 py-14 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-black/5 bg-white/70 shadow-[0_4px_12px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/6 dark:shadow-none">
              {search.trim() ? (
                <Search
                  size={24}
                  strokeWidth={1.6}
                  className="text-muted-foreground/70"
                />
              ) : (
                <Users
                  size={24}
                  strokeWidth={1.6}
                  className="text-muted-foreground/70"
                />
              )}
            </div>

            <p className="text-[15px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
              {search.trim()
                ? "No matching patients"
                : role === "doctor"
                  ? "No patients assigned yet"
                  : "No patients yet"}
            </p>

            <p className="mt-1.5 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
              {search.trim()
                ? "Try searching with a different name."
                : role === "doctor"
                  ? "Patients assigned to you will appear here."
                  : "Patients added to this clinic will appear here."}
            </p>
          </div>
        ) : (
          <PatientsTable filteredPatients={filteredPatients} />
        )}
      </section>
    </main>
  );
}
