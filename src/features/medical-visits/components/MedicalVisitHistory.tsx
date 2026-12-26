import { History, Loader2 } from "lucide-react";
import DetailSection from "@/features/medical-records/components/DetailsSections";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { useMedicalVisitAuditLogs } from "../hooks/useMedicalVisits";

export default function MedicalVisitHistory({
  visitId,
}: {
  visitId: string | null;
}) {
  const { data: auditLogs = [], isPending: isAuditPending } =
    useMedicalVisitAuditLogs(visitId ?? null);
  return (
    <>
      <DetailSection
        title="Visit history"
        description="Recorded amendments and status changes for this visit."
        icon={History}
      >
        {isAuditPending ? (
          <div className="flex justify-center py-10">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-black/5 bg-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/6 dark:shadow-none">
              <Loader2 className="size-5 animate-spin text-brand-700 dark:text-brand-500" />
            </div>
          </div>
        ) : auditLogs.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-black/10 bg-white/45 py-10 text-center backdrop-blur-md dark:border-white/10 dark:bg-white/2">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-black/5 bg-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md dark:border-white/10 dark:bg-white/6 dark:shadow-none">
              <History
                className="size-5 text-muted-foreground/70"
                strokeWidth={1.7}
              />
            </div>
            <p className="text-[13px] font-medium tracking-[-0.01em] text-muted-foreground">
              No audit history available for this visit.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {auditLogs.map((log) => (
              <div
                key={log.id}
                className="rounded-2xl border border-white/75 bg-white/65 p-4 shadow-[0_4px_18px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-200 hover:bg-white/80 dark:border-white/10 dark:bg-white/[0.035] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:bg-white/6 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <Badge
                    variant="outline"
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold capitalize tracking-[-0.01em] shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] backdrop-blur-md dark:shadow-none ${
                      log.action === "amended"
                        ? "border-brand-300/35 bg-brand-100/80 text-brand-800 dark:border-brand-300/20 dark:bg-brand-500/15 dark:text-brand-500"
                        : "border-black/10 bg-white/70 text-foreground dark:border-white/15 dark:bg-white/6 dark:text-white"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        log.action === "amended"
                          ? "bg-brand-700 dark:bg-brand-500"
                          : "bg-foreground/50 dark:bg-white/50"
                      }`}
                    />
                    {log.action}
                  </Badge>

                  <span className="text-[11.5px] font-medium tabular-nums text-muted-foreground">
                    {formatDate(log.created_at)}
                  </span>
                </div>

                <div className="mt-3.5 rounded-xl border border-black/4 bg-white/50 p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:border-white/[0.07] dark:bg-white/2.5 dark:shadow-none">
                  <p className="text-[12px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
                    Reason
                  </p>
                  <p className="mt-1 whitespace-pre-wrap text-[13px] leading-relaxed tracking-[-0.01em] text-muted-foreground">
                    {log.reason}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </DetailSection>
    </>
  );
}
