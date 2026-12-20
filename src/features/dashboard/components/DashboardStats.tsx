
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { cardEntranceVariants } from "@/constants/animations";

const MotionLink = motion.create(Link);

export interface DashboardStat {
  label: string;
  value: number;
  icon: React.ElementType;
  to: string;
  description: string;
}

interface DashboardStatsProps {
  stats: DashboardStat[];
  isLoading: boolean;
}

export default function DashboardStats({
  stats,
  isLoading,
}: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map(({ label, value, icon: Icon, to, description }, index) => (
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
      ))}
    </div>
  );
}
