import { Stethoscope } from "lucide-react";
import { motion } from "framer-motion";

import {
  fadeUpVariants,
  headerContainerVariants,
  headerItemVariants,
} from "@/constants/animations";

import DoctorSettingsForm from "../components/DoctorSettingsForm";
import DoctorProfileOverview from "../components/DoctorProfileOverview";

export default function DoctorSettingsPage() {
  return (
    <motion.main
      variants={fadeUpVariants}
      initial="hidden"
      animate="visible"
      className="mx-auto max-w-7xl space-y-8 pb-8"
    >
      <motion.header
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
            Doctor Profile
          </motion.div>

          <motion.h1
            variants={headerItemVariants}
            className="text-3xl font-semibold tracking-[-0.035em] text-foreground dark:text-white sm:text-[38px]"
          >
            My profile
          </motion.h1>

          <motion.p
            variants={headerItemVariants}
            className="max-w-xl text-[13.5px] tracking-[-0.01em] text-muted-foreground"
          >
            Manage your professional information, medical credentials, and
            weekly availability.
          </motion.p>
        </div>
      </motion.header>

      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        animate="visible"
      >
        <DoctorProfileOverview />
      </motion.div>

      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        animate="visible"
      >
        <DoctorSettingsForm />
      </motion.div>
    </motion.main>
  );
}