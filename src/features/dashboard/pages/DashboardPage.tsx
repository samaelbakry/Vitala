import { motion } from "framer-motion";
import { CalendarCheck, Clock, Stethoscope, Users } from "lucide-react";
import { useMemo } from "react";

import { cardEntranceVariants } from "@/constants/animations";

import { useAppointments } from "@/features/appointments/hooks/useAppointments";
import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";
import {
  useClinicDoctors,
  useMyDoctorProfile,
} from "@/features/patients/hooks/useClinicDoctors";
import { usePatients } from "@/features/patients/hooks/usePatients";
import DashboardHeader from "../components/DashboardHeader";
import DashboardOverview from "../components/DashboardOverview";
import DashboardStats, {
  type DashboardStat,
} from "../components/DashboardStats";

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

    const stats: DashboardStat[] = [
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
      <DashboardHeader isDoctor={isDoctor} />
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

      <DashboardStats stats={dashboardStats} isLoading={isLoading} />
      <DashboardOverview isDoctor={isDoctor} />
    </section>
  );
}
