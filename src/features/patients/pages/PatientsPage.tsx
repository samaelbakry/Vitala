import { useState } from "react";
import { AlertCircle, Search, UserRound, Users } from "lucide-react";

import { usePatients } from "../hooks/usePatients";
import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";
import AddPatientDialog from "../components/AddPatientDialog";
import { Link } from "react-router-dom";

export default function PatientsPage() {
  const [search, setSearch] = useState("");
  const { activeClinicId, isPending: isClinicPending } = useActiveClinic();

  const {
    data: patients = [],
    isPending: isPatientsPending,
    isError,
    error,
    refetch,
  } = usePatients(activeClinicId, search);

  const isLoading = isClinicPending || isPatientsPending;

  const filteredPatients = patients.filter((patient) =>
    patient.full_name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <main className="mx-auto max-w-7xl space-y-8 pb-8">
      <header className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-3 py-1 text-[11px] font-semibold tracking-tight text-brand-700 shadow-[0_2px_8px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06] dark:text-brand-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-700 dark:bg-brand-300" />
            Patient management
          </div>

          <h1 className="text-2xl font-semibold tracking-[-0.03em] text-foreground dark:text-white sm:text-3xl">
            Patients Directory
          </h1>

          <p className="mt-1.5 text-[13.5px] tracking-[-0.01em] text-muted-foreground">
            Manage your clinic’s patient records.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          {activeClinicId && <AddPatientDialog clinicId={activeClinicId} />}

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
              placeholder="Search patients..."
              aria-label="Search patients by name"
              className="h-10 w-full rounded-full border border-black/10 bg-white/70 pl-10 pr-4 text-[13.5px] tracking-[-0.01em] text-foreground shadow-[0_2px_10px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl outline-none transition-all placeholder:text-muted-foreground/60 focus:border-brand-400/60 focus:bg-white focus:ring-4 focus:ring-brand-400/15 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:focus:border-brand-300/40 dark:focus:bg-white/[0.1] dark:focus:ring-brand-300/15"
            />
          </div>
        </div>
      </header>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[
          {
            label: "Total patients",
            value: patients.length,
            icon: Users,
          },
          {
            label: "Matching patients",
            value: filteredPatients.length,
            icon: UserRound,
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
                All patients
              </h2>

              <span className="rounded-full border border-brand-300/30 bg-brand-100/80 px-2.5 py-0.5 text-xs font-semibold text-brand-800 dark:text-secondary shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:border-brand-300/20 dark:bg-brand-500/15 dark:shadow-none">
                {filteredPatients.length}
              </span>
            </div>

            <p className="mt-1 text-[13px] tracking-[-0.01em] text-muted-foreground">
              {isLoading
                ? "Loading patients..."
                : `${filteredPatients.length} patients in your clinic`}
            </p>
          </div>

          <div className="hidden h-10 w-10 items-center justify-center rounded-2xl border border-brand-300/30 bg-brand-100/80 text-brand-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-brand-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] sm:flex">
            <Users size={18} strokeWidth={1.75} />
          </div>
        </div>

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
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-black/5 bg-white/70 shadow-[0_4px_12px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06] dark:shadow-none">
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
              {search.trim() ? "No matching patients" : "No patients yet"}
            </p>

            <p className="mt-1.5 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
              {search.trim()
                ? "Try searching with a different name."
                : "Patients added to this clinic will appear here."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead>
                <tr className="border-b border-black/5 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.03]">
                  <th className="h-11 px-6 text-[11px] font-semibold tracking-tight text-muted-foreground">
                    Patient
                  </th>

                  <th className="h-11 text-[11px] font-semibold tracking-tight text-muted-foreground">
                    Phone
                  </th>

                  <th className="h-11 text-[11px] font-semibold tracking-tight text-muted-foreground">
                    Email
                  </th>

                  <th className="h-11 pr-6 text-[11px] font-semibold tracking-tight text-muted-foreground">
                    Added
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredPatients.map((patient) => (
                  <tr
                    key={patient.id}
                    className="group border-b border-black/[0.04] transition-colors duration-150 last:border-b-0 hover:bg-white/65 dark:border-white/[0.06] dark:hover:bg-white/[0.05]"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/80 bg-brand-100/90 text-[13.5px] font-semibold text-brand-800 shadow-[0_2px_8px_rgba(15,23,42,0.05),inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/15 dark:bg-brand-700/40 dark:text-brand-100 dark:shadow-none">
                          {patient.full_name?.charAt(0).toUpperCase() || "U"}
                        </div>

                        <div className="min-w-0">
                          <Link
                            to={`/patients/${patient.id}`}
                            className="text-[13.5px] font-semibold tracking-[-0.01em] text-foreground transition-colors hover:text-brand-700 dark:text-white dark:hover:text-brand-300"
                          >
                            {patient.full_name || "Unnamed patient"}
                          </Link>

                          <p className="mt-0.5 text-[11.5px] text-muted-foreground">
                            Patient ID: {patient.id.slice(0, 8)}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 text-[13.5px] text-muted-foreground">
                      {patient.phone || "—"}
                    </td>

                    <td className="py-4 text-[13.5px] text-muted-foreground">
                      {patient.email || "—"}
                    </td>

                    <td className="py-4 pr-6 text-[13px] font-medium tabular-nums text-muted-foreground">
                      {new Date(patient.created_at).toLocaleDateString(
                        "en-GB",
                        {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        },
                      )}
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