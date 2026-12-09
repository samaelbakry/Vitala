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
          <div className="flex justify-center py-8">
            <Loader2 className="size-5 animate-spin text-brand-700 dark:text-brand-300" />
          </div>
        ) : auditLogs.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-8 text-center">
            <History className="size-7 text-muted-foreground/60" />
            <p className="text-[13px] text-muted-foreground">
              No audit history available for this visit.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {auditLogs.map((log) => (
              <div
                key={log.id}
                className="rounded-2xl border border-black/5 bg-white/55 p-4 dark:border-white/8 dark:bg-white/3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge
                    variant="outline"
                    className="rounded-full border-black/10 capitalize dark:border-white/15"
                  >
                    {log.action}
                  </Badge>

                  <span className="text-[11px] text-muted-foreground">
                    {formatDate(log.created_at)}
                  </span>
                </div>

                <p className="mt-3 text-[13px] font-medium text-foreground dark:text-white">
                  Reason
                </p>
                <p className="mt-1 whitespace-pre-wrap text-[13px] leading-relaxed text-muted-foreground">
                  {log.reason}
                </p>
              </div>
            ))}
          </div>
        )}
      </DetailSection>
    </>
  );
}
