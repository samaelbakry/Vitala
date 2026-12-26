import { ArrowRight, History, UserRound } from "lucide-react";

import { formatDate } from "@/lib/utils";
import type { MedicalVisitAuditLog as AuditLog } from "../medical-visits-types";

interface Props {
  logs: AuditLog[];
  isLoading: boolean;
}

const auditFields = [
  { key: "diagnosis", label: "Diagnosis" },
  { key: "symptoms", label: "Symptoms" },
  { key: "examination_notes", label: "Examination notes" },
  { key: "treatment_plan", label: "Treatment plan" },
  { key: "follow_up_notes", label: "Follow-up notes" },
] as const;

function formatValue(value: unknown) {
  if (value === null || value === undefined || value === "") {
    return "Not provided";
  }

  if (
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) {
    return String(value);
  }

  return JSON.stringify(value, null, 2);
}

function getChangedFields(log: AuditLog) {
  return auditFields.filter(({ key }) => {
    return (
      JSON.stringify(log.old_data?.[key] ?? null) !==
      JSON.stringify(log.new_data?.[key] ?? null)
    );
  });
}

export default function MedicalVisitAuditLog({ logs, isLoading }: Props) {
  if (isLoading) {
    return (
      <div className="py-8 text-center text-sm text-muted-foreground">
        Loading visit history...
      </div>
    );
  }

  if (logs.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-8 text-center">
        <History className="size-7 text-muted-foreground/60" />
        <p className="text-[13px] text-muted-foreground">
          No amendments or history available for this visit.
        </p>
      </div>
    );
  }

  return (
    <div className="relative space-y-4">
      {logs.map((log) => {
        const changedFields = getChangedFields(log);

        return (
          <article
            key={log.id}
            className="relative overflow-hidden rounded-2xl border border-white/75 bg-white/65 p-4 shadow-[0_4px_18px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-200 hover:bg-white/80 dark:border-white/10 dark:bg-white/[0.035] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:bg-white/6 sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold capitalize tracking-[-0.01em] shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] backdrop-blur-md dark:shadow-none ${
                  log.action === "amended"
                    ? "border-brand-300/35 bg-brand-100/80 text-brand-800 dark:border-brand-300/20 dark:bg-brand-500/15 dark:text-brand-500"
                    : "border-rose-500/20 bg-rose-500/10 text-rose-700 dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-300"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    log.action === "amended"
                      ? "bg-brand-700 dark:bg-brand-500"
                      : "bg-rose-500 dark:bg-rose-400"
                  }`}
                />
                {log.action}
              </span>

              <span className="text-[12px] font-medium tabular-nums text-muted-foreground">
                {formatDate(log.created_at)}
              </span>
            </div>

            <div className="mt-3.5 flex flex-wrap items-center gap-2 text-[12px] text-muted-foreground">
              <UserRound className="size-3.5 shrink-0" strokeWidth={1.85} />
              <span>Performed by:</span>
              <span className="break-all rounded-lg border border-black/5 bg-white/70 px-2 py-0.5 font-medium text-foreground tabular-nums dark:border-white/10 dark:bg-white/6 dark:text-white">
                {log.actor_id}
              </span>
            </div>

            <div className="mt-4 rounded-xl border border-black/4 bg-white/50 p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:border-white/[0.07] dark:bg-white/2.5 dark:shadow-none">
              <p className="text-[12px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
                Reason for amendment
              </p>
              <p className="mt-1 whitespace-pre-wrap text-[13px] leading-relaxed tracking-[-0.01em] text-muted-foreground">
                {log.reason || "No reason provided."}
              </p>
            </div>

            {log.action === "amended" && (
              <div className="mt-5 space-y-3 border-t border-black/5 pt-4 dark:border-white/10">
                <p className="text-[12px] font-semibold tracking-[-0.01em] text-foreground/90 dark:text-white/90">
                  Changed information
                </p>

                {changedFields.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-black/10 bg-white/40 p-3 text-center text-[12.5px] text-muted-foreground dark:border-white/10 dark:bg-white/2">
                    No field-level changes were recorded.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {changedFields.map(({ key, label }) => (
                      <div
                        key={key}
                        className="rounded-xl border border-white/80 bg-white/60 p-3.5 shadow-[0_2px_8px_rgba(15,23,42,0.02),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md dark:border-white/8 dark:bg-white/3 dark:shadow-none"
                      >
                        <p className="mb-2.5 text-[12.5px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
                          {label}
                        </p>

                        <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-start">
                          <div className="min-w-0 rounded-lg border border-rose-500/15 bg-rose-500/5 p-2.5 dark:border-rose-400/15 dark:bg-rose-500/[0.07]">
                            <p className="mb-1 text-[10.5px] font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-300">
                              Previous value
                            </p>
                            <p className="whitespace-pre-wrap wrap-break-word text-[12.5px] leading-relaxed text-muted-foreground">
                              {formatValue(log.old_data?.[key])}
                            </p>
                          </div>

                          <div className="hidden h-7 w-7 items-center justify-center rounded-full border border-black/5 bg-white/75 text-muted-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] sm:mt-4 sm:flex dark:border-white/10 dark:bg-white/6 dark:shadow-none">
                            <ArrowRight className="size-3.5" strokeWidth={2} />
                          </div>

                          <div className="min-w-0 rounded-lg border border-brand-300/30 bg-brand-100/40 p-2.5 dark:border-brand-300/20 dark:bg-brand-500/[0.08]">
                            <p className="mb-1 text-[10.5px] font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-300">
                              New value
                            </p>
                            <p className="whitespace-pre-wrap wrap-break-word text-[12.5px] font-medium leading-relaxed text-foreground dark:text-white">
                              {formatValue(log.new_data?.[key])}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
