import { UserRoundPlus, Users } from "lucide-react";
import { motion } from "framer-motion";

import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";
import { lazy, Suspense, useEffect, useRef, useState } from "react";

import StaffTable from "../components/StaffTable";
import { useClinicStaff } from "../hooks/useClinicStaff";
import StaffOverview from "../components/StaffOverview";
import {
  fadeUpVariants,
  headerContainerVariants,
  headerItemVariants,
} from "@/constants/animations";

import InvitedStaffSkeleton from "../components/InvitedStaffSkeleton";
import InviteStaffDialog from "../components/InviteStaffDialog";

const InvitedStaffTable = lazy(() => import("../components/InvitedStaffTable"));

function LazyInvitedStaffTable() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;

    if (!element || shouldLoad) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "200px",
        threshold: 0,
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div ref={sectionRef}>
      {shouldLoad ? (
        <Suspense fallback={<InvitedStaffSkeleton />}>
          <InvitedStaffTable />
        </Suspense>
      ) : (
        <InvitedStaffSkeleton />
      )}
    </div>
  );
}

export default function StaffPage() {
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const { activeClinicId } = useActiveClinic();

  const {
    data: staff = [],
    isPending,
    isError,
    error,
    refetch,
  } = useClinicStaff();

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

  if (isError) {
    return (
      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        animate="visible"
        className="flex min-h-64 flex-col items-center justify-center gap-4 rounded-3xl border border-rose-500/20 bg-rose-500/10 p-8 text-center shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-2xl backdrop-saturate-150 dark:border-rose-400/20 dark:bg-rose-500/15 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.7, rotate: -12 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-500/20 bg-white/70 dark:border-rose-400/20 dark:bg-white/10"
        >
          <Users
            size={20}
            strokeWidth={1.8}
            className="text-rose-600 dark:text-rose-400"
          />
        </motion.div>

        <p className="text-[13.5px] font-medium text-foreground dark:text-white">
          {error.message || "Unable to load clinic staff."}
        </p>

        <motion.button
          type="button"
          onClick={() => refetch()}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="rounded-full bg-primary/90 px-5 py-2 text-[13px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all hover:bg-primary"
        >
          Try again
        </motion.button>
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
        className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
      >
        <div>
          <motion.div
            variants={headerItemVariants}
            className="mb-3 inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-3 py-1 text-[11px] font-semibold tracking-tight text-primary shadow-[0_2px_8px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/6 dark:text-sky-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
          >
            <motion.span
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="h-1.5 w-1.5 rounded-full bg-primary dark:bg-sky-400"
            />
            Team management
          </motion.div>

          <motion.h1
            variants={headerItemVariants}
            className="text-2xl font-semibold tracking-[-0.03em] text-foreground dark:text-white sm:text-3xl"
          >
            Staff Directory
          </motion.h1>

          <motion.p
            variants={headerItemVariants}
            className="mt-1.5 text-[13.5px] tracking-[-0.01em] text-muted-foreground"
          >
            Manage your clinic team and their roles.
          </motion.p>
        </div>

        <motion.button
          variants={headerItemVariants}
          type="button"
          onClick={() => setIsInviteOpen((prev) => !prev)}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-primary/90 px-5 text-[13px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:bg-primary disabled:cursor-not-allowed disabled:opacity-70 dark:shadow-[0_8px_24px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.2)]"
        >
          <motion.span
            whileHover={{ rotate: 12 }}
            transition={{ duration: 0.2 }}
          >
            <UserRoundPlus size={16} strokeWidth={1.85} />
          </motion.span>
          Invite staff
        </motion.button>
      </motion.div>

      <motion.div variants={fadeUpVariants}>
        <StaffOverview staff={staff} />
      </motion.div>

      <motion.div variants={fadeUpVariants}>
        <StaffTable staff={staff} />
      </motion.div>

      <motion.div variants={fadeUpVariants}>
        <LazyInvitedStaffTable />
      </motion.div>

      {activeClinicId && (
        <InviteStaffDialog
          clinicId={activeClinicId}
          onOpenChange={setIsInviteOpen}
          open={isInviteOpen}
        />
      )}
    </motion.div>
  );
}
