import { Badge } from "@/components/ui/badge";
import type { InvitationStatusType } from "../staff.type";

interface InvitationStatusProps {
  status: InvitationStatusType;
}

const statusConfig: Record<
  InvitationStatusType,
  { label: string; className: string; dotClassName: string }
> = {
  pending: {
    label: "Pending",
    className:
      "border-amber-500/20 bg-amber-500/10 text-amber-700 dark:border-amber-400/20 dark:bg-amber-400/15 dark:text-amber-300",
    dotClassName: "bg-amber-500 dark:bg-amber-400",
  },
  accepted: {
    label: "Accepted",
    className:
      "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/15 dark:text-emerald-300",
    dotClassName: "bg-emerald-500 dark:bg-emerald-400",
  },
  expired: {
    label: "Expired",
    className:
      "border-black/10 bg-black/[0.04] text-muted-foreground dark:border-white/10 dark:bg-white/[0.06] dark:text-white/65",
    dotClassName: "bg-muted-foreground/60 dark:bg-white/40",
  },
  revoked: {
    label: "Revoked",
    className:
      "border-rose-500/20 bg-rose-500/10 text-rose-700 dark:border-rose-400/20 dark:bg-rose-400/15 dark:text-rose-300",
    dotClassName: "bg-rose-500 dark:bg-rose-400",
  },
};

export default function InvitationStatus({
  status,
}: InvitationStatusProps) {
  const config = statusConfig[status];

  return (
    <Badge
      variant="outline"
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11.5px] font-medium tracking-[-0.01em] shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] backdrop-blur-md transition-colors dark:shadow-none ${config.className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dotClassName}`} />
      {config.label}
    </Badge>
  );
}