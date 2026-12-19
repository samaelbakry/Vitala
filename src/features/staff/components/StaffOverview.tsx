
import { motion } from "framer-motion";
import {
  Stethoscope,
  UserRound,
  Users,
} from "lucide-react";
import {
  cardEntranceVariants,
  staggerContainerVariants,
} from "@/constants/animations";
import type { ClinicStaffMember } from "../staff.type";

export default function StaffOverview({
  staff,
}: {
  staff: ClinicStaffMember[];
}) {
  const doctorCount = staff.filter(
    (member) => member.role === "doctor" && member.status === "active",
  ).length;

  const receptionistCount = staff.filter(
    (member) => member.role === "receptionist" && member.status === "active",
  ).length;

  const stats = [
    {
      label: "Total members",
      value: staff.length,
      icon: Users,
    },
    {
      label: "Active doctors",
      value: doctorCount,
      icon: Stethoscope,
    },
    {
      label: "Active receptionists",
      value: receptionistCount,
      icon: UserRound,
    },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        variants={staggerContainerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.div
              key={stat.label}
              custom={index}
              variants={cardEntranceVariants}
              className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/70 bg-white/70 p-5 shadow-[0_8px_28px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-white/85 hover:shadow-[0_14px_36px_rgba(15,23,42,0.07),inset_0_1px_0_rgba(255,255,255,0.95)] dark:border-white/10 dark:bg-white/4 dark:shadow-[0_10px_30px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:border-sky-400/30 dark:hover:bg-white/[0.07]"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-sky-400/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100 dark:bg-sky-500/10" />

              <div className="relative flex items-center justify-between gap-2">
                <p className="text-[13.5px] font-medium tracking-[-0.01em] text-muted-foreground">
                  {stat.label}
                </p>

                <motion.div
                  initial={{ opacity: 0, scale: 0.7, rotate: -12 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.3 + index * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-black/5 bg-white/75 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-sky-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                >
                  <Icon size={18} strokeWidth={1.75} />
                </motion.div>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.25 + index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative mt-5 text-[34px] font-semibold tracking-[-0.04em] text-foreground tabular-nums dark:text-white"
              >
                {stat.value}
              </motion.p>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
