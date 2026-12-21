
import { AlertCircle, Building2, MapPin, Phone } from "lucide-react";
import { motion } from "framer-motion";

import { useActiveClinic } from "../hooks/useActiveClinic";
import { useClinic } from "../hooks/useClinic";

import {
  fadeUpVariants,
  headerContainerVariants,
  headerItemVariants,
} from "@/constants/animations";

export default function ActiveClinicHeader() {
  const { activeClinicId } = useActiveClinic();

  const {
    data: clinic,
    isPending,
    isError,
  } = useClinic(activeClinicId);

  if (isPending) {
    return (
      <div className="flex items-center justify-between gap-4 rounded-3xl border border-white/70 bg-white/70 p-4 shadow-sm backdrop-blur-2xl dark:border-white/10 dark:bg-white/5 sm:p-5">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 animate-pulse rounded-2xl bg-muted" />
          <div className="space-y-2">
            <div className="h-3 w-24 animate-pulse rounded bg-muted" />
            <div className="h-4 w-40 animate-pulse rounded bg-muted" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !clinic) {
    return (
      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        animate="visible"
        className="flex items-center gap-3 rounded-3xl border border-rose-500/20 bg-rose-500/10 p-5"
      >
        <AlertCircle className="h-5 w-5 text-rose-500" />
        <p className="text-sm text-muted-foreground">
          Unable to load clinic information.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={headerContainerVariants}
      className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center"
    >
      <div className="flex min-w-0 items-center gap-3.5">
        <motion.div
          variants={headerItemVariants}
          whileHover={{ rotate: 5, scale: 1.05 }}
          className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-primary/15 bg-primary/10 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:border-sky-400/20 dark:bg-sky-400/15 dark:text-sky-300"
        >
          {clinic.logo_url ? (
            <img
              src={clinic.logo_url}
              alt={clinic.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <Building2 size={23} strokeWidth={1.7} />
          )}
        </motion.div>

        <div className="min-w-0">
          <motion.div
            variants={headerItemVariants}
            className="mb-1 flex items-center gap-2"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary dark:bg-sky-400" />
            <span className="text-[11px] font-semibold tracking-tight text-muted-foreground">
              Active clinic
            </span>
          </motion.div>

          <motion.h1
            variants={headerItemVariants}
            className="truncate text-2xl font-semibold tracking-[-0.03em] text-foreground dark:text-white sm:text-3xl"
          >
            {clinic.name}
          </motion.h1>

          {clinic.specialty && (
            <motion.p
              variants={headerItemVariants}
              className="mt-1 text-[13px] text-muted-foreground"
            >
              {clinic.specialty}
            </motion.p>
          )}
        </div>
      </div>

      <motion.div
        variants={headerItemVariants}
        className="flex flex-wrap items-center gap-2"
      >
        {clinic.phone && (
          <div className="flex items-center gap-2 rounded-xl border border-white/70 bg-white/70 px-3 py-2 text-xs text-muted-foreground shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
            <Phone size={14} />
            <span>{clinic.phone}</span>
          </div>
        )}

        {clinic.address && (
          <div className="flex max-w-full items-center gap-2 rounded-xl border border-white/70 bg-white/70 px-3 py-2 text-xs text-muted-foreground shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
            <MapPin size={14} className="shrink-0" />
            <span className="truncate">{clinic.address}</span>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
