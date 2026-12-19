
import {
  Baby,
  Mars,
  Search,
  Users,
  Venus,
} from "lucide-react";

import AddPatientDialog from "./AddPatientDialog";
import type { Patient } from "../patients.type";
import type { UserRole } from "@/features/auth/types/role.type";
import { calculateAge, getPercentage } from "../helper";
import { motion } from "framer-motion";
import { headerContainerVariants, headerItemVariants, statCardVariants, statsContainerVariants } from "@/constants/animations";

const easing = [0.22, 1, 0.36, 1] as const;

export default function PatientsHeader({
  activeClinicId,
  search,
  setSearch,
  patients,
  role,
}: {
  activeClinicId: string | null;
  search: string;
  setSearch: (search: string) => void;
  patients: Patient[];
  role: UserRole;
}) {
  const totalPatients = patients.length;

  const femalePatients = patients.filter((patient) => {
    const gender = String(patient.gender ?? "").toLowerCase();
    return gender === "female" || gender === "f";
  }).length;

  const malePatients = patients.filter((patient) => {
    const gender = String(patient.gender ?? "").toLowerCase();
    return gender === "male" || gender === "m";
  }).length;

  const pediatricPatients = patients.filter((patient) => {
    const age = calculateAge(patient.date_of_birth);
    return age !== null && age < 18;
  }).length;

  const stats = [
    {
      label: "Total patients",
      value: totalPatients,
      description: "Registered patients",
      icon: Users,
      iconStyle:
        "border-brand-300/30 bg-brand-100/80 text-brand-700 dark:border-brand-300/20 dark:bg-brand-300/10 dark:text-brand-300",
    },
    {
      label: "Female patients",
      value: femalePatients,
      description: `${getPercentage(femalePatients, totalPatients)} of total patients`,
      icon: Venus,
      iconStyle:
        "border-violet-300/30 bg-violet-100/80 text-violet-700 dark:border-violet-300/20 dark:bg-violet-300/10 dark:text-violet-300",
    },
    {
      label: "Male patients",
      value: malePatients,
      description: `${getPercentage(malePatients, totalPatients)} of total patients`,
      icon: Mars,
      iconStyle:
        "border-indigo-300/30 bg-indigo-100/80 text-indigo-700 dark:border-indigo-300/20 dark:bg-indigo-300/10 dark:text-indigo-300",
    },
    {
      label: "Under 18",
      value: pediatricPatients,
      description: `${getPercentage(pediatricPatients, totalPatients)} of total patients`,
      icon: Baby,
      iconStyle:
        "border-purple-300/30 bg-purple-100/80 text-purple-700 dark:border-purple-300/20 dark:bg-purple-300/10 dark:text-purple-300",
    },
  ];

  return (
    <>
      <motion.header
        variants={headerContainerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
      >
        <motion.div variants={headerItemVariants}>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-3 py-1 text-[11px] font-semibold tracking-tight text-brand-700 shadow-[0_2px_8px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/6 dark:text-brand-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-700 dark:bg-brand-300" />
            Patient management
          </div>

          <h1 className="text-2xl font-semibold tracking-[-0.03em] text-foreground dark:text-white sm:text-3xl">
            {role === "doctor" ? "My Patients" : "Patients Directory"}
          </h1>

          <p className="mt-1.5 text-[13.5px] tracking-[-0.01em] text-muted-foreground">
            {role === "doctor"
              ? "View and manage patients assigned to you."
              : "Monitor your clinic's patient population and demographics."}
          </p>
        </motion.div>

        <motion.div
          variants={headerItemVariants}
          className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
        >
          {activeClinicId && role !== "doctor" && (
            <AddPatientDialog clinicId={activeClinicId} />
          )}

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
              className="h-10 w-full rounded-full border border-black/10 bg-white/70 pl-10 pr-4 text-[13.5px] tracking-[-0.01em] text-foreground shadow-[0_2px_10px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl outline-none transition-all placeholder:text-muted-foreground/60 focus:border-brand-400/60 focus:bg-white focus:ring-4 focus:ring-brand-400/15 dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:focus:border-brand-300/40 dark:focus:bg-white/10 dark:focus:ring-brand-300/15"
            />
          </div>
        </motion.div>
      </motion.header>

      <motion.section
        variants={statsContainerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.div
              key={stat.label}
              custom={index}
              variants={statCardVariants}
              className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 p-5 shadow-[0_8px_28px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/85 hover:shadow-[0_14px_36px_rgba(15,23,42,0.07),inset_0_1px_0_rgba(255,255,255,0.95)] dark:border-white/10 dark:bg-white/4 dark:shadow-[0_10px_30px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:border-white/20 dark:hover:bg-white/[0.07]"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-300/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100 dark:bg-brand-300/10" />

              <div className="relative flex items-center justify-between">
                <div>
                  <p className="text-[13.5px] font-medium tracking-[-0.01em] text-muted-foreground">
                    {stat.label}
                  </p>

                  <p className="mt-1 text-[11.5px] text-muted-foreground/75">
                    {stat.description}
                  </p>
                </div>

                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl border shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md dark:shadow-none ${stat.iconStyle}`}
                >
                  <Icon size={19} strokeWidth={1.75} />
                </div>
              </div>

              <p className="relative mt-5 text-[34px] font-semibold tracking-[-0.04em] text-foreground tabular-nums dark:text-white">
                {stat.value.toLocaleString()}
              </p>

              {stat.label !== "Total patients" && (
                <div className="relative mt-3 h-1.5 overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: getPercentage(stat.value, totalPatients),
                    }}
                    transition={{
                      duration: 1.1,
                      delay: 0.65 + index * 0.12,
                      ease: easing,
                    }}
                    className="h-full rounded-full bg-brand-300 transition-all duration-500 dark:bg-brand-300"
                  />
                </div>
              )}
            </motion.div>
          );
        })}
      </motion.section>
    </>
  );
}
