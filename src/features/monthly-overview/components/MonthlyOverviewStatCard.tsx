import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { formatNumber } from "@/lib/utils";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import {
  MONTHLY_OVERVIEW_STAT_CARD_TRANSITION,
  MONTHLY_OVERVIEW_STAT_CARD_VARIANTS,
} from "@/constants/animations";

export default function MonthlyOverviewStatCard({
  title,
  value,
  description,
  icon: Icon,
  change,
}: {
  title: string;
  value: string | number;
  description: string;
  icon: React.ElementType;
  change?: number | null;
}) {
  const hasChange = change !== undefined && change !== null;
  const numericValue = Number(value);
  const formattedValue = Number.isNaN(numericValue) ? String(value) : formatNumber(numericValue);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={MONTHLY_OVERVIEW_STAT_CARD_VARIANTS}
      transition={MONTHLY_OVERVIEW_STAT_CARD_TRANSITION}
    >
      <Card className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 hover:-translate-y-1 hover:bg-white/85 hover:shadow-[0_14px_40px_rgba(15,23,42,0.07),inset_0_1px_0_rgba(255,255,255,0.95)] dark:border-white/10 dark:bg-white/4 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:border-white/20 dark:hover:bg-white/[0.07]">
        <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-brand-300/15 blur-3xl transition-opacity duration-300 group-hover:opacity-100 dark:bg-brand-300/10" />

        <CardContent className="relative p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 space-y-2">
              <p className="truncate text-[12.5px] font-medium tracking-[-0.01em] text-muted-foreground">
                {title}
              </p>

              <p className="text-2xl font-semibold tracking-[-0.03em] tabular-nums text-foreground dark:text-white">
                {formattedValue}
              </p>
            </div>

            <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-brand-300/30 bg-brand-100/80 text-brand-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] transition-transform duration-300 group-hover:scale-110 dark:border-white/15 dark:bg-white/10 dark:text-brand-300 dark:shadow-none">
              <Icon className="size-5" strokeWidth={1.85} />
            </div>
          </div>

          <div className="mt-4 flex items-center gap-1.5 text-[12px] tracking-[-0.01em]">
            {hasChange ? (
              <>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold tabular-nums backdrop-blur-md ${
                    change >= 0
                      ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/15 dark:text-emerald-300"
                      : "border-rose-500/20 bg-rose-500/10 text-rose-700 dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-300"
                  }`}
                >
                  {change >= 0 ? (
                    <ArrowUpRight className="size-3" strokeWidth={2.2} />
                  ) : (
                    <ArrowDownRight className="size-3" strokeWidth={2.2} />
                  )}
                  {Math.abs(change).toFixed(1)}%
                </span>

                <span className="truncate text-muted-foreground">
                  vs previous month
                </span>
              </>
            ) : (
              <span className="truncate text-muted-foreground">
                {description}
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}