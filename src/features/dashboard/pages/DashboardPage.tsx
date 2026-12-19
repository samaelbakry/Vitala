import {
  ArrowUpRight,
  CalendarCheck,
  Clock,
  Plus,
  Stethoscope,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useMemo } from "react";

import { cardEntranceVariants } from "@/constants/animations";

import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";
import { usePatients } from "@/features/patients/hooks/usePatients";
import {
  useClinicDoctors,
  useMyDoctorProfile,
} from "@/features/patients/hooks/useClinicDoctors";
import { useAppointments } from "@/features/appointments/hooks/useAppointments";

const MotionLink = motion.create(Link);

export default function DashboardPage() {
  const {
    activeClinicId,
    activeMembership,
    role,
    isPending: clinicPending,
  } = useActiveClinic();

  const isDoctor = role === "doctor";

  const isAdminOrReceptionist = role === "admin" || role === "receptionist";

  const {
    data: myDoctorProfile,
    isPending: doctorProfilePending,
    isError: doctorProfileError,
  } = useMyDoctorProfile(
    isDoctor ? activeClinicId : null,
    isDoctor ? (activeMembership?.id ?? null) : null,
  );

  const doctorId = myDoctorProfile?.id;

  const {
    data: patients = [],
    isPending: patientsPending,
    isError: patientsError,
  } = usePatients(activeClinicId ?? "", "", isDoctor ? doctorId : undefined);

  const {
    data: appointments = [],
    isPending: appointmentsPending,
    isError: appointmentsError,
  } = useAppointments(activeClinicId ?? "", isDoctor ? doctorId : undefined);

  const {
    data: doctors = [],
    isPending: doctorsPending,
    isError: doctorsError,
  } = useClinicDoctors(isAdminOrReceptionist ? (activeClinicId ?? "") : "");

  const dashboardStats = useMemo(() => {
    const now = new Date();

    const startOfDay = new Date(now);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(now);
    endOfDay.setHours(23, 59, 59, 999);

    const appointmentsToday = appointments.filter((appointment) => {
      const date = new Date(appointment.scheduled_at);

      return date >= startOfDay && date <= endOfDay;
    });

    const stats = [
      {
        label: isDoctor ? "My patients" : "Total patients",
        value: patients.length,
        icon: Users,
        to: "/patients",
        description: isDoctor
          ? "Patients assigned to you"
          : "Registered patients",
      },
      {
        label: isDoctor ? "My appointments today" : "Appointments today",
        value: appointmentsToday.length,
        icon: CalendarCheck,
        to: isDoctor ? "/doctor/appointments" : "/appointments",
        description: isDoctor
          ? "Your scheduled appointments today"
          : "Scheduled for today",
      },
    ];

    if (isAdminOrReceptionist) {
      stats.push(
        {
          label: "Active doctors",
          value: doctors.length,
          icon: Stethoscope,
          to: "/staff",
          description: "Active medical staff",
        },
        {
          label: "Pending appointments",
          value: appointments.filter(
            (appointment) => appointment.status === "scheduled",
          ).length,
          icon: Clock,
          to: "/appointments",
          description: "Awaiting confirmation",
        },
      );
    }

    return stats;
  }, [patients, appointments, doctors, isDoctor, isAdminOrReceptionist]);

  const isLoading =
    clinicPending ||
    patientsPending ||
    appointmentsPending ||
    (isDoctor && doctorProfilePending) ||
    (isAdminOrReceptionist && doctorsPending);

  const hasError =
    patientsError ||
    appointmentsError ||
    (isDoctor && doctorProfileError) ||
    (isAdminOrReceptionist && doctorsError);

  return (
    <section className="mx-auto max-w-7xl space-y-8 pb-8 sm:space-y-9">
      <motion.header
        custom={0}
        variants={cardEntranceVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
      >
        <div>
          <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-3 py-1 text-[11px] font-semibold tracking-tight text-brand-700 shadow-[0_2px_8px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/6 dark:text-brand-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-700 dark:bg-brand-300" />
            <span>Clinic overview</span>
          </div>

          <h1 className="text-3xl font-semibold tracking-[-0.035em] text-foreground dark:text-white sm:text-[38px]">
            Good day
            <span className="text-brand-700 dark:text-brand-300">.</span>
          </h1>

          <p className="mt-1.5 text-[13.5px] tracking-[-0.01em] text-muted-foreground">
            Here&apos;s what&apos;s happening at your clinic today.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/patients"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-black/10 bg-white/75 px-4.5 text-[13px] font-medium tracking-[-0.01em] text-foreground shadow-[0_4px_14px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl transition-all duration-200 hover:scale-[1.02] hover:bg-white active:scale-[0.98] dark:border-white/15 dark:bg-white/8 dark:text-white dark:shadow-[0_4px_16px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.1)] dark:hover:bg-white/15"
          >
            <Plus size={16} strokeWidth={1.9} />
            <span>Add patient</span>
          </Link>

          <Link
            to={isDoctor ? "/doctor/appointments" : "/appointments"}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-primary/90 px-5 text-[13px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:scale-[1.02] hover:bg-primary active:scale-[0.98] dark:shadow-[0_8px_24px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.2)]"
          >
            <CalendarCheck size={16} strokeWidth={1.8} />
            <span>New appointment</span>
          </Link>
        </div>
      </motion.header>

      {hasError && (
        <motion.div
          role="alert"
          custom={1}
          variants={cardEntranceVariants}
          initial="hidden"
          animate="visible"
          className="rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-[13px] font-medium text-rose-600 shadow-[0_4px_16px_rgba(225,29,72,0.06),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-xl dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-300 dark:shadow-none"
        >
          Some dashboard data could not be loaded. Please try refreshing.
        </motion.div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map(
          ({ label, value, icon: Icon, to, description }, index) => (
            <MotionLink
              key={label}
              to={to}
              custom={index}
              variants={cardEntranceVariants}
              initial="hidden"
              animate="visible"
              className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 p-5 shadow-[0_8px_28px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 hover:-translate-y-1 hover:bg-white/85 hover:shadow-[0_14px_36px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] dark:border-white/10 dark:bg-white/4 dark:shadow-[0_10px_30px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:border-white/20 dark:hover:bg-white/[0.07]"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-300/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100 dark:bg-brand-300/10" />

              <div className="relative flex items-center justify-between">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-2xl border shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-md transition-transform duration-300 group-hover:scale-105 ${
                    index % 2 === 0
                      ? "border-brand-300/30 bg-brand-100/80 text-brand-800 dark:border-brand-300/20 dark:bg-brand-900/50 dark:text-brand-100 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                      : "border-brand-300/30 bg-brand-300/20 text-brand-700 dark:border-brand-300/20 dark:bg-brand-800/50 dark:text-brand-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                  }`}
                >
                  <Icon size={18} strokeWidth={1.75} />
                </span>

                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/3 text-muted-foreground/70 transition-all duration-200 group-hover:bg-black/6 group-hover:text-brand-700 dark:bg-white/5 dark:group-hover:bg-white/10 dark:group-hover:text-brand-300">
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </div>

              <div className="relative mt-7">
                <p className="text-[34px] font-semibold tracking-[-0.04em] text-foreground tabular-nums dark:text-white">
                  {isLoading ? (
                    <span className="inline-block h-10 w-12 animate-pulse rounded-xl bg-black/5 dark:bg-white/10" />
                  ) : (
                    value
                  )}
                </p>

                <h2 className="mt-1 text-[13.5px] font-medium tracking-[-0.01em] text-foreground/90 dark:text-white/90">
                  {label}
                </h2>

                <p className="mt-0.5 text-[11.5px] text-muted-foreground">
                  {description}
                </p>
              </div>
            </MotionLink>
          ),
        )}
      </div>

      <section className="grid grid-cols-1 gap-5 lg:grid-cols-[1.55fr_1fr]">
        <motion.div
          custom={0}
          variants={cardEntranceVariants}
          initial="hidden"
          animate="visible"
          className="group relative min-h-72 overflow-hidden rounded-3xl border border-white/70 bg-linear-to-br from-brand-100/80 via-white/75 to-white/60 p-6 text-foreground shadow-[0_12px_36px_rgba(15,23,42,0.05),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 dark:border-white/15 dark:from-brand-950/85 dark:via-brand-900/75 dark:to-neutral-900/80 dark:text-brand-100 dark:shadow-[0_16px_44px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.1)] sm:p-9"
        >
          <div className="pointer-events-none absolute -right-16 -top-24 h-80 w-80 rounded-full border border-brand-300/25 bg-brand-300/15 blur-3xl dark:border-brand-300/10 dark:bg-brand-300/10" />

          <div className="pointer-events-none absolute bottom-25 right-1/4 h-64 w-64 rounded-full bg-brand-300/20 blur-[90px] dark:bg-brand-300/10" />

          <div className="relative flex h-full flex-col items-start justify-between gap-8">
            <div>
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/70 bg-white/70 text-brand-800 shadow-[0_4px_12px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-brand-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                <CalendarCheck size={20} strokeWidth={1.75} />
              </div>

              <p className="text-[11px] font-semibold tracking-tight text-brand-800 dark:text-brand-300">
                Your clinic overview
              </p>

              <h2 className="mt-2.5 max-w-md text-2xl font-semibold leading-[1.3] tracking-[-0.03em] text-foreground dark:text-white sm:text-3xl">
                Better care starts with a more organized day.
              </h2>

              <p className="mt-3 max-w-md text-[13.5px] leading-6 tracking-[-0.01em] text-muted-foreground dark:text-brand-100/75">
                Manage your schedule, keep patient information organized, and
                make every visit feel effortless.
              </p>
            </div>

            <Link
              to={isDoctor ? "/doctor/appointments" : "/appointments"}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/30 bg-brand-700/95 px-5 text-[13px] font-medium tracking-[-0.01em] text-white shadow-[0_8px_20px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:scale-[1.02] hover:bg-brand-800 active:scale-[0.98] dark:border-white/15 dark:bg-white/15 dark:text-white dark:shadow-[0_8px_24px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.15)] dark:hover:bg-white/25"
            >
              <span>Schedule an appointment</span>
              <ArrowUpRight size={16} strokeWidth={1.8} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          custom={1}
          variants={cardEntranceVariants}
          initial="hidden"
          animate="visible"
          className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_8px_28px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 dark:border-white/10 dark:bg-white/4 dark:shadow-[0_10px_30px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.08)] sm:p-7"
        >
          <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-brand-300/15 blur-3xl dark:bg-brand-300/10" />

          <div className="relative flex h-full flex-col">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-brand-300/30 bg-brand-100/80 text-brand-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-brand-200 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
              <Stethoscope size={20} strokeWidth={1.75} />
            </div>

            <h2 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-foreground dark:text-white">
              Your clinic, connected.
            </h2>

            <p className="mt-2 text-[13.5px] leading-6 tracking-[-0.01em] text-muted-foreground">
              Everything you need to manage your clinic in one calm, organized
              workspace.
            </p>

            <div className="mt-auto space-y-2.5 pt-7">
              <Link
                to="/patients"
                className="group/link flex items-center justify-between rounded-2xl border border-black/5 bg-white/70 px-4 py-3 text-[13.5px] font-medium tracking-[-0.01em] text-foreground shadow-[0_2px_8px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md transition-all duration-200 hover:bg-white hover:shadow-[0_4px_14px_rgba(15,23,42,0.06)] dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/12"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-brand-100/80 text-brand-700 transition-transform duration-200 group-hover/link:scale-105 dark:bg-brand-300/15 dark:text-brand-300">
                    <Users size={15} strokeWidth={1.8} />
                  </span>
                  <span>Patients</span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="text-muted-foreground transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-foreground dark:group-hover/link:text-white"
                />
              </Link>

              <Link
                to={isDoctor ? "/doctor/appointments" : "/appointments"}
                className="group/link flex items-center justify-between rounded-2xl border border-black/5 bg-white/70 px-4 py-3 text-[13.5px] font-medium tracking-[-0.01em] text-foreground shadow-[0_2px_8px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md transition-all duration-200 hover:bg-white hover:shadow-[0_4px_14px_rgba(15,23,42,0.06)] dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/12"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-brand-100/80 text-brand-700 transition-transform duration-200 group-hover/link:scale-105 dark:bg-brand-300/15 dark:text-brand-300">
                    <CalendarCheck size={15} strokeWidth={1.8} />
                  </span>
                  <span>Appointments</span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="text-muted-foreground transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-foreground dark:group-hover/link:text-white"
                />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </section>
  );
}