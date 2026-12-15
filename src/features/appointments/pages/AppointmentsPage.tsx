import { AlertCircle, CalendarDays } from "lucide-react";
import { useMemo, useState } from "react";

import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";
import { useClinicDoctors } from "@/features/patients/hooks/useClinicDoctors";
import { usePatients } from "@/features/patients/hooks/usePatients";

import { useAppointments } from "../hooks/useAppointments";

import AppointmentHeader from "../components/AppointmentHeader";
import AppointmentTable from "../components/AppointmentTable";
import AppointmentSearchState from "../components/AppointmentSearchState";

export default function AppointmentsPage() {
  const [search, setSearch] = useState("");

  const {
    activeClinicId,
    activeMembership,
    role,
    isPending: isClinicPending,
  } = useActiveClinic();

  const {
    data: appointments = [],
    isPending: appointmentsPending,
    isError,
    error,
    refetch,
  } = useAppointments(activeClinicId);

  const { data: patients = [] } = usePatients(activeClinicId, "");
  const { data: doctors = [] } = useClinicDoctors(activeClinicId);

  const isLoading = isClinicPending || appointmentsPending;

  const patientNames = useMemo(
    () => new Map(patients.map((patient) => [patient.id, patient.full_name])),
    [patients],
  );

  const doctorNames = useMemo(
    () => new Map(doctors.map((doctor) => [doctor.id, doctor.full_name])),
    [doctors],
  );

  const activeMembershipId = activeMembership?.id;

  const currentDoctorId = useMemo(() => {
    if (role !== "doctor" || !activeMembershipId) return null;

    return (
      doctors.find((doctor) => doctor.membership_id === activeMembershipId)
        ?.id ?? null
    );
  }, [doctors, role, activeMembershipId]);

  const visibleAppointments = useMemo(() => {
    if (role === "admin" || role === "receptionist") {
      return appointments;
    }

    if (role === "doctor") {
      if (!currentDoctorId) return [];

      return appointments.filter(
        (appointment) => appointment.doctor_id === currentDoctorId,
      );
    }

    return [];
  }, [appointments, role, currentDoctorId]);

  const filteredAppointments = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    if (!searchValue) return visibleAppointments;

    return visibleAppointments.filter((appointment) =>
      [
        patientNames.get(appointment.patient_id),
        doctorNames.get(appointment.doctor_id),
        appointment.reason,
      ].some((value) => value?.toLowerCase().includes(searchValue)),
    );
  }, [visibleAppointments, search, patientNames, doctorNames]);

  return (
    <main className="mx-auto max-w-7xl space-y-8 pb-8">
      <AppointmentHeader
        activeClinicId={activeClinicId}
        appointments={visibleAppointments}
        search={search}
        setSearch={setSearch}
        role={role}
      />

      <section className="overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/4 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]">
        <div className="flex flex-col gap-4 border-b border-black/5 p-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-base font-semibold tracking-[-0.02em] text-foreground dark:text-white">
                All appointments
              </h2>

              <span className="rounded-full border border-brand-300/30 bg-brand-100/80 px-2.5 py-0.5 text-xs font-semibold text-brand-800 dark:border-brand-300/20 dark:bg-brand-500/15 dark:text-brand-700">
                {filteredAppointments.length}
              </span>
            </div>

            <p className="mt-1 text-[13px] tracking-[-0.01em] text-muted-foreground">
              {isLoading
                ? "Loading appointments..."
                : `${filteredAppointments.length} appointments ${
                    role === "doctor" ? "assigned to you" : "in your clinic"
                  }`}
            </p>
          </div>

          <div className="hidden h-10 w-10 items-center justify-center rounded-2xl border border-brand-300/30 bg-brand-100/80 text-brand-700 dark:border-white/15 dark:bg-white/10 dark:text-brand-300 sm:flex">
            <CalendarDays size={18} strokeWidth={1.75} />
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
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-500/20 bg-rose-500/10 dark:border-rose-400/20 dark:bg-rose-500/15">
              <AlertCircle className="h-6 w-6 text-rose-600 dark:text-rose-400" />
            </div>

            <div>
              <p className="text-[15px] font-semibold text-foreground dark:text-white">
                Couldn’t load appointments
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
              className="rounded-full bg-brand-800/95 px-5 py-2 text-[13px] font-medium text-white transition-all hover:bg-brand-700 dark:bg-brand-300/90 dark:text-brand-950 dark:hover:bg-brand-200"
            >
              Try again
            </button>
          </div>
        ) : filteredAppointments.length === 0 ? (
          <AppointmentSearchState search={search} />
        ) : (
          <AppointmentTable
            filteredAppointments={filteredAppointments}
            activeClinicId={activeClinicId as string}
          />
        )}
      </section>
    </main>
  );
}
