
import {
  AlertCircle,
  Building2,
  Check,
  ChevronRight,
} from "lucide-react";
import { motion } from "framer-motion";

import { useAppDispatch } from "@/app/store";
import { setActiveClinic } from "@/features/clinic/clinicSlice";

import { useActiveClinic } from "../hooks/useActiveClinic";
import ClinicProfileForm from "../components/ClinicProfileForm";
import ActiveClinicHeader from "../components/ActiveClinicHeader";

import {
  fadeUpVariants,
  headerContainerVariants,
  headerItemVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from "@/constants/animations";

export default function ClinicSettingsPage() {
  const dispatch = useAppDispatch();

  const {
    activeClinic,
    activeClinicId,
    memberships,
    isPending,
    isError,
  } = useActiveClinic();

  const handleClinicSelect = (clinicId: string) => {
    dispatch(setActiveClinic(clinicId));
  };

  if (isPending) {
    return (
      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        animate="visible"
        className="flex min-h-64 items-center justify-center"
      >
        <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-primary/20 border-t-primary dark:border-white/15 dark:border-t-sky-400" />
      </motion.div>
    );
  }

  if (isError || !activeClinic) {
    return (
      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        animate="visible"
        className="mx-auto max-w-5xl rounded-3xl border border-rose-500/20 bg-rose-500/10 p-6 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-2xl backdrop-saturate-150 dark:border-rose-400/20 dark:bg-rose-500/15 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35)] sm:p-7"
      >
        <div className="flex items-start gap-3.5">
          <motion.div
            initial={{ opacity: 0, scale: 0.7, rotate: -12 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-rose-500/20 bg-white/75 text-rose-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-rose-400/20 dark:bg-white/10 dark:text-rose-400 dark:shadow-none"
          >
            <AlertCircle className="h-5 w-5" strokeWidth={1.8} />
          </motion.div>

          <div className="space-y-1">
            <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
              Unable to load clinic information
            </h2>
            <p className="text-[13px] tracking-[-0.01em] text-muted-foreground">
              Please refresh the page or try again in a moment.
            </p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="mx-auto max-w-7xl space-y-8 pb-8"
    >
      <motion.div
        variants={headerContainerVariants}
        className="space-y-1"
      >
        <motion.div
          variants={headerItemVariants}
          className="mb-3 inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-3 py-1 text-[11px] font-semibold tracking-tight text-primary shadow-[0_2px_8px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/6 dark:text-sky-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
        >
          <motion.span
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="h-1.5 w-1.5 rounded-full bg-primary dark:bg-sky-400"
          />
          Workspace management
        </motion.div>

        <motion.h1
          variants={headerItemVariants}
          className="text-2xl font-semibold tracking-[-0.03em] text-foreground dark:text-white sm:text-3xl"
        >
          Clinic Settings
        </motion.h1>

        <motion.p
          variants={headerItemVariants}
          className="text-[13.5px] tracking-[-0.01em] text-muted-foreground"
        >
          Manage your clinics, update their profiles, and keep your workspace information up to date.
        </motion.p>
      </motion.div>

      <motion.section
        variants={fadeUpVariants}
        className="overflow-hidden rounded-3xl border border-white/70 bg-white/70 p-5 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)] sm:p-7"
      >
        <ActiveClinicHeader />
      </motion.section>

      <motion.section
        variants={fadeUpVariants}
        className="space-y-4"
      >
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-base font-semibold tracking-tight text-foreground dark:text-white">
              Available Clinics
            </h2>
            <p className="mt-1 text-[12.5px] text-muted-foreground">
              Switch between your clinics to manage their information.
            </p>
          </div>

          <span className="w-fit rounded-full border border-primary/10 bg-primary/5 px-3 py-1 text-[11px] font-semibold text-primary dark:border-sky-400/15 dark:bg-sky-400/10 dark:text-sky-300">
            {memberships.length} {memberships.length === 1 ? "Clinic" : "Clinics"}
          </span>
        </div>

        <motion.div
          variants={staggerContainerVariants}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3"
        >
          {memberships.map((membership) => {
            const isActive = membership.clinic_id === activeClinicId;

            return (
              <motion.button
                key={membership.id}
                variants={staggerItemVariants}
                type="button"
                onClick={() => handleClinicSelect(membership.clinic_id)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.99 }}
                className={`group relative flex w-full items-center gap-3.5 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-200 ${
                  isActive
                    ? "border-primary/30 bg-primary/[0.06] shadow-[0_8px_24px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-sky-400/30 dark:bg-sky-400/[0.08] dark:shadow-[0_8px_28px_rgba(0,0,0,0.2)]"
                    : "border-white/75 bg-white/65 shadow-[0_4px_16px_rgba(15,23,42,0.035),inset_0_1px_0_rgba(255,255,255,0.85)] hover:border-primary/20 hover:bg-white/90 dark:border-white/10 dark:bg-white/[0.035] dark:hover:border-sky-400/20 dark:hover:bg-white/[0.07]"
                }`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                    isActive
                      ? "border-primary/20 bg-primary/10 text-primary dark:border-sky-400/20 dark:bg-sky-400/15 dark:text-sky-300"
                      : "border-black/5 bg-black/[0.025] text-muted-foreground group-hover:border-primary/15 group-hover:bg-primary/5 group-hover:text-primary dark:border-white/10 dark:bg-white/5 dark:group-hover:border-sky-400/20 dark:group-hover:bg-sky-400/10 dark:group-hover:text-sky-300"
                  }`}
                >
                  <Building2 size={19} strokeWidth={1.7} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] font-semibold tracking-tight text-foreground dark:text-white">
                    {membership.clinic.name}
                  </p>

                  <p className="mt-1 text-[11px] capitalize text-muted-foreground">
                    {membership.role}
                  </p>
                </div>

                <div className="flex shrink-0 items-center justify-center">
                  {isActive ? (
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary dark:bg-sky-400/15 dark:text-sky-300">
                      <Check size={15} strokeWidth={2.3} />
                    </span>
                  ) : (
                    <ChevronRight
                      size={17}
                      className="text-muted-foreground/60 transition-transform group-hover:translate-x-0.5 group-hover:text-primary dark:group-hover:text-sky-300"
                    />
                  )}
                </div>

                {isActive && (
                  <span className="absolute bottom-0 left-4 right-4 h-[2px] rounded-full bg-primary/70 dark:bg-sky-400/70" />
                )}
              </motion.button>
            );
          })}
        </motion.div>
      </motion.section>

      <motion.section
        variants={fadeUpVariants}
        className="overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]"
      >
        <div className="border-b border-black/5 px-5 py-4 dark:border-white/10 sm:px-7">
          <h2 className="text-base font-semibold tracking-tight text-foreground dark:text-white">
            Edit Clinic Profile
          </h2>
          <p className="mt-1 text-[12.5px] text-muted-foreground">
            Update the active clinic's details and contact information.
          </p>
        </div>

        <div className="p-5 sm:p-7">
          <ClinicProfileForm
            key={activeClinicId}
            clinic={activeClinic}
          />
        </div>
      </motion.section>
    </motion.div>
  );
}
