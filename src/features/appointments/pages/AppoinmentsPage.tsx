import { useMemo, useState } from "react";
import {
  AlertCircle,
  CalendarDays,
  Clock3,
  Search,
  Trash2,
} from "lucide-react";

import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";
import { usePatients } from "@/features/patients/hooks/usePatients";
import { useClinicDoctors } from "@/features/patients/hooks/useClinicDoctors";
import { formatDate } from "@/lib/utils";

import { useAppointments } from "../hooks/useAppointments";
import { useDeleteAppointment } from "../hooks/useDeleteAppointment";
import type { AppointmentStatus } from "../appointments.type";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import AddAppointmentDialog from "../components/AddAppointmentDialog";
import EditAppointmentDialog from "../components/EditAppointmentDialog";

const statusLabels: Record<AppointmentStatus, string> = {
  scheduled: "Scheduled",
  confirmed: "Confirmed",
  completed: "Completed",
  cancelled: "Cancelled",
  no_show: "No show",
};

const statusStyles: Record<AppointmentStatus, string> = {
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

  const deleteAppointment = useDeleteAppointment();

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
      <header className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-3 py-1 text-[11px] font-semibold tracking-tight text-brand-700 shadow-[0_2px_8px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06] dark:text-brand-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-700 dark:bg-brand-300" />
            Appointment management
          </div>

          <h1 className="text-2xl font-semibold tracking-[-0.03em] text-foreground dark:text-white sm:text-3xl">
            Appointments
          </h1>

          <p className="mt-1.5 text-[13.5px] tracking-[-0.01em] text-muted-foreground">
            Schedule and review your clinic’s appointments.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          {activeClinicId && <AddAppointmentDialog clinicId={activeClinicId} />}

          <div className="relative w-full sm:w-64 md:w-72">
            <Search
              size={16}
              strokeWidth={1.8}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/75"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search patient, doctor, reason..."
              aria-label="Search appointments"
              className="h-10 w-full rounded-full border border-black/10 bg-white/70 pl-10 pr-4 text-[13.5px] tracking-[-0.01em] text-foreground shadow-[0_2px_10px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl outline-none transition-all placeholder:text-muted-foreground/60 focus:border-brand-400/60 focus:bg-white focus:ring-4 focus:ring-brand-400/15 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:focus:border-brand-300/40 dark:focus:bg-white/[0.1] dark:focus:ring-brand-300/15"
            />
          </div>
        </div>
      </header>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[
          {
            label: "Total appointments",
            value: appointments.length,
            icon: CalendarDays,
          },
          {
            label: "Matching appointments",
            value: filteredAppointments.length,
            icon: Clock3,
          },
        ].map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 p-5 shadow-[0_8px_28px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/85 hover:shadow-[0_14px_36px_rgba(15,23,42,0.07),inset_0_1px_0_rgba(255,255,255,0.95)] dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_10px_30px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:border-white/20 dark:hover:bg-white/[0.07]"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-300/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100 dark:bg-brand-300/10" />

              <div className="relative flex items-center justify-between">
                <p className="text-[13.5px] font-medium tracking-[-0.01em] text-muted-foreground">
                  {stat.label}
                </p>

                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-brand-300/30 bg-brand-100/80 text-brand-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-brand-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                  <Icon size={18} strokeWidth={1.75} />
                </div>
              </div>

              <p className="relative mt-5 text-[34px] font-semibold tracking-[-0.04em] text-foreground tabular-nums dark:text-white">
                {stat.value}
              </p>
            </div>
          );
        })}
      </section>

      <section className="overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]">
        <div className="flex flex-col gap-4 border-b border-black/5 p-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-base font-semibold tracking-[-0.02em] text-foreground dark:text-white">
                All appointments
              </h2>

              <span className="rounded-full border border-brand-300/30 bg-brand-100/80 px-2.5 py-0.5 text-xs font-semibold text-brand-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:border-brand-300/20 dark:bg-brand-500/15 dark:text-brand-300 dark:shadow-none">
                {filteredAppointments.length}
              </span>
            </div>

            <p className="mt-1 text-[13px] tracking-[-0.01em] text-muted-foreground">
              {isLoading
                ? "Loading appointments..."
                : `${filteredAppointments.length} appointments in your clinic`}
            </p>
          </div>

          <div className="hidden h-10 w-10 items-center justify-center rounded-2xl border border-brand-300/30 bg-brand-100/80 text-brand-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-brand-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] sm:flex">
            <CalendarDays size={18} strokeWidth={1.75} />
          </div>
        </div>

        {deleteAppointment.isError && (
          <div
            className="mx-5 mt-5 rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-[13px] font-medium text-rose-600 backdrop-blur-md dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-300 sm:mx-6"
            role="alert"
          >
            {deleteAppointment.error.message}
          </div>
        )}

        {isLoading ? (
          <div className="space-y-3 p-5 sm:p-6">
            <div className="h-14 animate-pulse rounded-2xl bg-black/[0.04] dark:bg-white/[0.06]" />
            <div className="h-14 animate-pulse rounded-2xl bg-black/[0.04] dark:bg-white/[0.06]" />
            <div className="h-14 animate-pulse rounded-2xl bg-black/[0.04] dark:bg-white/[0.06]" />
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center gap-3.5 px-5 py-14 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-500/20 bg-rose-500/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] backdrop-blur-md dark:border-rose-400/20 dark:bg-rose-500/15 dark:shadow-none">
              <AlertCircle className="h-6 w-6 text-rose-600 dark:text-rose-400" />
            </div>

            <div>
              <p className="text-[15px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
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
              className="rounded-full bg-brand-800/95 px-5 py-2 text-[13px] font-medium tracking-[-0.01em] text-white shadow-[0_6px_18px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-md transition-all hover:scale-[1.02] hover:bg-brand-700 active:scale-[0.98] dark:bg-brand-300/90 dark:text-brand-950 dark:hover:bg-brand-200"
            >
              Try again
            </button>
          </div>
        ) : filteredAppointments.length === 0 ? (
          <div className="flex min-h-72 flex-col items-center justify-center px-5 py-14 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-black/5 bg-white/70 shadow-[0_4px_12px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06] dark:shadow-none">
              <CalendarDays
                size={24}
                strokeWidth={1.6}
                className="text-muted-foreground/70"
              />
            </div>

            <p className="text-[15px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
              {search.trim()
                ? "No matching appointments"
                : "No appointments yet"}
            </p>

            <p className="mt-1.5 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
              {search.trim()
                ? "Try searching with another term."
                : "Appointments scheduled for this clinic will appear here."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px] text-left">
              <thead>
                <tr className="border-b border-black/5 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.03]">
                  {[
                    "Patient",
                    "Doctor",
                    "Date & time",
                    "Duration",
                    "Status",
                    "Reason",
                    "Actions",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="h-11 px-6 text-[11px] font-semibold tracking-tight text-muted-foreground"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {filteredAppointments.map((appointment) => {
                  const patientName =
                    patientNames.get(appointment.patient_id) || "Patient";

                  return (
                    <tr
                      key={appointment.id}
                      className="group border-b border-black/[0.04] transition-colors duration-150 last:border-b-0 hover:bg-white/65 dark:border-white/[0.06] dark:hover:bg-white/[0.05]"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/80 bg-brand-100/90 text-[13px] font-semibold text-brand-800 shadow-[0_2px_8px_rgba(15,23,42,0.05),inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/15 dark:bg-brand-700/40 dark:text-brand-100 dark:shadow-none">
                            {patientName.charAt(0).toUpperCase()}
                          </div>

                          <span className="text-[13.5px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
                            {patientName}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-[13.5px] text-muted-foreground">
                        {doctorNames.get(appointment.doctor_id) || "Doctor"}
                      </td>

                      <td className="px-6 py-4 text-[13px] font-medium tabular-nums text-muted-foreground">
                        {formatDate(appointment.scheduled_at)}
                      </td>

                      <td className="px-6 py-4 text-[13px] tabular-nums text-muted-foreground">
                        {appointment.duration_minutes} min
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11.5px] font-medium tracking-[-0.01em] shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] backdrop-blur-md dark:shadow-none ${statusStyles[appointment.status]}`}
                        >
                          {statusLabels[appointment.status]}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-[13.5px] text-muted-foreground">
                        {appointment.reason || "—"}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <EditAppointmentDialog
                            appointment={appointment}
                            clinicId={activeClinicId}
                          />

                          <AlertDialog>
                            <AlertDialogTrigger >
                              <button
                                type="button"
                                aria-label="Delete appointment"
                                disabled={deleteAppointment.isPending}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-white/70 text-muted-foreground shadow-[0_2px_8px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-rose-500/30 hover:bg-rose-500/10 hover:text-rose-600 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/10 dark:bg-white/[0.07] dark:shadow-[0_2px_10px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.1)] dark:hover:border-rose-400/30 dark:hover:bg-rose-500/15 dark:hover:text-rose-400"
                              >
                                <Trash2 size={14} strokeWidth={1.8} />
                              </button>
                            </AlertDialogTrigger>

                            <AlertDialogContent className="rounded-3xl border border-white/60 bg-white/80 p-6 text-foreground shadow-[0_24px_60px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/15 dark:bg-neutral-950/80 dark:shadow-[0_24px_70px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)] sm:max-w-md">
                              <AlertDialogHeader className="space-y-1.5 text-left">
                                <AlertDialogTitle className="text-lg font-semibold tracking-[-0.02em] text-foreground dark:text-white">
                                  Delete appointment?
                                </AlertDialogTitle>
                                <AlertDialogDescription className="text-[13px] tracking-[-0.01em] text-muted-foreground">
                                  This action cannot be undone. This appointment
                                  will be permanently deleted.
                                </AlertDialogDescription>
                              </AlertDialogHeader>

                              <AlertDialogFooter className="mt-5 flex-col-reverse gap-2 border-t border-black/5 pt-4 dark:border-white/10 sm:flex-row sm:justify-end sm:gap-2.5">
                                <AlertDialogCancel
                                  disabled={deleteAppointment.isPending}
                                  className="mt-0 w-full rounded-full border border-black/10 bg-white/60 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all hover:bg-white/90 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/15 sm:w-auto"
                                >
                                  Cancel
                                </AlertDialogCancel>

                                <AlertDialogAction
                                  disabled={deleteAppointment.isPending}
                                  onClick={(event) => {
                                    event.preventDefault();

                                    if (
                                      !activeClinicId ||
                                      deleteAppointment.isPending
                                    )
                                      return;

                                    deleteAppointment.mutate({
                                      clinicId: activeClinicId,
                                      appointmentId: appointment.id,
                                    });
                                  }}
                                  className="w-full rounded-full bg-rose-600/90 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-white shadow-[0_8px_20px_rgba(225,29,72,0.22),inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-md transition-all hover:bg-rose-600 active:scale-[0.98] disabled:opacity-50 dark:bg-rose-500/90 dark:hover:bg-rose-500 sm:w-auto"
                                >
                                  {deleteAppointment.isPending
                                    ? "Deleting..."
                                    : "Delete appointment"}
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}