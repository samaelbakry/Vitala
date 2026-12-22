import { Loader2, Stethoscope } from "lucide-react";

import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  useDoctorAppointments,
  useDoctorProfileId,
} from "@/features/doctors/hooks/useDoctorAppointments";
import DoctorAppointmentsList from "../components/DoctorAppointmentsList";
import {
  fadeUpVariants,
  headerContainerVariants,
  headerItemVariants,
} from "@/constants/animations";

export default function DoctorAppointmentsPage() {
  const {
    activeClinicId,
    activeMembership,
    isPending: clinicPending,
  } = useActiveClinic();

  const isDoctor = activeMembership?.role === "doctor";

  const {
    data: doctorId,
    isPending: doctorPending,
    isError: doctorError,
  } = useDoctorProfileId(isDoctor ? (activeMembership?.id ?? null) : null);

  const {
    isPending: appointmentsPending,
    isError,
    error,
    refetch,
  } = useDoctorAppointments(isDoctor ? activeClinicId : null, doctorId ?? null);

  const isLoading = clinicPending || doctorPending || appointmentsPending;

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="size-5 animate-spin" />
        Loading your appointments...
      </div>
    );
  }

  if (!isDoctor) {
    return (
      <div className="rounded-2xl border p-6 text-sm text-muted-foreground">
        This page is available to doctors only.
      </div>
    );
  }

  if (doctorError || !doctorId) {
    return (
      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-5 text-sm text-rose-600 dark:text-rose-300">
        {doctorError
          ? "Unable to load your doctor profile."
          : "No doctor profile is linked to your clinic membership."}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-3 rounded-2xl border border-rose-500/20 bg-rose-500/10 p-5">
        <p className="text-sm text-rose-600 dark:text-rose-300">
          {error instanceof Error
            ? error.message
            : "Unable to load appointments."}
        </p>
        <Button variant="outline" onClick={() => refetch()}>
          Try again
        </Button>
      </div>
    );
  }

  return (
    <motion.main
      variants={fadeUpVariants}
      initial="hidden"
      animate="visible"
      className="mx-auto max-w-7xl space-y-8 pb-8"
    >
      <motion.div
        variants={headerContainerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
      >
        <div className="space-y-1.5">
          <motion.div
            variants={headerItemVariants}
            className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-3 py-1 text-[11px] font-semibold tracking-tight text-brand-700 shadow-[0_2px_8px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/6 dark:text-brand-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
          >
            <Stethoscope className="size-3.5" strokeWidth={1.85} />
            <span>Doctor workspace</span>
          </motion.div>

          <motion.h1
            variants={headerItemVariants}
            className="text-2xl font-semibold tracking-[-0.03em] text-foreground dark:text-white sm:text-3xl"
          >
            My Appointments
          </motion.h1>

          <motion.p
            variants={headerItemVariants}
            className="text-[13.5px] tracking-[-0.01em] text-muted-foreground"
          >
            View your patients and manage their medical visits.
          </motion.p>
        </div>
      </motion.div>

      <motion.div variants={fadeUpVariants} initial="hidden" animate="visible">
        <DoctorAppointmentsList />
      </motion.div>
    </motion.main>
  );
}
