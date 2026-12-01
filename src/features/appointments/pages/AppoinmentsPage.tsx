import { useMemo, useState } from "react";
import { AlertCircle, CalendarDays, Clock3, Search } from "lucide-react";

import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";
import { useAppointments } from "../hooks/useAppointments";
import { usePatients } from "@/features/patients/hooks/usePatients";
import { useClinicDoctors } from "@/features/patients/hooks/useClinicDoctors";
import type { AppointmentStatus } from "../appointments.type";
import AddAppointmentDialog from "../components/AddAppointmentDialog";
import { formatDate } from "@/lib/utils";

const statusLabels: Record<AppointmentStatus, string> = {
  scheduled: "Scheduled",
  confirmed: "Confirmed",
  completed: "Completed",
  cancelled: "Cancelled",
  no_show: "No show",
};

export default function AppointmentsPage() {
  const [search, setSearch] = useState("");
  const { activeClinicId, isPending: isClinicPending } = useActiveClinic();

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

  const filteredAppointments = appointments.filter((appointment) => {
    const searchValue = search.trim().toLowerCase();

    if (!searchValue) return true;

    return [
      patientNames.get(appointment.patient_id),
      doctorNames.get(appointment.doctor_id),
      appointment.reason,
    ].some((value) => value?.toLowerCase().includes(searchValue));
  });


  return (
    <main className="mx-auto max-w-7xl space-y-8 pb-8">
      <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-xs font-semibold tracking-[0.16em] text-brand-700 dark:text-brand-300">
            APPOINTMENT MANAGEMENT
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Appointments
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Schedule and review your clinic’s appointments.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          {activeClinicId && (
            <AddAppointmentDialog clinicId={activeClinicId} />
          )}

          <div className="relative w-full sm:max-w-xs">
            <Search
              size={17}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search patient, doctor, reason..."
              aria-label="Search appointments"
              className="h-11 w-full rounded-xl border border-border bg-background pl-10 pr-4 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground/70 focus:border-brand-400 focus:ring-4 focus:ring-brand-400/10"
            />
          </div>
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-border/70 bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">
              Total appointments
            </p>
            <CalendarDays className="text-brand-700 dark:text-brand-300" />
          </div>
          <p className="mt-5 text-3xl font-semibold text-foreground">
            {appointments.length}
          </p>
        </div>

        <div className="rounded-2xl border border-border/70 bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">
              Matching appointments
            </p>
            <Clock3 className="text-brand-700 dark:text-brand-300" />
          </div>
          <p className="mt-5 text-3xl font-semibold text-foreground">
            {filteredAppointments.length}
          </p>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm">
        <div className="flex items-center justify-between border-b border-border/60 p-5 sm:px-6">
          <div>
            <h2 className="text-base font-semibold text-foreground">
              All appointments
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {isLoading
                ? "Loading appointments..."
                : `${filteredAppointments.length} appointments in your clinic`}
            </p>
          </div>
          <CalendarDays className="text-brand-700 dark:text-brand-300" />
        </div>

        {isLoading ? (
          <div className="space-y-3 p-5">
            <div className="h-14 animate-pulse rounded-xl bg-muted/60" />
            <div className="h-14 animate-pulse rounded-xl bg-muted/60" />
            <div className="h-14 animate-pulse rounded-xl bg-muted/60" />
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center gap-3 px-5 py-12 text-center">
            <AlertCircle className="h-7 w-7 text-destructive" />
            <div>
              <p className="font-semibold text-foreground">
                Couldn’t load appointments
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {error instanceof Error
                  ? error.message
                  : "Something went wrong. Please try again."}
              </p>
            </div>
            <button
              type="button"
              onClick={() => refetch()}
              className="rounded-xl bg-brand-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 dark:bg-brand-300 dark:text-brand-950 dark:hover:bg-brand-200"
            >
              Try again
            </button>
          </div>
        ) : filteredAppointments.length === 0 ? (
          <div className="flex min-h-72 flex-col items-center justify-center px-5 py-12 text-center">
            <CalendarDays className="mb-4 h-8 w-8 text-muted-foreground/60" />
            <p className="font-semibold text-foreground">
              {search.trim() ? "No matching appointments" : "No appointments yet"}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {search.trim()
                ? "Try searching with another term."
                : "Appointments scheduled for this clinic will appear here."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead>
                <tr className="border-b border-border/60 bg-muted/40">
                  {["Patient", "Doctor", "Date & time", "Duration", "Status", "Reason"].map(
                    (heading) => (
                      <th
                        key={heading}
                        className="h-12 px-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                      >
                        {heading}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {filteredAppointments.map((appointment) => (
                  <tr
                    key={appointment.id}
                    className="border-b border-border/50 transition-colors last:border-b-0 hover:bg-muted/40"
                  >
                    <td className="px-6 py-5 text-sm font-medium text-foreground">
                      {patientNames.get(appointment.patient_id) || "Patient"}
                    </td>
                    <td className="px-6 py-5 text-sm text-muted-foreground">
                      {doctorNames.get(appointment.doctor_id) || "Doctor"}
                    </td>
                    <td className="px-6 py-5 text-sm text-muted-foreground">
                      {formatDate(appointment.scheduled_at)}
                    </td>
                    <td className="px-6 py-5 text-sm text-muted-foreground">
                      {appointment.duration_minutes} min
                    </td>
                    <td className="px-6 py-5">
                      <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-foreground">
                        {statusLabels[appointment.status]}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-sm text-muted-foreground">
                      {appointment.reason || "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}