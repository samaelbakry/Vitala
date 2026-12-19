
import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";
import { useClinicDoctors } from "@/features/patients/hooks/useClinicDoctors";
import { motion } from "framer-motion";
import { Stethoscope } from "lucide-react";
import DoctorSkeleton from "../components/DoctorSkeleton";
import DoctorCard from "../components/DoctorCard";
import {
  fadeUpVariants,
  headerContainerVariants,
  headerItemVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from "@/constants/animations";

const SKELETON_ITEMS = [0, 1, 2, 3];

export default function DoctorsPage() {
  const { activeClinicId } = useActiveClinic();

  const {
    data: doctors = [],
    isPending: doctorsPending,
    isError: doctorsError,
    error: doctorsErrorMessage,
  } = useClinicDoctors(activeClinicId ?? "");

  return (
    <motion.main
      initial="hidden"
      animate="visible"
      className="mx-auto max-w-7xl space-y-8 pb-10"
    >
      <motion.header
        variants={headerContainerVariants}
        className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
      >
        <div className="space-y-1.5">
          <motion.div
            variants={headerItemVariants}
            className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-3 py-1 text-[11px] font-semibold tracking-tight text-brand-700 shadow-[0_2px_8px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/6 dark:text-brand-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
          >
            <motion.span
              animate={{ rotate: [0, 8, -8, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                repeatDelay: 2,
                ease: "easeInOut",
              }}
            >
              <Stethoscope className="size-3.5" strokeWidth={1.85} />
            </motion.span>
            <span>Medical Directory</span>
          </motion.div>

          <motion.h1
            variants={headerItemVariants}
            className="text-2xl font-semibold tracking-[-0.03em] text-foreground dark:text-white sm:text-3xl"
          >
            Clinic Doctors
          </motion.h1>

          <motion.p
            variants={headerItemVariants}
            className="text-[13.5px] tracking-[-0.01em] text-muted-foreground"
          >
            Browse physician credentials, profile details, and weekly
            availability.
          </motion.p>
        </div>

        <motion.span
          variants={headerItemVariants}
          whileHover={{ y: -2, scale: 1.02 }}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-white/75 bg-white/70 px-3.5 py-1.5 text-[12px] font-medium tracking-[-0.01em] text-foreground shadow-[0_4px_14px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
        >
          <motion.span
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1.5 rounded-full bg-brand-700 dark:bg-brand-300"
          />
          <span className="tabular-nums">{doctors.length} Active doctors</span>
        </motion.span>
      </motion.header>

      {doctorsPending ? (
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {SKELETON_ITEMS.map((item) => (
            <motion.div key={item} variants={staggerItemVariants}>
              <DoctorSkeleton />
            </motion.div>
          ))}
        </motion.div>
      ) : doctorsError ? (
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          role="alert"
          className="rounded-3xl border border-rose-500/20 bg-rose-500/10 px-5 py-4 text-center text-[13.5px] font-medium text-rose-600 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.6)] dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-300 dark:shadow-none"
        >
          {doctorsErrorMessage?.message || "Unable to load doctor profiles."}
        </motion.div>
      ) : doctors.length === 0 ? (
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          className="flex min-h-72 flex-col items-center justify-center gap-3.5 rounded-3xl border border-white/70 bg-white/80 p-8 text-center shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] dark:border-white/10 dark:bg-white/5 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.7, rotate: -12 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex h-14 w-14 items-center justify-center rounded-2xl border border-black/5 bg-white/80 shadow-[0_4px_12px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/10 dark:bg-white/6 dark:shadow-none"
          >
            <Stethoscope
              size={24}
              strokeWidth={1.6}
              className="text-muted-foreground/70"
            />
          </motion.div>

          <div className="space-y-1">
            <p className="text-[15px] font-semibold tracking-[-0.015em] text-foreground dark:text-white">
              No active doctors found
            </p>
            <p className="max-w-sm text-[13px] text-muted-foreground">
              Doctors assigned to this clinic will appear here once their
              profiles are active.
            </p>
          </div>
        </motion.div>
      ) : (
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {doctors.map((doctor, index) => (
            <motion.div key={doctor.id} variants={staggerItemVariants}>
              <DoctorCard doctor={doctor} index={index} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.main>
  );
}
