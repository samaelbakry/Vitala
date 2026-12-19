
import {
  CalendarDays,
  Clock3,
  CheckCircle2,
  CalendarClock,
  Search,
} from "lucide-react";
import { motion } from "framer-motion";

import type { Appointment } from "../appointments.type";

import AddAppointmentDialog from "./AddAppointmentDialog";
import type { UserRole } from "@/features/auth/types/role.type";

import {
  headerContainerVariants,
  headerItemVariants,
  statsContainerVariants,
  statCardVariants,
} from "@/constants/animations";

export default function AppointmentHeader({
  activeClinicId,
  appointments,
  search,
  setSearch,
  role,
}: {
  activeClinicId: string | null;
  appointments: Appointment[];
  search: string;
  setSearch: (value: string) => void;
  role: UserRole;
}) {
  const today = new Date();

  const isSameDay = (date: string) => {
    const appointmentDate = new Date(date);

    return (
      appointmentDate.getFullYear() === today.getFullYear() &&
      appointmentDate.getMonth() === today.getMonth() &&
      appointmentDate.getDate() === today.getDate()
    );
  };

  const todayAppointments = appointments.filter((appointment) =>
    isSameDay(appointment.scheduled_at),
  );

  const upcomingAppointments = appointments.filter(
    (appointment) =>
      new Date(appointment.scheduled_at) > today &&
      appointment.status !== "cancelled",
  );

  const completedAppointments = appointments.filter(
    (appointment) => appointment.status === "completed",
  );

  const stats = [
    {
      label: "Total appointments",
      value: appointments.length,
      icon: CalendarDays,
    },
    {
      label: "Today's appointments",
      value: todayAppointments.length,
      icon: Clock3,
    },
    {
      label: "Upcoming appointments",
      value: upcomingAppointments.length,
      icon: CalendarClock,
    },
    {
      label: "Completed appointments",
      value: completedAppointments.length,
      icon: CheckCircle2,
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
            Appointment management
          </div>

          <h1 className="text-2xl font-semibold tracking-[-0.03em] text-foreground dark:text-white sm:text-3xl">
            {role === "doctor" ? "My Appointments" : "Appointments"}
          </h1>

          <p className="mt-1.5 text-[13.5px] tracking-[-0.01em] text-muted-foreground">
            {role === "doctor"
              ? "Review your scheduled appointments and patient visits."
              : "Schedule and manage your clinic's appointments."}
          </p>
        </motion.div>

        <motion.div
          variants={headerItemVariants}
          className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
        >
          {role !== "doctor" && activeClinicId && (
            <AddAppointmentDialog clinicId={activeClinicId} />
          )}

          <div className="relative w-full sm:w-64 md:w-72">
            <Search
              size={16}
              strokeWidth={1.8}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-900"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search patient, doctor, reason..."
              aria-label="Search appointments"
              className="h-10 w-full rounded-full border border-black/10 bg-white/70 pl-10 pr-4 text-[13.5px] tracking-[-0.01em] text-foreground shadow-[0_2px_10px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl outline-none transition-all placeholder:text-muted-foreground/60 focus:border-brand-400/60 focus:bg-white/80 focus:ring-4 focus:ring-brand-200/15 dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:focus:border-brand-300/40 dark:focus:bg-white/10 dark:focus:ring-brand-300/15"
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
              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-300/15 blur-2xl dark:bg-brand-300/10" />

              <div className="relative flex items-center justify-between">
                <p className="text-[13.5px] font-medium tracking-[-0.01em] text-muted-foreground">
                  {stat.label}
                </p>

                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-brand-300/30 bg-brand-100/80 text-brand-700 dark:border-white/15 dark:bg-white/10 dark:text-brand-300">
                  <Icon size={18} strokeWidth={1.75} />
                </div>
              </div>

              <p className="relative mt-5 text-[34px] font-semibold tracking-[-0.04em] text-foreground tabular-nums dark:text-white">
                {stat.value}
              </p>
            </motion.div>
          );
        })}
      </motion.section>
    </>
  );
}
