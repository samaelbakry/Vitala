import { Search, UserRound, Users } from 'lucide-react';
import AddPatientDialog from './AddPatientDialog';
import type { Patient } from '../patients.type';

export default function PatientsHeader({ activeClinicId  , search, setSearch , patients , filteredPatients }: { activeClinicId: string | null; search: string; setSearch: (search: string) => void; patients: Patient[]; filteredPatients: Patient[] }) {
  return (
    <>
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
      
    </>
  )
}
